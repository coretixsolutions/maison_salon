import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible field wrapper. Pair with Input, Textarea or Select, and pass the
 * same `id` and aria props through `describedBy`.
 */
export function Field({ id, label, hint, error, optional, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium tracking-wide text-ink">
          {label}
        </label>
        {optional && (
          <span className="text-xs text-ink-muted">Optional</span>
        )}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-[#9a3324]" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export const controlClass =
  "w-full min-h-12 rounded-sm border border-line-strong/80 bg-ivory/70 px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 transition-[border-color,box-shadow,background-color] duration-300 ease-[var(--ease-silk)] focus:border-gold focus:bg-surface focus:outline-none focus:ring-2 focus:ring-gold/25 disabled:opacity-60 disabled:bg-champagne/40 aria-[invalid=true]:border-[#9a3324] aria-[invalid=true]:ring-[#9a3324]/20";
