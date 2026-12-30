import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MediaAspect = "portrait" | "landscape" | "square" | "wide" | "tall" | "video";

const aspectMap: Record<MediaAspect, string> = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/7]",
  square: "aspect-square",
  video: "aspect-video",
};

export interface MediaFrameProps {
  /** Image path or URL. Leave empty to show the styled placeholder. */
  src?: string | null;
  alt: string;
  aspect?: MediaAspect;
  sizes?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  rounded?: "none" | "sm" | "md" | "lg";
  className?: string;
  imageClassName?: string;
  /** Text shown on the placeholder surface. */
  placeholderLabel?: string;
  children?: ReactNode;
}

const roundedMap = {
  none: "",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
} as const;

/**
 * Consistent image container: fixed aspect ratio, cover crop, optional slow
 * hover zoom and a styled placeholder for assets not yet available.
 */
export function MediaFrame({
  src,
  alt,
  aspect = "portrait",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  hoverZoom = false,
  rounded = "lg",
  className,
  imageClassName,
  placeholderLabel,
  children,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "group/media relative isolate overflow-hidden bg-champagne",
        roundedMap[rounded],
        aspectMap[aspect],
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-cover transition-transform duration-[1200ms] ease-[var(--ease-silk)]",
            hoverZoom && "group-hover:scale-[1.04]",
            imageClassName,
          )}
        />
      ) : (
        <div
          role={alt ? "img" : undefined}
          aria-label={alt || undefined}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(120%_100%_at_20%_0%,#E8DCCB_0%,#F7F3ED_58%,#E8DCCB_100%)] text-espresso"
        >
          <span aria-hidden="true" className="font-display text-5xl font-light tracking-tight text-gold">
            M
          </span>
          <span className="eyebrow text-[10px] text-espresso">
            {placeholderLabel ?? "Image coming soon"}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
