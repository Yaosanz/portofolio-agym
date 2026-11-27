"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

const ease = [0.22, 1, 0.36, 1] as const;
const routeMotion = {
  "/work": { x: 18, y: 0, scale: 0.995 },
  "/experience": { x: 0, y: 20, scale: 0.99 },
  "/about": { x: -14, y: 10, scale: 0.995 },
} as const;

export function PageMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const reducedMotion = useReducedMotion();
  const entrance = Object.entries(routeMotion).find(([route]) => pathname.startsWith(route))?.[1] ?? { x: 0, y: 18, scale: 0.992 };

  const transition = reducedMotion ? { duration: 0 } : { duration: 0.55, ease };

  return (
    <motion.div
      key={pathname}
      style={{ width: "100%", display: "flex", justifyContent: "center" }}
      initial={reducedMotion ? false : { opacity: 0, x: entrance.x, y: entrance.y, filter: "blur(8px)" }}
      animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)", transition: { ...transition, staggerChildren: 0.06 } }}
    >
      <motion.div
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
        initial={reducedMotion ? false : { opacity: 0.72, scale: entrance.scale }}
        animate={{ opacity: 1, scale: 1 }}
        transition={transition}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
