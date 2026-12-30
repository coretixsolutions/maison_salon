"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { gsap, useIsoLayoutEffect } from "@/components/motion/gsap";
import { artistsChapter, artistPortraitAlt, artistPortraits } from "@/lib/content/home";
import { stylists } from "@/lib/data/stylists";
import { cn } from "@/lib/utils";

/** Typographic portrait plate used when a stylist has no photograph yet. */
function MonogramPlate({ name, role }: { name: string; role: string }) {
  const initials = name
    .replace(/[^\p{L}\s-]/gu, "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
  return (
    <div
      role="img"
      aria-label={`Monogram portrait plate for ${name}`}
      className="grain relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-sm bg-[linear-gradient(160deg,#493a30_0%,#2a211c_55%,#211c19_100%)] p-7"
    >
      <span className="eyebrow text-[9.5px] text-gold">Atelier plate</span>
      <span className="font-display text-[clamp(5rem,11vw,8rem)] font-light leading-none text-champagne/90">
        {initials}
      </span>
      <span className="flex flex-col gap-1.5 border-t border-gold/40 pt-4">
        <span className="font-display text-xl italic text-champagne">{name}</span>
        <span className="eyebrow text-[9px] text-champagne/65">{role}</span>
      </span>
    </div>
  );
}

/**
 * Chapter 03 — The artists.
 * Editorial profile rows with gentle portrait parallax and a clip reveal.
 * Every profile shows portrait (or monogram plate), name, role, specialties,
 * experience, profile link and a booking link without any hover.
 */
export function ArtistsChapter() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || reduce) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-artist-media]").forEach((media) => {
        const img = media.querySelector<HTMLElement>("[data-artist-img]");
        gsap.fromTo(
          media,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.inOut",
            duration: 1.1,
            scrollTrigger: { trigger: media, start: "top 82%", end: "top 45%", scrub: 0.6 },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.1 },
            {
              yPercent: 5,
              scale: 1.1,
              ease: "none",
              scrollTrigger: { trigger: media, start: "top bottom", end: "bottom top", scrub: 0.8 },
            },
          );
        }
      });
    }, el);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={root}
      id="artists"
      data-testid="chapter-artists"
      aria-labelledby="artists-heading"
      className="relative bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="container-editorial">
        <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-gold-ink">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
              {artistsChapter.eyebrow}
            </p>
            <h2
              id="artists-heading"
              className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-light leading-[0.96] tracking-[-0.025em] text-ink"
            >
              {artistsChapter.heading}
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
            {artistsChapter.intro}
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-20 sm:gap-24 lg:gap-28">
          {stylists.map((stylist, index) => {
            const portrait = artistPortraits[stylist.id];
            const reversed = index % 2 === 1;
            const firstName = stylist.name.split(" ")[0];
            return (
              <article
                key={stylist.id}
                data-testid="artist"
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <figure
                  className={cn(
                    "lg:col-span-5",
                    reversed ? "lg:col-start-8 lg:row-start-1" : "lg:col-start-1",
                  )}
                >
                  <div
                    data-artist-media
                    className={cn(
                      "relative overflow-hidden rounded-sm bg-champagne shadow-[var(--shadow-soft)]",
                      reversed ? "aspect-[4/5] lg:mr-6" : "aspect-[4/5] lg:ml-6",
                    )}
                  >
                    {portrait ? (
                      <Image
                        data-artist-img
                        src={portrait}
                        alt={artistPortraitAlt[stylist.id] ?? `Editorial portrait for ${stylist.name}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 38vw"
                        className="object-cover will-change-transform"
                      />
                    ) : (
                      <div data-artist-img className="absolute inset-0 will-change-transform">
                        <div className="absolute inset-[-6%]">
                          <MonogramPlate name={stylist.name} role={stylist.role} />
                        </div>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between text-xs text-ink-muted">
                    <span>Fictional sample profile</span>
                    <span className="font-display text-base italic text-espresso">{stylist.role}</span>
                  </figcaption>
                </figure>

                <div
                  className={cn(
                    "lg:col-span-6",
                    reversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7",
                  )}
                >
                  <p className="eyebrow text-[10px] text-gold-ink">
                    {String(index + 1).padStart(2, "0")} — {stylist.role}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[0.98] tracking-[-0.025em] text-ink">
                    {stylist.name}
                  </h3>
                  <p className="mt-4 max-w-lg font-display text-[1.35rem] italic leading-snug text-espresso">
                    {stylist.bio}
                  </p>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">{stylist.longBio}</p>

                  <dl className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:gap-10">
                    <div>
                      <dt className="eyebrow text-[9.5px] text-ink-muted">Specialties</dt>
                      <dd className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink-soft">
                        {stylist.specialties.map((s, i) => (
                          <span key={s} className="flex items-center gap-3">
                            {s}
                            {i < stylist.specialties.length - 1 && (
                              <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
                            )}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[9.5px] text-ink-muted">Experience</dt>
                      <dd className="mt-1.5 text-sm text-ink-soft">
                        {stylist.yearsExperience} years in the craft
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                    <Link
                      href={`/booking?stylist=${stylist.slug}`}
                      className="inline-flex h-11 items-center gap-2 rounded-pill bg-obsidian px-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-ivory transition-colors duration-200 hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold"
                    >
                      Book with {firstName}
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
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="text-xs text-ink-muted">
            Portraits and monogram plates are sample art direction. All profiles are fictional.
          </p>
          <Link
            href="/stylists"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-gold/70 underline-offset-[6px] transition-colors hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Meet the whole team
            <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ArtistsChapter;
