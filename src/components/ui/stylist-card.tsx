import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Stylist } from "@/lib/types";
import { MediaFrame, type MediaAspect } from "@/components/ui/media-frame";

export interface StylistCardProps {
  stylist: Stylist;
  imageSrc?: string | null;
  aspect?: MediaAspect;
  className?: string;
}

export function StylistCard({ stylist, imageSrc, aspect = "portrait", className }: StylistCardProps) {
  const src = imageSrc === undefined ? stylist.image : imageSrc;
  return (
    <article className={className}>
      <Link
        href={`/stylists/${stylist.slug}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold rounded-lg"
      >
        <MediaFrame
          src={src}
          alt={`${stylist.name}, ${stylist.role}`}
          aspect={aspect}
          hoverZoom
          placeholderLabel={stylist.role}
        >
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-obsidian/75 via-obsidian/20 to-transparent p-5 pt-16 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <p className="text-sm leading-relaxed text-ivory">
              {stylist.specialties.slice(0, 3).join(" · ")}
            </p>
          </div>
        </MediaFrame>
        <div className="flex items-start justify-between gap-4 pt-5">
          <div>
            <h3 className="font-display text-[1.65rem] leading-[1.08] text-ink">
              {stylist.name}
            </h3>
            <p className="eyebrow mt-2 text-[10.5px] text-gold-ink">{stylist.role}</p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{stylist.bio}</p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1.5 size-5 shrink-0 text-gold transition-transform duration-300 ease-[var(--ease-silk)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </Link>
    </article>
  );
}
