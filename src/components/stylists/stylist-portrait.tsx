import Image from "next/image";
import type { Stylist } from "@/lib/types";
import { cn, initials } from "@/lib/utils";

const aspectClass = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
} as const;

export interface StylistPortraitProps {
  stylist: Stylist;
  aspect?: keyof typeof aspectClass;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

/**
 * Stylist portrait. Uses the editorial image when the profile has one, and a
 * typographic monogram plate otherwise (no real person is shown in the demo).
 * Server-safe — no client hooks.
 */
export function StylistPortrait({
  stylist,
  aspect = "portrait",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className,
  imageClassName,
}: StylistPortraitProps) {
  if (stylist.image) {
    return (
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-sm bg-champagne",
          aspectClass[aspect],
          className,
        )}
      >
        <Image
          src={stylist.image}
          alt={stylist.imageAlt || `Editorial portrait for ${stylist.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Monogram portrait plate for ${stylist.name}, ${stylist.role}`}
      className={cn(
        "grain relative flex w-full flex-col justify-between overflow-hidden rounded-sm bg-[linear-gradient(160deg,#493a30_0%,#2a211c_55%,#211c19_100%)] p-7",
        aspectClass[aspect],
        className,
      )}
    >
      <span className="eyebrow text-[9.5px] text-gold">Atelier plate</span>
      <span
        aria-hidden="true"
        className="font-display text-[clamp(4.5rem,9vw,7rem)] font-light leading-none text-champagne/90"
      >
        {initials(stylist.name)}
      </span>
      <span className="flex flex-col gap-1.5 border-t border-gold/40 pt-4">
        <span className="font-display text-xl italic text-champagne">{stylist.name}</span>
        <span className="eyebrow text-[9px] text-champagne/70">{stylist.role}</span>
      </span>
    </div>
  );
}
