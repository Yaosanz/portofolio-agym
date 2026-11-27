import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [component, styles, page, data] = await Promise.all([
  readFile(new URL("../src/components/EngineeringDomainMap.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/components/EngineeringDomainMap.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/resources/portfolio.ts", import.meta.url), "utf8"),
]);

for (const domain of ["Backend", "Data", "Messaging", "Cloud", "Enterprise Applications"]) {
  assert.ok(data.includes(`label: "${domain}"`), `missing ${domain} domain`);
}
assert.match(component, /^"use client";/);
assert.match(component, /<button/);
assert.match(component, /aria-pressed=/);
assert.match(component, /onPointerEnter=/);
assert.match(component, /onFocus=/);
assert.match(component, /domainTextSummary/);
assert.match(component, /aria-live="polite"/);
assert.match(styles, /@media \(max-width: 44rem\)/);
assert.match(styles, /prefers-reduced-motion: reduce/);
for (let index = 1; index <= 5; index += 1) {
  assert.match(styles, new RegExp(`\\.node:nth-of-type\\(${index}\\)`));
}
assert.doesNotMatch(styles, /\.node:nth-of-type\(6\)/);
assert.match(page, /<EngineeringDomainMap domains=\{engineeringDomains\}/);
assert.doesNotMatch(data, /technologies: \["PostgreSQL", "MongoDB", "MySQL"/);
assert.match(data, /projects: \["ERP System", "GA Reporting Tools", "Solvera Odoo Developer Program"\]/);

console.log("Engineering domain map contract verified.");
