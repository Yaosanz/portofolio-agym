import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [theme, global, portfolio, page, about, experience, domain] = await Promise.all([
  readFile(new URL("../src/once-ui/tokens/theme.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/once-ui/styles/global.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/portfolio.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/page.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/about/page.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/experience/page.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/components/EngineeringDomainMap.module.scss", import.meta.url), "utf8"),
]);

for (const token of ["--motion-duration-instant", "--motion-duration-direct", "--motion-duration-spatial", "--motion-duration-deliberate", "--motion-ease-direct", "--motion-ease-spatial"]) {
  assert.ok(theme.includes(token), `missing ${token}`);
}
for (const mode of ["all", "micro", "macro"]) {
  const selector = new RegExp(`\\[data-transition="(?:all|${mode})"\\][\\s\\S]*?--motion-duration-direct:[\\s\\S]*?--motion-ease-spatial:`);
  assert.match(theme, selector, `motion tokens unavailable for ${mode}`);
}
assert.match(global, /prefers-reduced-motion: reduce/);
assert.match(global, /animation-duration: 0\.01ms !important/);
assert.doesNotMatch(portfolio, /animation: ambient-drift/);
assert.doesNotMatch(page, /title-gradient[^;]*infinite/);
assert.doesNotMatch(page, /availability-pulse[^;]*infinite/);
for (const source of [page, about, experience, domain]) {
  assert.match(source, /var\(--motion-duration-/);
  assert.match(source, /var\(--motion-ease-/);
}
for (const source of [portfolio, page, about, experience, domain]) {
  assert.doesNotMatch(source, /scroll-behavior:\s*smooth/);
}

console.log("Motion design system contract verified.");
