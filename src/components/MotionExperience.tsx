"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import styles from "./MotionExperience.module.scss";

const carouselItems = [
  { eyebrow: "Banking IT", title: "Device reliability", detail: "ATM, CRM, EDC, and branch equipment." },
  { eyebrow: "Network", title: "Customer connectivity", detail: "Fiber installation, Wi-Fi, and troubleshooting." },
  { eyebrow: "Web", title: "Customer feedback", detail: "A survey application accessed by QR code." },
];

export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const reducedMotion = useReducedMotion();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (reducedMotion) return;
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let frame = 0;
    const timer = window.setInterval(() => {
      setOutput(text.split("").map((character, index) => character === " " || index < frame / 2 ? character : glyphs[Math.floor(Math.random() * glyphs.length)]).join(""));
      frame += 1;
      if (frame > text.length * 2) window.clearInterval(timer);
    }, 34);
    return () => window.clearInterval(timer);
  }, [reducedMotion, text]);

  return <span className={className} aria-label={text}>{output}</span>;
}

export function TypewriterText({ phrases, className }: { phrases: string[]; className?: string }) {
  const reducedMotion = useReducedMotion();
  const [motionReady, setMotionReady] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [length, setLength] = useState(0);
  const phrase = phrases[phraseIndex] ?? "";
  const animate = motionReady && !reducedMotion;
  const visibleLength = motionReady && reducedMotion ? phrase.length : length;

  useEffect(() => setMotionReady(true), []);

  useEffect(() => {
    if (!animate || phrases.length === 0) return;
    const complete = length === phrase.length;
    const timer = window.setTimeout(() => {
      if (complete) {
        setPhraseIndex((current) => (current + 1) % phrases.length);
        setLength(0);
      } else {
        setLength((current) => current + 1);
      }
    }, complete ? 1500 : 58);
    return () => window.clearTimeout(timer);
  }, [animate, length, phrase.length, phrases.length]);

  return <span className={className} aria-live="polite"><span>{phrase.slice(0, visibleLength)}</span>{animate && <span className={styles.cursor} aria-hidden="true" />}</span>;
}

export function MotionSvgLine({ className }: { className?: string }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.svg className={className} viewBox="0 0 420 22" preserveAspectRatio="none" aria-hidden="true">
      <motion.path d="M2 12 C88 2 124 20 208 10 S336 5 418 12" initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.1, ease: "easeInOut", delay: .35 }} />
      <motion.circle cx="418" cy="12" r="3" initial={{ scale: reducedMotion ? 1 : 0 }} animate={{ scale: 1 }} transition={{ delay: reducedMotion ? 0 : 1.35 }} />
    </motion.svg>
  );
}

export function MotionCarousel() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const item = carouselItems[active];
  const select = (index: number) => setActive((index + carouselItems.length) % carouselItems.length);

  return (
    <LayoutGroup id="hero-carousel">
      <div className={styles.carousel} aria-roledescription="carousel" aria-label="Areas of expertise">
        <AnimatePresence mode="wait" initial={!reducedMotion}>
          <motion.div className={styles.slide} key={item.title} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.18} onDragEnd={(_, info) => Math.abs(info.offset.x) > 45 && select(active + (info.offset.x < 0 ? 1 : -1))} initial={{ opacity: 0, x: reducedMotion ? 0 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reducedMotion ? 0 : -24 }} transition={{ duration: reducedMotion ? 0 : .28 }}>
            <span>{item.eyebrow}</span><strong>{item.title}</strong><small>{item.detail}</small>
          </motion.div>
        </AnimatePresence>
        <div className={styles.carouselControls}>
          {carouselItems.map((entry, index) => <button type="button" onClick={() => select(index)} aria-label={`Show ${entry.eyebrow}`} aria-current={active === index ? "true" : undefined} key={entry.eyebrow}>{active === index && <motion.span layoutId="active-carousel-dot" />}</button>)}
        </div>
      </div>
    </LayoutGroup>
  );
}

export function AnimateActivity({ active, children }: { active: boolean; children: ReactNode }) {
  return <AnimatePresence initial={false}>{active && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{children}</motion.div>}</AnimatePresence>;
}

export function DraggablePortrait({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();
  return <motion.div className={className} drag={reducedMotion ? false : true} dragConstraints={{ left: -18, right: 18, top: -18, bottom: 18 }} dragElastic={.12} whileHover={reducedMotion ? undefined : { rotate: -1.5, scale: 1.015 }} whileTap={reducedMotion ? undefined : { scale: .985 }} transition={{ type: "spring", stiffness: 320, damping: 24 }}>{children}</motion.div>;
}

export function MotionSection(props: ComponentProps<typeof motion.section>) {
  const reducedMotion = useReducedMotion();
  return <motion.section initial={reducedMotion ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: reducedMotion ? 0 : .55, ease: [.2, .75, .25, 1] }} {...props} />;
}
