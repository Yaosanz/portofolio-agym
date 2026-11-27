import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [tokens, home, work, about, experience] = await Promise.all([
  readFile(new URL("../src/once-ui/tokens/layout.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/page.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/work/page.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/about/page.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/experience/page.module.scss", import.meta.url), "utf8"),
]);

for (const token of [
  "--layout-container", "--layout-gutter", "--layout-section-gap", "--layout-grid-gap",
  "--layout-card-padding", "--layout-page-top", "--layout-page-bottom", "--layout-asymmetric-gap",
]) assert.ok(tokens.includes(token), `missing ${token}`);

for (const [name, styles] of Object.entries({ home, work, about, experience })) {
  assert.match(styles, /var\(--layout-container\)/, `${name} missing container token`);
  assert.match(styles, /var\(--layout-(?:section-gap|page-top|page-bottom|grid-gap|card-padding|asymmetric-gap)\)/, `${name} missing layout rhythm tokens`);
}

assert.match(tokens, /@media \(max-width: 48rem\)/);
assert.match(tokens, /--layout-gutter:\s*clamp\(1rem/);
assert.doesNotMatch(tokens, /javascript|ResizeObserver|innerWidth/i);

console.log("Layout system contract verified.");
