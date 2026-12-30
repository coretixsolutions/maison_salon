"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { zIndex } from "@/lib/tokens";
import { cn } from "@/lib/utils";

export type ToastTone = "neutral" | "success" | "danger";

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** Auto dismiss delay in ms. Default 5000. */
  duration?: number;
}

interface ToastItem extends ToastInput {
  id: number;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toneIcon: Record<ToastTone, ReactNode> = {
  neutral: <Info aria-hidden="true" className="size-4 text-gold" />,
  success: <CheckCircle2 aria-hidden="true" className="size-4 text-[#3f6b4f]" />,
  danger: <TriangleAlert aria-hidden="true" className="size-4 text-[#9a3324]" />,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const counter = useRef(0);
  const reduce = useReducedMotion();

  const dismiss = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((input: ToastInput) => {
    counter.current += 1;
    const id = counter.current;
    setItems((prev) => [...prev.slice(-2), { id, ...input }]);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-none fixed inset-x-4 bottom-4 flex flex-col items-end gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6"
        style={{ zIndex: zIndex.toast }}
      >
        <AnimatePresence mode="sync">
          {items.map((item) => (
            <ToastCard key={item.id} item={item} onDismiss={dismiss} reduce={Boolean(reduce)} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({
  item,
  onDismiss,
  reduce,
}: {
  item: ToastItem;
  onDismiss: (id: number) => void;
  reduce: boolean;
}) {
  const tone = item.tone ?? "neutral";
  useEffect(() => {
    const ms = item.duration ?? 5000;
    if (ms <= 0) return;
    const timer = window.setTimeout(() => onDismiss(item.id), ms);
    return () => window.clearTimeout(timer);
  }, [item.id, item.duration, onDismiss]);

  return (
    <motion.div
      layout
      role={tone === "danger" ? "alert" : "status"}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, x: motionTokens.distance.xl, scale: motionTokens.scale.subtle }
      }
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, x: motionTokens.distance.lg, scale: motionTokens.scale.subtle }
      }
      transition={reduce ? { duration: motionTokens.duration.fast } : springs.snappy}
      className={cn(
        "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-md border bg-surface p-4 shadow-lift",
        tone === "danger" ? "border-[#9a3324]/40" : "border-line",
      )}
    >
      <span className="mt-0.5 shrink-0">{toneIcon[tone]}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{item.title}</p>
        {item.description && (
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.description}</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        aria-label="Dismiss notification"
        className="-mr-1 -mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-pill text-ink-muted transition-colors hover:bg-champagne hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <X aria-hidden="true" className="size-3.5" />
      </button>
    </motion.div>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
