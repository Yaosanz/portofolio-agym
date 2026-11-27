import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [page, content, portfolio] = await Promise.all([
  readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/resources/content.js", import.meta.url), "utf8"),
  readFile(new URL("../src/app/resources/portfolio.ts", import.meta.url), "utf8"),
]);

assert.match(page, /<span>Backend &<\/span><span>Software Engineer<\/span>/);
assert.match(page, /Building reliable backend systems, data-intensive applications, and cloud infrastructure\./);
assert.match(page, /Go · TypeScript · PHP · PostgreSQL · Kafka · Docker · Google Cloud/);
assert.match(page, /11M\+/);
assert.match(page, />View selected work</);
assert.equal((page.match(/className=\{styles\.primaryAction\}/g) ?? []).length, 1);
assert.match(content, /Sandy Budi Wirawan \| Backend & Software Engineer/);
assert.match(portfolio, /role: "Backend & Software Engineer"/);

console.log("Hero positioning contract verified.");
