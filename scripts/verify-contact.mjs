import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [page, styles] = await Promise.all([
  readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/page.module.scss", import.meta.url), "utf8"),
]);

assert.match(page, /id="contact"/);
assert.match(page, /aria-labelledby="contact-heading"/);
assert.match(page, /href=\{profile\.email\}/);
assert.match(page, />Email Sandy</);
assert.match(page, /href=\{profile\.linkedin\}/);
assert.match(page, /LinkedIn ↗/);
assert.match(page, /href=\{profile\.github\}/);
assert.match(page, /GitHub ↗/);
assert.match(styles, /\.contactSection/);
assert.match(styles, /min-height:\s*44px/);

console.log("Contact conversion contract verified.");
