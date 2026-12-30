"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { introContent } from "@/lib/hero-content";
import { siteConfig } from "@/lib/site-config";
import { motionTokens } from "@/lib/motion-tokens";
import { zIndex } from "@/lib/tokens";

export const INTRO_STORAGE_KEY = "maison-intro-seen-v1";

type Phase = "hidden" | "showing";

/**
 * Cinematic brand intro. Plays once per browser session on the first visit.
 * - Always shows a Skip intro control. Escape also skips.
 * - Reduced motion: skipped entirely (no motion, no wait).
 * - Never blocks the page: skipping removes it instantly.
 */
export function IntroOverlay() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("hidden");
  const skipRef = useRef<HTMLButtonElement>(null);

  const finish = useCallback(() => {
    // Hiding the child lets AnimatePresence run the dissolve, then unmount it.
    setPhase((current) => (current === "showing" ? "hidden" : current));
  }, []);

  useEffect(() => {
    if (reduce) return;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;

    let cancelled = false;
    // Deferred one frame so the server HTML and first client render match.
    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        /* storage blocked — intro still plays once per page load */
      }
      setPhase("showing");
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  useEffect(() => {
    if (phase !== "showing") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    document.addEventListener("keydown", onKey);
    const holdTimer = window.setTimeout(finish, introContent.holdSeconds * 1000);
    // Move focus to the skip control so keyboard users can always leave.
    const focusTimer = window.setTimeout(() => skipRef.current?.focus(), 80);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(holdTimer);
      window.clearTimeout(focusTimer);
    };
  }, [phase, finish]);

  return (
    <AnimatePresence>
      {phase === "showing" && (
        <motion.div
          key="intro"
          data-testid="intro-overlay"
          className="grain fixed inset-0 flex items-center justify-center overflow-hidden bg-obsidian text-ivory"
          style={{ zIndex: zIndex.intro }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: reduce ? 0.01 : introContent.exitSeconds,
              ease: motionTokens.easing.smooth,
            },
          }}
        >
          {/* Warm espresso glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_115%,rgba(173,145,107,0.32)_0%,rgba(73,58,48,0.35)_38%,rgba(33,28,25,0)_70%)]"
          />

          {/* Silk light sweep */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-[-20%] left-0 w-[55vw] rotate-6 bg-[linear-gradient(90deg,transparent_0%,rgba(232,220,203,0.0)_18%,rgba(232,220,203,0.22)_48%,rgba(173,145,107,0.16)_62%,transparent_100%)] blur-2xl"
            initial={{ x: "-70vw", opacity: 0 }}
            animate={{ x: "115vw", opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.9, ease: motionTokens.easing.smooth, times: [0, 0.25, 0.7, 1] }}
          />

          <div className="relative flex flex-col items-center px-6 text-center">
            {introContent.descriptor && (
              <motion.p
                className="eyebrow text-[10px] text-champagne/85"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: motionTokens.duration.normal }}
              >
                {introContent.descriptor}
              </motion.p>
            )}

            {/* Wordmark — ink reveal through a left-to-right mask */}
            <div className="mt-6 overflow-hidden pb-2">
              <motion.p
                className="font-display text-[clamp(2.8rem,9vw,6.5rem)] font-light leading-[0.95] tracking-[-0.025em] text-ivory"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ delay: 0.25, duration: 1.05, ease: motionTokens.easing.smooth }}
              >
                {introContent.wordmark}
              </motion.p>
            </div>

            {/* Antique gold rule draws in */}
            <motion.span
              aria-hidden="true"
              className="mt-7 block h-px w-[min(18rem,60vw)] origin-center bg-gold"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7, ease: motionTokens.easing.smooth }}
            />

            {/* Editorial statement */}
            <motion.p
              className="mt-7 max-w-md text-sm leading-relaxed text-champagne/90 sm:text-base"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: motionTokens.duration.slow, ease: motionTokens.easing.smooth }}
            >
              {introContent.statement}
            </motion.p>
          </div>

          <button
            ref={skipRef}
            type="button"
            onClick={finish}
            className="absolute right-5 top-5 inline-flex min-h-11 items-center rounded-pill border border-ivory/30 bg-obsidian/30 px-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-md transition-colors duration-200 hover:border-gold hover:text-champagne focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold sm:right-8 sm:top-8"
          >
            {introContent.skipLabel}
          </button>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.24em] text-champagne/80">
            {siteConfig.company} · Portfolio demonstration
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
