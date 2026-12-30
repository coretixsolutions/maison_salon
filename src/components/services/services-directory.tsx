"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { serviceCategories } from "@/lib/data/services";
import { useCatalog } from "@/lib/store/use-catalog";
import { cn, formatDuration, formatPrice } from "@/lib/utils";
import type { Service, ServiceCategory } from "@/lib/types";

type Filter = "All" | ServiceCategory;

/**
 * Editorial service directory with category filters.
 * Cards alternate between a wide feature card and standard portrait cards so
 * the page reads like a menu spread, not a uniform grid.
 */
export function ServicesDirectory() {
  const { services } = useCatalog();
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? services : services.filter((s) => s.category === filter)),
    [filter, services],
  );

  const groups = useMemo(() => {
    if (filter !== "All") return null;
    return serviceCategories
      .filter((c): c is ServiceCategory => c !== "All")
      .map((category) => ({ category, items: services.filter((s) => s.category === category) }))
      .filter((g) => g.items.length > 0);
  }, [filter, services]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div
          role="group"
          aria-label="Filter services by category"
          className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {serviceCategories.map((category) => {
            const active = filter === category;
            const items = category === "All" ? services : services.filter((s) => s.category === category);
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(category)}
                className={cn(
                  "inline-flex h-11 shrink-0 snap-start items-center gap-2 rounded-pill border px-5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                  active
                    ? "border-obsidian bg-obsidian text-ivory"
                    : "border-line-strong bg-transparent text-ink-soft hover:border-espresso hover:text-ink",
                )}
              >
                {category}
                <span aria-hidden="true" className={cn("text-[10px] font-medium", active ? "text-champagne/80" : "text-ink-muted")}>
                  {items.length}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-ink-muted" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "service" : "services"}
          {filter !== "All" ? ` in ${filter}` : ""} · sample pricing
        </p>
      </div>

      {groups ? (
        <div className="mt-16 flex flex-col gap-20">
          {groups.map((group) => (
            <section key={group.category} aria-labelledby={`cat-${group.category.replace(/\W+/g, "-")}`}>
              <div className="flex items-baseline justify-between gap-6 border-b border-line pb-5">
                <h2
                  id={`cat-${group.category.replace(/\W+/g, "-")}`}
                  className="font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-none text-ink"
                >
                  {group.category}
                </h2>
                <span className="eyebrow text-[10px] text-gold-ink">
                  {String(group.items.length).padStart(2, "0")} {group.items.length === 1 ? "service" : "services"}
                </span>
              </div>
              <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
                {group.items.map((service, i) => {
                  const wide = group.items.length > 1 && i === 0;
                  return (
                    <li
                      key={service.id}
                      className={cn(wide ? "sm:col-span-2 lg:col-span-12" : "lg:col-span-6")}
                    >
                      <ServiceCard service={service} wide={wide} />
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {visible.map((service) => (
            <li key={service.id} className="lg:col-span-6">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ServiceCard({
  service,
  wide = false,
}: {
  service: Service;
  wide?: boolean;
}) {
  return (
    <Reveal as="article" className="group h-full">
      <div className={cn("flex h-full flex-col", wide && "lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-10")}>
        <Link
          href={`/services/${service.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className={cn(
            "relative block overflow-hidden rounded-sm bg-champagne",
            wide ? "aspect-[4/3] lg:col-span-7 lg:aspect-[16/10]" : "aspect-[4/3]",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={service.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:scale-[1.04]"
          />
          <span className="absolute left-4 top-4 rounded-pill bg-ivory/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-espresso backdrop-blur-sm">
            {service.category}
          </span>
        </Link>

        <div
          className={cn(
            "flex flex-1 flex-col pt-5",
            wide && "lg:col-span-5 lg:justify-center lg:pt-0",
          )}
        >
          <h3
            className={cn(
              "font-display font-light leading-[1.02] tracking-[-0.02em] text-ink",
              wide ? "text-[clamp(2rem,3.4vw,2.9rem)]" : "text-[clamp(1.7rem,2.4vw,2.15rem)]",
            )}
          >
            <Link
              href={`/services/${service.slug}`}
              className="transition-colors hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {service.name}
            </Link>
          </h3>
          <p className="mt-2 font-display text-lg italic leading-snug text-espresso">{service.tagline}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">{service.description}</p>

          <dl className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-sm">
            <div className="flex items-center gap-2">
              <dt className="eyebrow text-[9.5px] text-ink-muted">From</dt>
              <dd className="font-display text-2xl leading-none text-ink">{formatPrice(service.priceFrom)}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Duration</dt>
              <dd className="flex items-center gap-1.5 text-ink-soft">
                <Clock aria-hidden="true" className="size-3.5 text-gold-ink" />
                {formatDuration(service.durationMin)}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={`/booking?service=${service.slug}`}
              className="inline-flex h-11 items-center gap-2 rounded-pill bg-obsidian px-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold"
            >
              Book this service
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
            <Link
              href={`/services/${service.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-gold/70 underline-offset-[6px] transition-colors hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              View details
              <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
