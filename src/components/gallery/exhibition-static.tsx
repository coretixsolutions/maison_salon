"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ExhibitionStaticProps {
  items: GalleryItem[];
  onOpen: (id: string) => void;
  /** True when this rail replaces the 3D scene (reduced motion, no WebGL, small screens). */
  fallback: boolean;
}

/**
 * Static exhibition rail with framed photographs. Used on phones, in reduced
 * motion and when WebGL is unavailable. Fully keyboard and touch accessible:
 * each frame is a button that opens the cinematic viewer.
 */
export function ExhibitionStatic({ items, onOpen, fallback }: ExhibitionStaticProps) {
  return (
    <div data-testid="exhibition-static" data-fallback={fallback ? "true" : "false"}>
      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [-ms-overflow-style:none] [scrollbar-width:thin] sm:gap-6">
        {items.map((item, i) => (
          <article
            key={item.id}
            className={cn(
              "snap-center shrink-0 basis-[82%] sm:basis-[46%] lg:basis-[31%]",
              i % 2 === 1 && "motion-safe:lg:mt-8",
            )}
          >
            <button
              type="button"
              onClick={() => onOpen(item.id)}
              data-testid="exhibit-card"
              className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span className="relative block overflow-hidden rounded-sm border border-gold/45 bg-[#2a211c] p-2.5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] transition-transform duration-500 ease-[var(--ease-silk)] group-hover:-translate-y-1 group-focus-visible:-translate-y-1 sm:[perspective:1200px]">
                <span
                  className={cn(
                    "relative block overflow-hidden bg-obsidian transition-transform duration-700 ease-[var(--ease-silk)]",
                    item.aspect === "landscape" ? "aspect-[16/11]" : item.aspect === "square" ? "aspect-square" : "aspect-[4/5]",
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 31vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-silk)] group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </span>
              </span>
              <span className="mt-4 flex items-start justify-between gap-4">
                <span className="block">
                  <span className="eyebrow block text-[9.5px] text-gold">
                    Exhibit {String(i + 1).padStart(2, "0")} — {item.category}
                  </span>
                  <span className="mt-1.5 block font-display text-[1.6rem] leading-tight text-ivory">
                    {item.title}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
