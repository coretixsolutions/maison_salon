"use client";

import { useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { gsap, useIsoLayoutEffect } from "@/components/motion/gsap";
import { philosophyChapter } from "@/lib/content/home";
import { siteConfig } from "@/lib/site-config";

/**
 * Chapter 01 — The philosophy.
 * Oversized serif headline with a masked line reveal, gentle word-level
 * parallax, an ink-inspired image reveal and a slow background glow.
 * GSAP owns this chapter; reduced motion renders the final state.
 */
export function PhilosophyChapter() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || reduce) return;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-phil-line]");
      const words = gsap.utils.toArray<HTMLElement>("[data-phil-word]");
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: el, start: "top 72%", end: "top 18%", scrub: 0.8 },
      });
      tl.fromTo(lines, { yPercent: 112 }, { yPercent: 0, stagger: 0.09, duration: 1 })
        .fromTo(
          "[data-phil-fade]",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7 },
          0.35,
        )
        .fromTo(
          "[data-phil-frame]",
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" },
          0.15,
        )
        .fromTo("[data-phil-img]", { scale: 1.18 }, { scale: 1, duration: 1.4 }, 0.15);

      // Letter/word-level parallax: each word drifts at a slightly different rate.
      words.forEach((word, i) => {
        const drift = ((i % 4) - 1.5) * 10;
        gsap.fromTo(
          word,
          { yPercent: -drift * 0.5 },
          {
            yPercent: drift * 0.5,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });

      // Restrained background movement.
      gsap.fromTo(
        "[data-phil-glow]",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={root}
      id="philosophy"
      data-testid="chapter-philosophy"
      aria-labelledby="philosophy-heading"
      className="relative isolate overflow-clip bg-ivory"
    >
      <div
        aria-hidden="true"
        data-phil-glow
        className="pointer-events-none absolute -right-40 top-1/4 -z-10 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(232_220_203/0.9),rgb(232_220_203/0))] blur-2xl"
      />
      <div className="container-editorial grid gap-14 pb-24 pt-24 sm:pb-28 sm:pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-40 lg:pt-44">
        <div className="lg:col-span-7">
          <p data-phil-fade className="eyebrow flex items-center gap-3 text-gold-ink">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
            {philosophyChapter.eyebrow}
          </p>
          <h2 id="philosophy-heading" className="mt-7 font-display font-light leading-[0.94] tracking-[-0.03em] text-ink">
            {philosophyChapter.headline.map((line) => (
              <span key={line.text} className="block overflow-hidden py-[0.06em]">
                <span data-phil-line className="block text-[clamp(2.75rem,7.4vw,6.6rem)]">
                  {line.text.split(" ").map((word, i) => (
                    <span key={`${word}-${i}`} data-phil-word className="inline-block will-change-transform">
                      {word}
                      {i < line.text.split(" ").length - 1 ? "\u00A0" : ""}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h2>

          <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-[1.2fr_0.8fr] sm:gap-10">
            <p data-phil-fade className="prose-editorial max-w-lg text-base sm:text-lg">
              {philosophyChapter.body}
            </p>
            <div data-phil-fade className="border-l border-gold/50 pl-5">
              <p className="text-[15px] leading-relaxed text-ink-soft">{philosophyChapter.aside}</p>
              <p className="mt-5 font-display text-xl italic text-espresso">{philosophyChapter.signature}</p>
            </div>
          </div>
        </div>

        <figure className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <div
            data-phil-frame
            data-testid="philosophy-image"
            className="relative aspect-[4/5] overflow-hidden rounded-sm bg-champagne shadow-[var(--shadow-lift)]"
          >
            <Image
              data-phil-img
              src={philosophyChapter.image}
              alt={philosophyChapter.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 34vw"
              className="object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/25 via-transparent to-transparent" />
          </div>
          <figcaption data-phil-fade className="mt-4 flex items-baseline justify-between gap-4 text-xs text-ink-muted">
            <span>The mirror corner, morning</span>
            <span className="eyebrow text-[9.5px] text-gold-ink">{siteConfig.name}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default PhilosophyChapter;
