import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg" | "xl";
  className?: string;
  id?: string;
}

const sizeMap = {
  xl: "h-display-xl",
  lg: "h-display-lg",
  md: "h-display-md",
} as const;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  size = "lg",
  className,
  id,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        centered && "items-center text-center",
        !centered && "items-start",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow flex items-center gap-3",
            tone === "dark" ? "text-champagne" : "text-gold-ink",
            centered && "justify-center",
          )}
        >
          <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
          {eyebrow}
          {centered && (
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
          )}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          sizeMap[size],
          tone === "dark" ? "text-ivory" : "text-ink",
          centered && "mx-auto max-w-4xl",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "prose-editorial text-base sm:text-lg",
            tone === "dark" && "text-champagne/90",
            centered && "mx-auto text-center",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
