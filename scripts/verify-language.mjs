import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const files = [
  "src/app/resources/portfolio.ts",
  "src/app/experience/page.tsx",
  "src/components/LanyardShowcase.tsx",
];

const content = await Promise.all(files.map(async (file) => [file, await readFile(new URL(`../${file}`, import.meta.url), "utf8")]));
const mixedLanguagePatterns = [
  /\b(?:Aplikasi|Contoh|Lihat|Buka|Undangan|Responden|Saya|membutuhkan|membuat|untuk|dengan|pengguna|laporan|kebutuhan|fitur|pengujian|halaman|solusi|percakapan|interaktif|Geser|tekan|gunakan|Sisi|kartu|mengangkat|memutar|direkonstruksi|asli|menjadi|objek|Balik)\b/,
  /Browser Anda tidak mendukung/,
];

for (const [file, source] of content) {
  for (const pattern of mixedLanguagePatterns) {
    assert.doesNotMatch(source, pattern, `${file} contains mixed Indonesian recruiter-facing copy: ${pattern}`);
  }
}

const layout = await readFile(new URL("../src/app/layout.tsx", import.meta.url), "utf8");
assert.match(layout, /lang=['"]en['"]/);

const portfolio = content.find(([file]) => file.endsWith("portfolio.ts"))?.[1] ?? "";
for (const label of ["View case study", "View live demo", "Live demo coming soon"]) {
  assert.match(portfolio, new RegExp(label), `Missing standardized CTA: ${label}`);
}

console.log("Primary English language contract verified.");
