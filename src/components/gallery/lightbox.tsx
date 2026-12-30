"use client";

import { useCallback, useEffect, useRef, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { useMounted } from "@/hooks/use-safe-motion";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { motionTokens } from "@/lib/motion-tokens";
import { zIndex } from "@/lib/tokens";
import { wrapIndex } from "@/lib/data/gallery";
import type { GalleryItem } from "@/lib/types";

export interface LightboxState {
  items: GalleryItem[];
  index: number;
}

interface LightboxProps {
  state: LightboxState | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Cinematic image viewer. Keyboard: Escape closes, Left/Right move, Tab is
 * trapped. Touch: horizontal swipe moves between images. Focus returns to the
 * element that opened the viewer. Reduced motion: opacity-only, no slide.
 */
export function GalleryLightbox({ state, onClose, onNavigate }: LightboxProps) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const mounted = useMounted();
  const open = Boolean(state);
  const items = state?.items ?? [];
  const index = state ? wrapIndex(state.index, items.length) : 0;
  const item = items[index];

  const go = useCallback(
    (delta: number) => {
      if (!items.length) return;
      onNavigate(wrapIndex(index + delta, items.length));
    },
    [index, items.length, onNavigate],
  );

  // Remember the opener, lock scroll, focus the close button, restore on close.
  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      openerRef.current?.focus?.();
    };
  }, [open]);

  // Keyboard: Escape, arrows, Tab trap.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
        return;
      }
      if (event.key === "ArrowLeft") {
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
  }, [open, go, onClose]);

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start == null) return;
    const end = event.changedTouches[0]?.clientX ?? start;
    const delta = end - start;
    if (Math.abs(delta) > 48) go(delta < 0 ? 1 : -1);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${item.title}`}
          data-testid="lightbox"
          className="fixed inset-0 flex flex-col bg-[#17120f] text-ivory"
          style={{ zIndex: zIndex.modal }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
            <p className="eyebrow text-[10.5px] text-champagne/80">
              {item.category}
              <span className="mx-2 text-gold" aria-hidden="true">
                ·
              </span>
              <span data-testid="lightbox-counter">
                {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex size-11 items-center justify-center rounded-pill border border-ivory/25 text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 z-10 inline-flex size-11 items-center justify-center rounded-pill bg-obsidian/60 text-ivory backdrop-blur transition-colors hover:bg-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:left-5"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <motion.div
              key={item.id}
              className="relative h-full w-full max-w-6xl"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 85vw"
                className="select-none object-contain"
                draggable={false}
                data-testid="lightbox-image"
              />
            </motion.div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 z-10 inline-flex size-11 items-center justify-center rounded-pill bg-obsidian/60 text-ivory backdrop-blur transition-colors hover:bg-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-5"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="px-5 pb-6 pt-4 text-center sm:px-8 sm:pb-8">
            <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight text-ivory">{item.title}</h2>
            <p className="mx-auto mt-1.5 max-w-xl text-sm leading-relaxed text-champagne/80">{item.caption}</p>
            <p className="mt-3 text-[11px] text-champagne/70">
              Use the arrow keys or swipe to browse · Esc to close · Fictional sample image
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
