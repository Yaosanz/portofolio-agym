import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";

const origin = process.env.RESPONSIVE_AUDIT_ORIGIN ?? "http://127.0.0.1:3018";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH;
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const paths = [
  "/", "/work", "/work/erp-system", "/work/morningstar-library", "/work/mydigilearn-lrs",
  "/work/mydigilearn-scheduler", "/work/sewain", "/work/student-data-collection",
  "/work/telkom-ga-reporting-tools", "/experience", "/about", "/gallery", "/blog",
  "/blog/new-milestone-in-my-career", "/blog/the-99-percent-that-remains-in-the-drawer",
  "/blog/the-rise-of-design-engineering",
];
const screenshotWidths = new Set([320, 768, 1440, 2560]);
const screenshotPaths = new Set(["/", "/work/mydigilearn-scheduler", "/experience", "/about"]);
const commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const browserVersion = browser.version();
const results = [];
await mkdir(new URL("../qa-evidence/responsive", import.meta.url), { recursive: true });

for (const width of widths) {
  for (const path of paths) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const consoleErrors = [];
    const failedRequests = [];
    page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
    page.on("requestfailed", (request) => failedRequests.push(`${request.method()} ${request.url()}: ${request.failure()?.errorText}`));
    const response = await page.goto(`${origin}${path}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
        scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 30));
      }
      scrollTo(0, 0);
      await Promise.all([...document.images].map((image) => image.complete
        ? undefined
        : new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          })));
    });

    const audit = await page.evaluate(() => {
      const visible = (element) => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0 && rect.width > 0 && rect.height > 0;
      };
      const viewport = document.documentElement.clientWidth;
      const overflows = [...document.body.querySelectorAll("*")].filter(visible).filter((element) => {
        const style = getComputedStyle(element);
        return !element.closest('[aria-hidden="true"]')
          && style.pointerEvents !== "none"
          && element.getClientRects()[0]?.width > 1
          && element.getClientRects()[0]?.height > 1;
      }).flatMap((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        const escaped = rect.left < -1 || rect.right > viewport + 1;
        const clippedText = element.childNodes.length === 1 && element.firstChild?.nodeType === Node.TEXT_NODE
          && (element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1)
          && !["visible", "clip"].includes(style.overflow);
        return escaped || clippedText ? [{ tag: element.tagName, className: String(element.className).slice(0, 100), text: (element.textContent ?? "").trim().slice(0, 80), left: Math.round(rect.left), right: Math.round(rect.right), clippedText }] : [];
      });
      const primarySmallTargets = [...document.querySelectorAll('header button, header nav a[href]')].filter(visible).flatMap((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width < 44 || rect.height < 44
          ? [{ tag: element.tagName, label: element.getAttribute("aria-label") || element.textContent?.trim().slice(0, 80), width: Math.round(rect.width), height: Math.round(rect.height) }]
          : [];
      });
      const images = [...document.images].filter(visible).map((image) => ({
        src: image.currentSrc || image.src,
        width: image.naturalWidth,
        renderedWidth: Math.round(image.getBoundingClientRect().width),
        complete: image.complete,
        loaded: image.naturalWidth > 0,
      }));
      const ctas = [...document.querySelectorAll("a[href], button")].filter(visible).filter((element) => /project|case study|contact|discuss|credential|menu|kartu|reset/i.test(element.getAttribute("aria-label") || element.textContent || "")).map((element) => {
        const rect = element.getBoundingClientRect();
        const point = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, rect.left + rect.width / 2)), Math.min(innerHeight - 1, Math.max(0, rect.top + Math.min(rect.height / 2, innerHeight - rect.top - 1))));
        return { label: element.getAttribute("aria-label") || element.textContent?.trim().slice(0, 80), visible: true, enabled: !element.hasAttribute("disabled"), occluded: rect.top < innerHeight && rect.bottom > 0 ? !(point === element || element.contains(point)) : false };
      });
      return {
        viewport,
        scrollWidth: document.documentElement.scrollWidth,
        h1: document.querySelectorAll("h1").length,
        nav: Boolean(document.querySelector("nav")),
        content: Boolean(document.querySelector("main, article")),
        overflows,
        primarySmallTargets,
        images,
        ctas,
      };
    });

    let mobileNavigation = null;
    if (width <= 430) {
      mobileNavigation = await page.locator('nav[aria-label="Primary navigation"]').evaluate((nav) => {
        const rect = nav.getBoundingClientRect();
        const style = getComputedStyle(nav);
        const content = document.querySelector("main, article")?.getBoundingClientRect();
        return {
          linkCount: nav.querySelectorAll("a[href]").length,
          fixed: style.position === "fixed",
          centered: Math.abs(rect.left + rect.width / 2 - innerWidth / 2) <= 2,
          aboveSafeArea: rect.bottom <= innerHeight,
          occludesContent: Boolean(content && content.bottom > rect.top && content.bottom <= innerHeight),
        };
      });
    }

    const screenshot = screenshotWidths.has(width) && screenshotPaths.has(path)
      ? `qa-evidence/responsive/${width}-${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.png`
      : null;
    if (screenshot) await page.screenshot({ path: new URL(`../${screenshot}`, import.meta.url).pathname.slice(1), fullPage: true });
    results.push({ width, height: 900, dpr: 1, path, status: response?.status(), ...audit, mobileNavigation, consoleErrors, failedRequests, screenshot });
    await page.close();
  }
}
await browser.close();
const evidence = { generatedAt: new Date().toISOString(), commit, browser: `Chromium ${browserVersion}`, command: "npm install --no-save --ignore-scripts playwright@1.55.0; npm run build; npm run start -- --hostname 127.0.0.1 --port 3018; node scripts/audit-responsive.mjs", widths, paths, results };
await writeFile(new URL("../responsive-audit.json", import.meta.url), `${JSON.stringify(evidence, null, 2)}\n`);
console.log(`Recorded ${results.length} post-fix route/viewport checks.`);
