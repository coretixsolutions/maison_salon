"use client";

import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motionTokens, springs } from "@/lib/motion-tokens";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "inverse"
  | "link";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-[0.08em] uppercase transition-[color,background-color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-silk)] select-none disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold";

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "rounded-pill bg-obsidian text-ivory hover:bg-espresso hover:shadow-[0_10px_30px_rgb(28_21_18/0.16)] active:bg-obsidian border border-obsidian",
  secondary:
    "rounded-pill border border-espresso/60 text-ink hover:bg-espresso hover:text-ivory hover:shadow-[0_10px_30px_rgb(28_21_18/0.10)] active:bg-obsidian",
  ghost:
    "rounded-pill text-ink hover:bg-champagne/70 active:bg-champagne border border-transparent",
  inverse:
    "rounded-pill bg-ivory text-obsidian hover:bg-champagne hover:shadow-[0_10px_30px_rgb(28_21_18/0.18)] active:bg-champagne border border-ivory",
  link: "rounded-xs text-ink underline underline-offset-[6px] decoration-gold/70 hover:decoration-gold px-0 py-0 normal-case tracking-normal font-medium",
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "text-[11px] px-4 h-10 min-h-10",
  md: "text-xs px-6 h-12 min-h-12",
  lg: "text-xs px-8 h-14 min-h-14",
};

type MotionConflictProps =
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragExit"
  | "onDragLeave"
  | "onDragOver"
  | "onDrop"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
  | "onTransitionEnd";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, MotionConflictProps> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      loadingText,
      iconLeft,
      iconRight,
      fullWidth,
      className,
      children,
      disabled,
      type = "button",
      ...rest
    },
    ref,
  ) {
    const reduce = useReducedMotion();
    const isLink = variant === "link";
    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        whileTap={reduce || disabled || loading ? undefined : { scale: motionTokens.scale.press }}
        transition={springs.snappy}
        className={cn(
          base,
          variantClass[variant],
          isLink ? "" : sizeClass[size],
          fullWidth && "w-full",
          className,
        )}
        {...rest}
      >
        {loading ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          iconLeft
        )}
        <span>{loading && loadingText ? loadingText : children}</span>
        {!loading && iconRight}
      </motion.button>
    );
  },
);

export interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
  external?: boolean;
  prefetch?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  fullWidth,
  className,
  children,
  external,
  prefetch,
  onClick,
  ...rest
}: ButtonLinkProps) {
  const isLink = variant === "link";
  const cls = cn(
    base,
    variantClass[variant],
    isLink ? "" : sizeClass[size],
    fullWidth && "w-full",
    className,
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" onClick={onClick} {...rest}>
        {iconLeft}
        <span>{children}</span>
        {iconRight}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} prefetch={prefetch} onClick={onClick} {...rest}>
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </Link>
  );
}
