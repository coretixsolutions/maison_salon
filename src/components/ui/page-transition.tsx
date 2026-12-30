"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { motionTokens } from "@/lib/motion-tokens";

/**
 * Route-level transition foundation (motion-patterns page transition).
 * Reduced motion: opacity-only, fast. Native scrolling is untouched.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "blur(0px)" : "blur(3px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: reduce ? 0 : -10, filter: reduce ? "blur(0px)" : "blur(2px)" }}
        transition={{
          duration: reduce ? motionTokens.duration.fast : 0.42,
          ease: motionTokens.easing.smooth,
        }}
        className="flex flex-1 flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
