import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [data, page, styles] = await Promise.all([
  readFile(new URL("../src/app/resources/portfolio.ts", import.meta.url), "utf8"),
  readFile(new URL("../src/app/about/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/about/page.module.scss", import.meta.url), "utf8"),
]);

for (const technology of ["Go", "TypeScript", "PHP", "PostgreSQL", "Docker"]) {
  assert.match(data, new RegExp(`\\"${technology}\\"`));
}
for (const group of ["Backend", "Data & Messaging", "Cloud & DevOps", "Enterprise"]) {
  assert.ok(data.includes(`title: "${group}"`), `missing ${group}`);
}
assert.match(page, /Core stack/);
assert.match(page, /<ul className=\{styles\.coreStack\}/);
assert.match(page, /href=\{item\.href\}/);
assert.match(data, /name: "TypeScript", evidence: "NestJS and product delivery", href: "\/work\/mydigilearn-lrs"/);
assert.doesNotMatch(page, /Setiap teknologi ditampilkan bersama logo/);
assert.match(styles, /\.coreStack/);
assert.match(styles, /@media \(max-width: 760px\)/);

console.log("Technology hierarchy contract verified.");
