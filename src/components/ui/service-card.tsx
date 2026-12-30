import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Service } from "@/lib/types";
import { formatDuration, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { MediaFrame, type MediaAspect } from "@/components/ui/media-frame";

export interface ServiceCardProps {
  service: Service;
  /** Override the image. Pass null to show the placeholder surface. */
  imageSrc?: string | null;
  aspect?: MediaAspect;
  className?: string;
}

export function ServiceCard({ service, imageSrc, aspect = "portrait", className }: ServiceCardProps) {
  const src = imageSrc === undefined ? service.image : imageSrc;
  return (
    <article className={className}>
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold rounded-lg"
      >
        <MediaFrame
          src={src}
          alt={`${service.name} at the salon`}
          aspect={aspect}
          hoverZoom
          placeholderLabel={service.category}
        >
          <span className="absolute left-4 top-4 z-10">
            <Badge tone="dark" className="backdrop-blur">
              {service.category}
            </Badge>
          </span>
        </MediaFrame>
        <div className="flex flex-1 flex-col gap-2.5 pt-5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-[1.65rem] leading-[1.08] text-ink transition-colors duration-300 group-hover:text-espresso">
              {service.name}
            </h3>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1.5 size-5 shrink-0 text-gold transition-transform duration-300 ease-[var(--ease-silk)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
          <p className="text-[15px] leading-relaxed text-ink-soft">{service.tagline}</p>
          <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-3.5 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="size-4 text-gold" />
              {formatDuration(service.durationMin)}
            </span>
            <span className="font-semibold text-ink">
              From {formatPrice(service.priceFrom)}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
