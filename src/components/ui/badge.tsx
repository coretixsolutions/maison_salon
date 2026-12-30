import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "gold" | "neutral" | "dark" | "success" | "danger" | "info";

const tones: Record<BadgeTone, string> = {
  gold: "border-gold/50 bg-gold/10 text-espresso",
  neutral: "border-line-strong bg-transparent text-ink-soft",
  dark: "border-transparent bg-obsidian text-ivory",
  success: "border-[#3f6b4f]/40 bg-[#3f6b4f]/10 text-[#2f5540]",
  danger: "border-[#9a3324]/40 bg-[#9a3324]/10 text-[#7d281c]",
  info: "border-espresso/30 bg-champagne/70 text-espresso",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
