"use client";

import { useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useMounted } from "@/hooks/use-safe-motion";
import { gsap, useIsoLayoutEffect } from "@/components/motion/gsap";
import { experienceChapter } from "@/lib/content/home";
import { cn } from "@/lib/utils";

type Mode = "static" | "cinematic";

/**
 * Chapter 04 — The experience.
 * Cinematic mode: a sticky, compositor-friendly gradient layer glides from
 * porcelain ivory through champagne to espresso as the chapter scrolls
 * (the "sunset" transition). Beats switch from ink text to ivory text.
 * Static mode (SSR, no JS, reduced motion): solid blocks in the same sequence.
 */
export function ExperienceChapter() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mounted = useMounted();
  // SSR and first paint render the static blocks; after mount the cinematic
  // sunset layer takes over unless the visitor prefers reduced motion.
  const mode: Mode = mounted && !reduce ? "cinematic" : "static";

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || mode !== "cinematic") return;
    const ctx = gsap.context(() => {
      const backdrop = el.querySelector<HTMLElement>("[data-sunset-layer]");
      const sticky = el.querySelector<HTMLElement>("[data-sunset-viewport]");
      if (backdrop && sticky) {
        gsap.fromTo(
          backdrop,
          { yPercent: 0 },
          {
            yPercent: -66.66,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: () => `top top+=${sticky.offsetHeight * 0.35}`,
              end: "bottom bottom",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-exp-media]").forEach((media) => {
        const img = media.querySelector<HTMLElement>("[data-exp-img]");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.1 },
          {
            yPercent: 4,
            scale: 1.1,
            ease: "none",
            scrollTrigger: { trigger: media, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, [mode]);

  return (
    <section
      ref={root}
      id="experience"
      data-testid="chapter-experience"
      data-mode={mode}
      aria-labelledby="experience-heading"
      className="relative isolate"
    >
      {mode === "cinematic" && (
        <div aria-hidden="true" data-testid="sunset-backdrop" className="absolute inset-0 -z-10">
          <div data-sunset-viewport className="sticky top-0 h-svh overflow-hidden">
            <div
              data-sunset-layer
              className="h-[300%] w-full will-change-transform"
              style={{
                background:
                  "linear-gradient(to bottom, #F7F3ED 0%, #F7F3ED 11%, #E8DCCB 30%, #E8DCCB 40%, #493A30 62%, #211C19 76%, #211C19 100%)",
              }}
            />
          </div>
        </div>
      )}

      <div
        className={cn(
          "container-editorial pb-8 pt-24 sm:pb-12 sm:pt-28 lg:pb-14 lg:pt-36",
          mode === "static" && "bg-ivory",
          mode === "cinematic" ? "text-ink" : "text-ink",
        )}
      >
        <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-12 lg:items-end lg:pb-14">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-gold-ink">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
              {experienceChapter.eyebrow}
            </p>
            <h2
              id="experience-heading"
              className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-light leading-[0.96] tracking-[-0.025em] text-ink"
            >
              {experienceChapter.heading}
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
            From the first warm towel to the last quiet detail, every part of the hour is
            considered.
          </p>
        </div>
      </div>

      {experienceChapter.beats.map((beat, index) => {
        const dark = beat.tone === "dark";
        const reversed = index % 2 === 1;
        // Dark beats carry a solid espresso/obsidian field (matching where the
        // sunset gradient has arrived at that scroll depth) so text contrast is
        // guaranteed and measurable. Light beats stay transparent over the gradient.
        const blockBg = dark ? (index === 2 ? "bg-espresso" : "bg-obsidian") : mode === "static" ? (index === 1 ? "bg-champagne/70" : "bg-ivory") : "";
        return (
          <article
            key={beat.id}
            data-testid="experience-beat"
            data-tone={beat.tone}
            data-header-theme={dark ? "dark" : undefined}
            className={cn("relative", blockBg)}
          >
            <div className="container-editorial grid items-center gap-8 py-14 sm:gap-10 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:py-32">
              <div
                className={cn(
                  "lg:col-span-5",
                  reversed ? "lg:col-start-8 lg:row-start-1" : "lg:col-start-1",
                )}
              >
                <div
                  data-exp-media
                  className={cn(
                    "relative overflow-hidden rounded-sm shadow-[var(--shadow-lift)]",
                    beat.id === "materials" || beat.id === "comfort" ? "aspect-[4/5]" : "aspect-[5/6]",
                  )}
                >
                  <Image
                    data-exp-img
                    src={beat.image}
                    alt={beat.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/25 via-transparent to-transparent" />
                </div>
              </div>

              <div
                className={cn(
                  "lg:col-span-6",
                  reversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7",
                )}
              >
                <p
                  className={cn(
                    "eyebrow flex items-center gap-3 text-[10.5px]",
                    dark ? "text-champagne/90" : "text-gold-ink",
                  )}
                >
                  <span aria-hidden="true" className="inline-block h-px w-6 bg-current opacity-80" />
                  {beat.number} — {beat.label}
                </p>
                <h3
                  className={cn(
                    "mt-5 font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-light leading-[1] tracking-[-0.025em]",
                    dark ? "text-ivory" : "text-ink",
                  )}
                >
                  {beat.title}
                </h3>
                <p
                  className={cn(
                    "mt-5 max-w-md text-base leading-relaxed sm:text-[17px]",
                    dark ? "text-champagne/85" : "text-ink-soft",
                  )}
                >
                  {beat.body}
                </p>
              </div>
            </div>
          </article>
        );
      })}

      <div data-header-theme="dark" className="relative bg-obsidian">
        <div className="container-editorial py-20 text-center sm:py-24 lg:py-28">
          <span aria-hidden="true" className="rule-gold mx-auto block w-40" />
          <p className="mx-auto mt-8 max-w-3xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-light italic leading-tight text-ivory">
            “{experienceChapter.closing}”
          </p>
          <p className="eyebrow mt-7 text-[10px] text-champagne/80">The atelier standard</p>
        </div>
      </div>
    </section>
  );
}

export default ExperienceChapter;
