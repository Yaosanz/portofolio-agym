import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [projects, card, styles, utils] = await Promise.all([
  readFile(new URL("../src/components/work/Projects.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/components/ProjectCard.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/components/ProjectCard.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/utils/utils.ts", import.meta.url), "utf8"),
]);

for (const field of ["category", "role", "evidence"]) {
  assert.match(utils, new RegExp(`${field}\\??: string`), `metadata must expose ${field}`);
  assert.match(projects, new RegExp(`${field}=\\{post\\.metadata\\.${field}`), `Projects must pass ${field}`);
  assert.match(card, new RegExp(`${field}\\??: string`), `ProjectCard must accept ${field}`);
}
assert.match(card, /className=\{styles\.evidence\}/);
assert.match(card, /Read case study/);
assert.match(card, /aria-label=\{`Read case study: \$\{title\}`\}/);
assert.match(styles, /\.card:focus-within/);
assert.match(styles, /@media \(hover: hover\)/);
assert.match(styles, /@media \(max-width: 36rem\)/);
assert.match(styles, /prefers-reduced-motion: reduce/);

console.log("Project-card credibility contract verified.");
