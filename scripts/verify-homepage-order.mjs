import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");
const hero = page.indexOf("className={styles.hero}");
const work = page.indexOf('aria-labelledby="selected-work-heading"');
const stats = page.indexOf('aria-label="Professional highlights"');
const services = page.indexOf('id="services"');
const contact = page.indexOf('id="contact"');

assert.ok(hero >= 0 && work > hero, "Selected Work must follow the hero");
assert.ok(work < stats, "Selected Work must precede supporting highlights");
assert.ok(work < services && services < contact, "Services must remain discoverable after engineering evidence");
assert.match(page, /services\.map\(\(service\) =>/);
assert.match(page, /Service options include/);
assert.doesNotMatch(page, /Selected engagements across/);
assert.doesNotMatch(page, /styles\.servicePreview/);
assert.doesNotMatch(page, /styles\.whatsappAction/);
assert.match(page, /Explore services/);

console.log("Homepage evidence-first order verified.");
