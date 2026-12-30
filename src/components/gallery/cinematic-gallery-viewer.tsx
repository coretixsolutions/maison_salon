"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronDown, X } from "lucide-react";
import { motionTokens } from "@/lib/motion-tokens";
import { zIndex } from "@/lib/tokens";
import { wrapIndex } from "@/lib/data/gallery";
import type { GalleryItem } from "@/lib/types";

interface Props {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen cinematic gallery. The user scrolls inside the viewer to move
 * between images. Each image is a scroll scene; the active image crossfades
 * with a gentle scale/blur transition.
 */
export function CinematicGalleryViewer({ items, index, onClose, onIndexChange }: Props) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [direction, setDirection] = useState(1);

  const safeIndex = wrapIndex(index, items.length);
  const item = items[safeIndex];

  const go = useCallback(
    (delta: number) => {
      if (!items.length) return;
      setDirection(delta >= 0 ? 1 : -1);
      onIndexChange(wrapIndex(safeIndex + delta, items.length));
    },
    [items.length, onIndexChange, safeIndex],
  );

  const goTo = useCallback(
    (next: number) => {
      if (next === safeIndex) return;
      setDirection(next > safeIndex ? 1 : -1);
      onIndexChange(wrapIndex(next, items.length));
    },
    [items.length, onIndexChange, safeIndex],
  );

  // Focus + body scroll lock.
  useEffect(() => {
    openerRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(t);
      openerRef.current?.focus?.();
    };
  }, []);

  // Keyboard controls.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        go(1);
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        go(-1);
        return;
      }
      if (event.key === "Tab") {
        const root = dialogRef.current;
        if (!root) return;
        const nodes = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Scroll inside the viewer drives the active image.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || items.length < 2) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = scroller.scrollHeight - scroller.clientHeight;
      if (max <= 0) return;
      const progress = Math.min(Math.max(scroller.scrollTop / max, 0), 1);
      const next = Math.min(items.length - 1, Math.round(progress * (items.length - 1)));
      if (next !== safeIndex) {
        setDirection(next > safeIndex ? 1 : -1);
        onIndexChange(next);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items.length, onIndexChange, safeIndex]);

  // When index changes via buttons/keys, move the scroll position to match.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || items.length < 2) return;
    const max = scroller.scrollHeight - scroller.clientHeight;
    if (max <= 0) return;
    const target = (safeIndex / (items.length - 1)) * max;
    // Only sync when far away (button/key navigation), not during normal scroll.
    if (Math.abs(scroller.scrollTop - target) > scroller.clientHeight * 0.6) {
      scroller.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    }
  }, [items.length, reduce, safeIndex]);

  const progress = items.length > 1 ? safeIndex / (items.length - 1) : 1;

  const imageTransition = reduce
    ? { duration: motionTokens.duration.fast, ease: motionTokens.easing.smooth }
    : { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

  const content = (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery viewer: ${item.title}`}
      data-testid="cinematic-viewer"
      className="fixed inset-0 bg-[#120d0a] text-ivory"
      style={{ zIndex: zIndex.modal }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
    >
      {/* Top bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-4 bg-gradient-to-b from-[#120d0a]/85 via-[#120d0a]/25 to-transparent px-4 pb-16 pt-4 sm:px-8 sm:pt-6">
        <div className="pointer-events-auto">
          <p className="eyebrow text-[10px] text-gold">Maison Salon · Spatial exhibition</p>
          <p className="mt-2 text-[11px] tracking-[0.04em] text-champagne/75" data-testid="cinematic-counter">
            {String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery viewer"
          className="pointer-events-auto inline-flex size-11 items-center justify-center rounded-pill border border-ivory/20 bg-[#120d0a]/35 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      {/* Scroll container */}
      <div ref={scrollerRef} className="absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain" data-testid="cinematic-scroll">
        {/* Sticky cinematic stage */}
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute inset-0">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={item.id}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04, y: direction > 0 ? 28 : -28, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: direction > 0 ? -24 : 24, filter: "blur(6px)" }}
                transition={imageTransition}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.alt} className="absolute inset-0 size-full object-cover" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120d0a] via-[#120d0a]/28 to-[#120d0a]/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#120d0a]/55 via-transparent to-[#120d0a]/20" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content */}
          <div className="relative z-10 flex h-full items-end">
            <div className="grid w-full gap-6 px-5 pb-16 pt-28 sm:px-8 sm:pb-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-12 lg:pb-16">
              <div className="max-w-3xl">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={item.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: reduce ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="eyebrow text-[10px] text-gold">
                      {item.category} · Exhibit {String(safeIndex + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(2.6rem,7vw,6rem)] font-light leading-[0.9] tracking-[-0.03em] text-ivory">
                      {item.title}
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-champagne/85 sm:text-lg">
                      {item.caption}
                    </p>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-champagne/60">
                      {item.alt}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-3 lg:justify-self-end">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="inline-flex size-12 items-center justify-center rounded-pill border border-ivory/20 bg-[#120d0a]/25 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <ArrowLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="inline-flex size-12 items-center justify-center rounded-pill border border-ivory/20 bg-[#120d0a]/25 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <ArrowRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          {safeIndex === 0 && items.length > 1 ? (
            <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-champagne/55 sm:flex">
              <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
              <ChevronDown aria-hidden="true" className="size-4 animate-bounce" />
            </div>
          ) : null}

          {/* Progress rail */}
          <div className="absolute bottom-0 left-0 right-0 z-20 h-px bg-ivory/10">
            <div className="h-full bg-gold transition-[width] duration-500 ease-[var(--ease-silk)]" style={{ width: `${progress * 100}%` }} />
          </div>

          {/* Index dots / quick nav */}
          <div className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2 sm:right-6 sm:flex">
            {items.map((entry, i) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}: ${entry.title}`}
                aria-pressed={i === safeIndex}
                className="group flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span
                  aria-hidden="true"
                  className={[
                    "block h-px transition-all duration-300",
                    i === safeIndex ? "w-7 bg-gold" : "w-3 bg-ivory/30 group-hover:w-5 group-hover:bg-ivory/60",
                  ].join(" ")}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Scroll scenes (create scroll distance) */}
        <div aria-hidden="true" className="pointer-events-none">
          {items.map((entry, i) => (
            <div key={entry.id} style={{ height: i === 0 ? "0px" : "100svh" }} />
          ))}
          {/* extra space so last item is reachable */}
          <div style={{ height: "20svh" }} />
        </div>
      </div>
    </motion.div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(content, document.body);
}
