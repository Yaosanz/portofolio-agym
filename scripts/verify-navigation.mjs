import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";

const [header, layout, styles, content] = await Promise.all([
  readFile(new URL("../src/components/Header.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/layout.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/components/Header.module.scss", import.meta.url), "utf8"),

  readFile(new URL("../src/app/resources/content.js", import.meta.url), "utf8"),
]);

assert.match(layout, /href: '\/', label: home\.label/);
assert.match(layout, /href: '\/work', label: work\.label/);
assert.match(layout, /href: '\/experience', label: experience\.label/);
assert.match(layout, /href: '\/about', label: about\.label/);
assert.match(layout, /href: '\/#services', label: 'Services'/);
assert.match(layout, /href: '\/resume-sandy-budi-wirawan\.pdf', label: 'Resume'/);
assert.match(layout, /href: person\.email, label: 'Contact'/);
assert.ok((await stat(new URL("../public/resume-sandy-budi-wirawan.pdf", import.meta.url))).size > 0);
assert.match(content, /email: profile\.email/);
assert.match(header, /aria-label="Primary navigation"/);
assert.match(header, /aria-current=\{selected \? "page" : undefined\}/);
assert.match(header, /pathname === route \|\| pathname\.startsWith\(`\$\{route\}\/`\)/);
assert.match(styles, /min-height:\s*44px/);
assert.match(header, /styles\.navIcon/);
assert.match(header, />Sandy Budi Wirawan<\/strong>/);
assert.match(styles, /bottom:\s*calc\(var\(--static-space-16\) \+ env\(safe-area-inset-bottom\)\)\s*!important/);
assert.match(styles, /\.identity strong[\s\S]*text-shadow:/);
assert.match(styles, /@media \(max-width: 768px\)[\s\S]*\.position[\s\S]*background:\s*var\(--portfolio-nav\)/);
assert.match(styles, /@media \(max-width: 768px\)[\s\S]*\.position\s*\{[^}]*margin-top:\s*calc\(-1 \* var\(--static-space-16\)\)/);
assert.doesNotMatch(styles, /@media \(max-width: 768px\)[\s\S]*\.position\s*\{[^}]*backdrop-filter:/);
assert.match(styles, /@media \(max-width: 768px\)[\s\S]*\.identity a[\s\S]*flex-direction:\s*column/);
assert.match(styles, /@media \(max-width: 768px\)[\s\S]*\.identity span[\s\S]*display:\s*block/);
assert.match(styles, /@media \(max-width: 768px\)[\s\S]*\.navigation\s*\{[\s\S]*position:\s*fixed\s*!important[\s\S]*top:\s*auto\s*!important[\s\S]*left:\s*50%\s*!important[\s\S]*bottom:\s*calc\(var\(--static-space-16\) \+ env\(safe-area-inset-bottom\)\)\s*!important[\s\S]*translateX\(-50%\)\s*!important[\s\S]*max-width:\s*calc\(100vw - var\(--static-space-4\)\)/);
assert.doesNotMatch(styles, /\.identity,\s*\.theme\s*\{\s*visibility:\s*hidden/);
assert.match(styles, /\.navLabel[\s\S]*clip:\s*rect/);
assert.match(styles, /@media \(max-width: 768px\)/);

console.log("Recruiter navigation contract verified.");
