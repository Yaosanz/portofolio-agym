import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [portfolio, global, button, buttonComponent, card, accordion] = await Promise.all([
  readFile(new URL("../src/app/portfolio.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/once-ui/styles/global.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/once-ui/components/Button.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/once-ui/components/Button.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/once-ui/components/Card.module.scss", import.meta.url), "utf8"),
  readFile(new URL("../src/once-ui/components/Accordion.module.scss", import.meta.url), "utf8"),
]);

for (const token of ["--interaction-duration", "--interaction-radius", "--interaction-target"]) {
  assert.ok(portfolio.includes(token), `missing ${token}`);
}
assert.match(portfolio, /:where\(a, button, input, select, textarea, summary, \[tabindex\]:not\(\[tabindex="-1"\]\)\):focus-visible/);
assert.match(global, /:active/);
assert.match(button, /:focus-visible/);
assert.doesNotMatch(button, /&:hover, &:focus\s*\{/);
assert.match(button, /aria-busy/);
assert.match(buttonComponent, /aria-busy=\{loading\}/);
assert.match(buttonComponent, /disabled=\{!href && loading\}/);
assert.match(button, /@media \(hover: none\)/);
assert.match(card, /focus-within/);
assert.match(accordion, /focus-within/);
assert.match(global, /@media \(hover: hover\)/);
for (const styles of [button, card, accordion]) assert.match(styles, /prefers-reduced-motion: reduce/);

console.log("Interaction language contract verified.");
