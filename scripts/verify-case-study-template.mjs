import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [page, styles, template, manifest] = await Promise.all([
  readFile(new URL("../src/app/work/[slug]/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/work/[slug]/page.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../docs/case-study-template.mdx", import.meta.url), "utf8"),
  readFile(new URL("../package.json", import.meta.url), "utf8"),
]);

for (const field of ["category", "role", "evidence"]) {
  assert.match(page, new RegExp(`post\\.metadata\\.${field}`), `Project overview must render ${field}`);
}
assert.match(page, /post\.metadata\.category \|\| post\.metadata\.role \|\| post\.metadata\.evidence/);
assert.match(page, /aria-label="Case study overview"/);
assert.match(page, /className=\{styles\.projectArticle\}/);
assert.match(styles, /\.projectArticle[\s\S]*table[\s\S]*overflow-x:\s*auto/);
assert.match(styles, /\.projectArticle[\s\S]*img[\s\S]*max-width:\s*100%/);

const requiredSections = [
  "Overview",
  "Business/Product Context",
  "Problem",
  "Constraints",
  "My Role",
  "Responsibilities",
  "Architecture",
  "Engineering Challenges",
  "Key Technical Decisions",
  "Implementation",
  "Data Flow",
  "Trade-offs",
  "Testing and Reliability",
  "Deployment/Infrastructure",
  "Result",
  "Measured Impact",
  "What I Learned",
  "Related Technologies",
];
for (const section of requiredSections) {
  assert.match(template, new RegExp(`^## ${section.replace("/", "\\/")}$`, "m"), `Missing required section: ${section}`);
}
assert.match(template, /REQUIRES_OWNER_INPUT/);
assert.match(template, /Team context/);
assert.match(template, /My contribution/);
assert.match(template, /Text alternative/);
assert.match(manifest, /"test:case-study-template"/);

console.log("Engineering case-study template contract verified.");
