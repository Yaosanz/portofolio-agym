import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [evidence, lanyard] = await Promise.all([
  readFile(new URL("../responsive-audit.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../src/components/LanyardShowcase.module.scss", import.meta.url), "utf8"),
]);
const projectPage = await readFile(new URL("../src/app/work/[slug]/page.tsx", import.meta.url), "utf8");

const expectedWidths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const expectedPaths = [
  "/", "/work", "/work/erp-system", "/work/morningstar-library", "/work/mydigilearn-lrs",
  "/work/mydigilearn-scheduler", "/work/sewain", "/work/student-data-collection",
  "/work/telkom-ga-reporting-tools", "/experience", "/about", "/gallery", "/blog",
  "/blog/new-milestone-in-my-career", "/blog/the-99-percent-that-remains-in-the-drawer",
  "/blog/the-rise-of-design-engineering",
];
const audit = evidence.results;
assert.match(evidence.commit, /^[0-9a-f]{40}$/);
assert.match(evidence.browser, /^Chromium /);
assert.ok(evidence.generatedAt);
assert.equal(audit.length, expectedWidths.length * expectedPaths.length);
for (const width of expectedWidths) {
  for (const path of expectedPaths) {
    const result = audit.find((entry) => entry.width === width && entry.path === path);
    assert.ok(result, `missing ${path} at ${width}px`);
    assert.equal(result.status, 200, `${path} failed at ${width}px`);
    assert.equal(result.scrollWidth, result.viewport, `${path} overflows at ${width}px`);
    assert.equal(result.consoleErrors.length, 0, `${path} has console errors at ${width}px`);
    assert.equal(result.overflows.length, 0, `${path} has clipped or overflowing content at ${width}px`);
    assert.equal(result.primarySmallTargets.length, 0, `${path} has primary controls below 44px at ${width}px`);
    assert.equal(result.h1, 1, `${path} must expose one h1 at ${width}px`);
    assert.ok(result.nav && result.content, `${path} must retain navigation and primary content at ${width}px`);
    assert.ok(result.images.every((image) => image.complete && image.loaded), `${path} has broken images at ${width}px`);
    assert.ok(result.ctas.every((cta) => cta.visible && cta.enabled && !cta.occluded), `${path} has unusable CTAs at ${width}px`);
    if (width <= 430) {
      assert.equal(result.mobileNavigation?.linkCount, 6, `${path} mobile navigation must expose six links at ${width}px`);
      assert.ok(result.mobileNavigation.fixed && result.mobileNavigation.centered, `${path} mobile navigation is not fixed and centered at ${width}px`);
      assert.ok(result.mobileNavigation.aboveSafeArea && !result.mobileNavigation.occludesContent, `${path} mobile navigation overlaps content or the safe area at ${width}px`);
    }
  }
}
assert.match(lanyard, /\.artifact \{ width: min\(23rem, 100%\);/);
assert.match(lanyard, /\.strap \{ top: -3rem; width: min\(23rem, 100%\);/);
assert.match(lanyard, /min-height: 2\.75rem/);
assert.match(projectPage, /<Column as="main"/, "Project detail pages must expose a main landmark");
console.log("Responsive QA contract verified across 160 post-fix route/viewport combinations.");
