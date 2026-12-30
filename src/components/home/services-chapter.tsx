"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { servicesChapter } from "@/lib/content/home";
import { cn } from "@/lib/utils";

const collections = servicesChapter.collections;

/**
 * Chapter 02 — Signature services.
 * Desktop: an editorial index of six large typographic rows. The row in focus
 * drives a tiltable spotlight image stage with a gentle 3D perspective.
 * Mobile: a staggered set of image cards with visible text (no hover needed).
 * All copy is visible in the DOM; hover only adds a preview and a spotlight.
 */
export function ServicesChapter() {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onStageMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    if (reduce) return;
    el.style.setProperty("--ry", `${((px - 0.5) * 7).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`);
  };

  const onStageLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  const onRowMove = (event: PointerEvent<HTMLLIElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(0)}px`);
    el.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(0)}px`);
  };

  return (
    <section
      id="services"
      data-testid="chapter-services"
      data-header-theme="dark"
      aria-labelledby="services-chapter-heading"
      className="relative isolate overflow-clip bg-obsidian text-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80rem_40rem_at_15%_0%,rgb(73_58_48/0.85),transparent_65%)]"
      />
      <div className="container-editorial pb-24 pt-24 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-champagne/85">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-gold" />
              {servicesChapter.eyebrow}
            </p>
            <h2
              id="services-chapter-heading"
              className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-light leading-[0.96] tracking-[-0.025em] text-ivory"
            >
              {servicesChapter.heading}
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-champagne/80 lg:col-span-5 lg:justify-self-end">
            {servicesChapter.intro}
          </p>
        </div>

        {/* Desktop: typographic index + spotlight preview stage */}
        <div className="mt-14 hidden gap-12 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div
                ref={stageRef}
                onPointerMove={onStageMove}
                onPointerLeave={onStageLeave}
                data-testid="services-stage"
                className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-espresso shadow-[var(--shadow-lift)] [perspective:1400px]"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <div
                  className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-silk)] will-change-transform"
                  style={{
                    transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(1.04)",
                  }}
                >
                  {collections.map((col, index) => (
                    <Image
                      key={col.id}
                      src={col.image}
                      alt={col.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 0px, 38vw"
                      data-services-image={col.id}
                      className={cn(
                        "object-cover transition-[opacity,transform] duration-[900ms] ease-[var(--ease-silk)]",
                        index === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
                      )}
                    />
                  ))}
                </div>
                {/* Spotlight follows the pointer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(18rem circle at var(--mx, 50%) var(--my, 50%), rgb(232 220 203 / 0.24), transparent 70%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="eyebrow text-[9.5px] text-champagne/85">
                      {collections[active].number} — Collection
                    </p>
                    <p
                      data-testid="services-stage-title"
                      className="mt-1.5 font-display text-[1.7rem] leading-none text-ivory"
                    >
                      {collections[active].name}
                    </p>
                  </div>
                  <span className="eyebrow hidden text-[9px] text-champagne/70 sm:inline">
                    {String(active + 1).padStart(2, "0")} / 06
                  </span>
                </div>
              </div>
              <p className="mt-4 hidden text-xs text-champagne/60 lg:block">
                Move across the menu to preview each collection.
              </p>
            </div>
          </div>

          <ul className="lg:col-span-7" onMouseLeave={() => setActive(0)}>
            {collections.map((col, index) => {
              const isActive = index === active;
              return (
                <li
                  key={col.id}
                  onPointerMove={onRowMove}
                  onPointerEnter={() => setActive(index)}
                  className="group relative border-t border-ivory/12 last:border-b"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                      isActive && "opacity-100",
                    )}
                    style={{
                      background:
                        "radial-gradient(22rem circle at var(--mx, 50%) var(--my, 50%), rgb(173 145 107 / 0.16), transparent 72%)",
                    }}
                  />
                  <Link
                    href={col.href}
                    onFocus={() => setActive(index)}
                    data-testid="service-row"
                    aria-current={isActive ? "true" : undefined}
                    className="relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:grid-cols-[4rem_1fr_auto] sm:gap-6 lg:py-8"
                  >
                    <span
                      className={cn(
                        "eyebrow text-[10.5px] transition-colors duration-500",
                        isActive ? "text-gold" : "text-champagne/45",
                      )}
                    >
                      {col.number}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block font-display text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.02] tracking-[-0.02em] transition-[color,transform] duration-500 ease-[var(--ease-silk)]",
                          isActive ? "translate-x-1 text-ivory" : "text-ivory/80",
                        )}
                      >
                        {col.name}
                      </span>
                      <span className="mt-2 block max-w-md text-sm leading-relaxed text-champagne/65">
                        {col.summary}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        "size-5 self-center transition-[color,transform] duration-500 ease-[var(--ease-silk)]",
                        isActive ? "-translate-y-0.5 translate-x-0.5 text-gold" : "text-champagne/40",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile and tablet: staggered editorial cards */}
        <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:hidden">
          {collections.map((col, index) => (
            <li key={col.id} className={cn(index % 2 === 1 && "sm:mt-14")}>
              <Link
                href={col.href}
                data-testid="service-card"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <div
                  className={cn(
                    "relative overflow-hidden rounded-sm bg-espresso",
                    index % 3 === 0 ? "aspect-[4/5]" : index % 3 === 1 ? "aspect-square" : "aspect-[5/6]",
                  )}
                >
                  <Image
                    src={col.image}
                    alt={col.imageAlt}
                    fill
                    sizes="(max-width: 640px) 92vw, 46vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-silk)] group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent" />
                  <span className="eyebrow absolute left-4 top-4 text-[9.5px] text-champagne/90">{col.number}</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.75rem] leading-[1.05] text-ivory">{col.name}</h3>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-gold" />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-champagne/70">{col.summary}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-20">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-ivory underline decoration-gold/70 underline-offset-[6px] transition-colors hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            View the full service menu
            <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
          </Link>
          <p className="text-xs text-champagne/55">Sample menu. Prices and services are demo content.</p>
        </div>
      </div>
    </section>
  );
}

export default ServicesChapter;
