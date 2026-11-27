import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const paths = {
  tokens: "../src/once-ui/tokens/typography.scss",
  theme: "../src/once-ui/tokens/theme.scss",
  global: "../src/app/portfolio.scss",
  home: "../src/app/page.module.scss",
  work: "../src/app/work/page.module.scss",
  about: "../src/app/about/page.module.scss",
  experience: "../src/app/experience/page.module.scss",
};
const files = Object.fromEntries(await Promise.all(Object.entries(paths).map(async ([key, path]) => [key, await readFile(new URL(path, import.meta.url), "utf8")])));

for (const token of [
  "--type-display-xl", "--type-display-l", "--type-heading-l", "--type-body-l",
  "--type-body-m", "--type-label", "--type-caption", "--type-metric",
  "--type-leading-body", "--type-tracking-display", "--type-measure-body",
]) assert.ok(files.tokens.includes(token), `missing ${token}`);

assert.match(files.theme, /--font-family-code:/);
assert.match(files.global, /body\s*\{[^}]*line-height:\s*var\(--type-leading-body\)/s);
assert.match(files.global, /:where\(p, article li, main li\)\s*\{[^}]*max-width:\s*var\(--type-measure-body\)/s);
for (const page of ["home", "work", "about", "experience"]) {
  assert.match(files[page], /var\(--type-(?:display|heading|body|label|caption|metric)/, `${page} does not consume typography tokens`);
}
assert.doesNotMatch(files.tokens, /url\(|@font-face/);

console.log("Typography system contract verified.");
