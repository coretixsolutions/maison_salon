"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { motionTokens } from "@/lib/motion-tokens";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Rise distance in px. Defaults to the md token. */
  y?: number;
  /** Render as a different motion element if needed. Defaults to div. */
  as?: "div" | "section" | "li" | "article";
}

/**
 * Scroll reveal: fades and rises once when the element enters the viewport.
 * Reduced motion: opacity-only, short duration.
 * Uses `viewport={{ once: true }}` per motion-patterns rule 7.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = motionTokens.distance.lg,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y, scale: reduce ? 1 : 0.985, filter: reduce ? "blur(0px)" : "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduce ? motionTokens.duration.fast : 0.85,
        ease: motionTokens.easing.smooth,
        delay: reduce ? 0 : delay,
      }}
    >
      {children}
    </Comp>
  );
}
