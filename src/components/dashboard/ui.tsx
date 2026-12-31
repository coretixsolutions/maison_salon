import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BookingStatus } from "@/lib/types";

/** Shared, quiet building blocks for the management console. */

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="eyebrow text-[10px] text-gold-ink">{eyebrow}</p>}
        <h1 className="mt-1.5 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.01em] text-ink">
          {title}
        </h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("min-w-0 rounded-md border border-line bg-surface shadow-[var(--shadow-soft)]", className)}>
      {(title || actions) && (
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            {title && <h2 className="font-display text-xl font-medium leading-tight text-ink">{title}</h2>}
            {description && <p className="mt-1 text-xs leading-relaxed text-ink-muted">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={cn("p-5", bodyClassName)}>{children}</div>
    </section>
  );
}

export function DemoNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("rounded-sm border border-gold/40 bg-champagne/35 px-3.5 py-2.5 text-xs leading-relaxed text-espresso", className)}>
      {children}
    </p>
  );
}

const STATUS_STYLES: Record<BookingStatus, { label: string; tone: BadgeTone; dot: string }> = {
  pending: { label: "Pending", tone: "gold", dot: "bg-gold" },
  confirmed: { label: "Confirmed", tone: "success", dot: "bg-[#3f6b4f]" },
  completed: { label: "Completed", tone: "info", dot: "bg-espresso" },
  cancelled: { label: "Cancelled", tone: "danger", dot: "bg-[#9a3324]" },
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  const meta = STATUS_STYLES[status];
  return (
    <Badge tone={meta.tone} className="gap-1.5 normal-case tracking-[0.06em]">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", meta.dot)} />
      {meta.label}
    </Badge>
  );
}

export function statusLabel(status: BookingStatus) {
  return STATUS_STYLES[status].label;
}

export function EmptyBlock({
  title,
  body,
  action,
  icon,
}: {
  title: string;
  body: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-md border border-dashed border-line-strong px-6 py-12 text-center">
      {icon && <span className="mb-3 inline-flex size-11 items-center justify-center rounded-full bg-champagne text-gold-ink">{icon}</span>}
      <p className="font-display text-xl text-ink">{title}</p>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-soft">{body}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ReadOnlyNotice({ children }: { children: ReactNode }) {
  return (
    <p role="note" className="rounded-sm border border-line bg-champagne/40 px-4 py-3 text-sm text-espresso">
      {children}
    </p>
  );
}
