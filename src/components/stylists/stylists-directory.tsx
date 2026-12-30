"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { StylistPortrait } from "@/components/stylists/stylist-portrait";
import { useCatalog } from "@/lib/store/use-catalog";
import { workDayRange } from "@/lib/data/stylists";
import { cn, formatPrice } from "@/lib/utils";

/** Stylist directory driven by the editable store catalog. */
export function StylistsDirectory() {
  const { stylists, services } = useCatalog();

  if (stylists.length === 0) {
    return (
      <div className="rounded-sm border border-dashed border-line-strong px-6 py-14 text-center">
        <h2 className="font-display text-2xl font-light text-ink">No artists are listed right now.</h2>
        <p className="mt-2 text-sm text-ink-soft">Please check back soon, or contact the salon.</p>
      </div>
    );
  }

  return (
    <>
      <ul className="grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
        {stylists.map((stylist, index) => {
          const offered = services.filter((s) => s.stylistIds.includes(stylist.id));
          const featured = stylist.featured;
          const wide = index === 0 || (featured && index % 3 === 0);
          return (
            <li
              key={stylist.id}
              data-testid="stylist-card"
              className={cn(
                wide ? "md:col-span-2 lg:col-span-12" : "lg:col-span-4",
                !wide && index === 1 && "lg:col-span-8",
              )}
            >
              <Reveal as="article" className="group h-full">
                <div className={cn("flex h-full flex-col gap-6", wide && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12")}>
                  <Link
                    href={`/stylists/${stylist.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className={cn("block shrink-0", wide ? "lg:col-span-5" : "w-full")}
                  >
                    <StylistPortrait
                      stylist={stylist}
                      aspect={wide ? "portrait" : "tall"}
                      sizes={wide ? "(min-width: 1024px) 38vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"}
                      imageClassName="transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:scale-[1.04]"
                    />
                  </Link>

                  <div className={cn("flex flex-1 flex-col", wide && "lg:col-span-7")}>
                    <p className="eyebrow text-[10px] text-gold-ink">
                      {String(index + 1).padStart(2, "0")} — {stylist.role}
                    </p>
                    <h2
                      className={cn(
                        "mt-2 font-display font-light leading-[0.98] tracking-[-0.025em] text-ink",
                        wide ? "text-[clamp(2.6rem,5vw,4.25rem)]" : "text-[clamp(2rem,2.8vw,2.6rem)]",
                      )}
                    >
                      <Link href={`/stylists/${stylist.slug}`} className="transition-colors hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                        {stylist.name}
                      </Link>
                    </h2>
                    <p className="mt-3 max-w-lg font-display text-[1.3rem] italic leading-snug text-espresso">{stylist.bio}</p>
                    {wide && (
                      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">{stylist.longBio.split("\n\n")[0]}</p>
                    )}

                    <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                      <div>
                        <dt className="eyebrow text-[9.5px] text-ink-muted">Specialties</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{stylist.specialties.join(" · ")}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-[9.5px] text-ink-muted">Availability</dt>
                        <dd className="mt-1.5 text-sm text-ink-soft">
                          {workDayRange(stylist)} · {stylist.yearsExperience} years
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-xs text-ink-muted">
                      {offered.length} services
                      {offered.length > 0 ? ` · from ${formatPrice(Math.min(...offered.map((s) => s.priceFrom)))}` : ""}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Link
                        href={`/booking?stylist=${stylist.slug}`}
                        className="inline-flex h-11 items-center gap-2 rounded-pill bg-obsidian px-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold"
                      >
                        Book with {stylist.name.split(" ")[0]}
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Link>
                      <Link
                        href={`/stylists/${stylist.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-gold/70 underline-offset-[6px] transition-colors hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                      >
                        View profile
                        <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <p className="mt-16 border-t border-line pt-6 text-xs text-ink-muted">
        All profiles are fictional sample data. Portraits use editorial imagery; stylists without a
        portrait show a typographic monogram plate.
      </p>
    </>
  );
}
