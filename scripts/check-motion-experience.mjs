import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const motionSource = readFileSync(new URL("../src/components/MotionExperience.tsx", import.meta.url), "utf8");
const homeSource = readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf8");

assert(manifest.dependencies["framer-motion"], "framer-motion must remain the single motion dependency");
for (const feature of ["motion", "AnimatePresence", "LayoutGroup", "drag", "whileHover", "whileInView", "pathLength"]) {
  assert(motionSource.includes(feature), `MotionExperience must include ${feature}`);
}
for (const component of ["TypewriterText", "ScrambleText", "MotionCarousel", "MotionSection", "DraggablePortrait"]) {
  assert(motionSource.includes(`export function ${component}`), `${component} must be exported`);
  assert(homeSource.includes(component), `${component} must be used on the home page`);
}
assert(motionSource.includes("export function AnimateActivity"), "AnimateActivity must be exported");
assert.match(motionSource, /const visibleLength = reducedMotion \? phrase\.length : length;/, "Reduced motion must reveal the complete typewriter phrase");
console.log("Motion experience contract passed.");
