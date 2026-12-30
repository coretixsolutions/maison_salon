"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";

/**
 * SSR-safe mount flag. Server output renders as "not mounted" so the
 * `initial` state can match the server HTML exactly.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(id);
  }, []);
  return mounted;
}

/**
 * Safe fade/rise motion. Degrades to an opacity-only fade when the user
 * prefers reduced motion.
 */
export function useSafeMotion(distance: number = motionTokens.distance.md) {
  const reduce = useReducedMotion();
  return {
    reduce: Boolean(reduce),
    initial: { opacity: 0, y: reduce ? 0 : distance },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -distance },
  };
}
