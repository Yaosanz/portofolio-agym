import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [manifest, motion, experience, template, header, theme] = await Promise.all([
  readFile(new URL("../package.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../src/components/PageMotion.tsx", import.meta.url), "utf8").catch(() => ""),
  readFile(new URL("../src/components/MotionExperience.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/template.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/layout.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/components/ThemeToggle.tsx", import.meta.url), "utf8"),
]);

assert.ok(manifest.dependencies["framer-motion"], "framer-motion must be a production dependency");
assert.ok(manifest.dependencies["lucide-react"], "lucide-react must be a production dependency");
assert.match(motion, /useReducedMotion/);
assert.match(motion, /motion\.div/);
assert.doesNotMatch(motion, /motion\.main/);
assert.doesNotMatch(motion, /AnimatePresence|\bexit=/);
assert.match(motion, /staggerChildren/);
assert.doesNotMatch(motion, /repeat:\s*Infinity/);
assert.match(experience, /const \[motionReady, setMotionReady\] = useState\(false\)/);
assert.match(experience, /setMotionReady\(true\)/);
assert.match(experience, /motionReady && !reducedMotion/);
for (const route of ["/work", "/experience", "/about"]) assert.ok(motion.includes(route), `missing route-matched motion for ${route}`);
assert.match(template, /<PageMotion>/);
assert.match(header, /from 'lucide-react'/);
assert.match(theme, /from "lucide-react"/);
console.log("Premium motion and Lucide contract verified.");
