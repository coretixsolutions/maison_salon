"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
// (motion handled by Reveal / child components)
import { ArrowRight, ArrowUpRight, Compass } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import type { GalleryItem } from "@/lib/types";
import { ExhibitionStatic } from "./exhibition-static";
import { CinematicGalleryViewer } from "./cinematic-gallery-viewer";

const Exhibition3D = dynamic(() => import("./exhibition-3d"), {
  ssr: false,
  loading: () => <ExhibitionSkeleton />,
});

function ExhibitionSkeleton() {
  return (
    <div
      data-testid="exhibition-skeleton"
      className="flex h-[62svh] min-h-[440px] max-h-[680px] items-center justify-center rounded-sm border border-ivory/10 bg-[#1a1411]"
      role="status"
    >
      <p className="eyebrow flex items-center gap-3 text-[9.5px] text-champagne/70">
        <span aria-hidden="true" className="inline-block size-1.5 animate-pulse rounded-full bg-gold" />
        Preparing the exhibition room
      </p>
    </div>
  );
}

/**
 * Gallery: a spatial exhibition (3D room with static fallback) plus a curated
 * "House signatures" editorial section. Both open the cinematic full-screen viewer.
 */
export function GalleryExperience({ items }: { items: GalleryItem[] }) {
  const [cinematicIndex, setCinematicIndex] = useState<number | null>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending");
  const [stageVisible, setStageVisible] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const exhibits = useMemo(
    () =>
      items
        .filter((item) => typeof item.exhibit === "number")
        .sort((a, b) => (a.exhibit ?? 0) - (b.exhibit ?? 0)),
    [items],
  );

  // Device capability check: use 3D when WebGL is available and motion is allowed.
  useEffect(() => {
    const probe = () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.matchMedia("(max-width: 767px)").matches;
      const cores = typeof navigator !== "undefined" ? (navigator.hardwareConcurrency ?? 4) : 4;
      let webgl = false;
      // Allow 3D on mobile too when WebGL is available; keep static only for reduced motion or no WebGL.
      if (!reduceMotion && cores >= 2) {
        try {
          const canvas = document.createElement("canvas");
          webgl = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
        } catch {
          webgl = false;
        }
      }
      // On very small screens without enough cores, prefer the static rail.
      if (small && cores < 4) webgl = false;
      setMode(webgl ? "3d" : "static");
    };
    const id = requestAnimationFrame(probe);
    return () => cancelAnimationFrame(id);
  }, []);

  // Lazy mount: only load the three.js bundle when the exhibition nears the viewport.
  useEffect(() => {
    if (mode !== "3d" || stageVisible) return;
    const el = stageRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setStageVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStageVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mode, stageVisible]);

  const openById = useCallback(
    (id: string) => {
      const index = exhibits.findIndex((item) => item.id === id);
      if (index >= 0) setCinematicIndex(index);
    },
    [exhibits],
  );

  const signatures = [
    {
      item: items.find((i) => i.slug === "the-gold-bob"),
      serviceName: "Couture Colour",
      serviceHref: "/services/couture-colour",
      note: "Hand-painted tone, shaped around the cut.",
    },
    {
      item: items.find((i) => i.slug === "the-silk-cut"),
      serviceName: "Signature Cut & Styling",
      serviceHref: "/services/signature-cut-and-styling",
      note: "A clean line, finished with movement.",
    },
    {
      item: items.find((i) => i.slug === "champagne-ribbons"),
      serviceName: "Balayage Illumination",
      serviceHref: "/services/balayage-illumination",
      note: "Soft light, blended for a natural grow-out.",
    },
  ].filter((entry): entry is typeof entry & { item: GalleryItem } => Boolean(entry.item));

  return (
    <>
      {/* Opening band */}
      <section
        data-header-theme="dark"
        className="grain relative isolate overflow-hidden bg-obsidian text-ivory"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70rem_36rem_at_20%_0%,rgb(73_58_48/0.85),transparent_65%)]"
        />
        <div className="container-editorial flex min-h-[78svh] flex-col justify-end pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
          <p className="eyebrow flex items-center gap-3 text-champagne/85">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-gold" />
            The gallery
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(3rem,8vw,7rem)] font-light leading-[0.92] tracking-[-0.03em] text-ivory">
            A room of light, <span className="italic text-champagne">seen twice.</span>
          </h1>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-base leading-relaxed text-champagne/85 sm:text-lg">
              Walk through a quiet spatial exhibition, then discover the house signatures — selected
              looks, each with the craft behind it.
            </p>
            <dl className="flex gap-8 text-ivory sm:gap-12">
              <div>
                <dt className="eyebrow text-[9.5px] text-gold">Exhibits</dt>
                <dd className="mt-1.5 font-display text-3xl leading-none">{exhibits.length}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[9.5px] text-gold">Signatures</dt>
                <dd className="mt-1.5 font-display text-3xl leading-none">{signatures.length}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[9.5px] text-gold">The room</dt>
                <dd className="mt-1.5 font-display text-3xl leading-none">01</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Part A — spatial exhibition */}
      <section
        id="exhibition"
        data-header-theme="dark"
        aria-labelledby="exhibition-heading"
        className="relative bg-[#17120f] pb-20 pt-16 text-ivory sm:pt-20 lg:pb-28 lg:pt-24"
      >
        <div className="container-editorial">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-champagne/80">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-gold" />
                01 — The spatial exhibition
              </p>
              <h2
                id="exhibition-heading"
                className="mt-5 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[0.96] tracking-[-0.025em] text-ivory"
              >
                Five frames, one room.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-champagne/80 lg:col-span-5 lg:justify-self-end">
              An espresso room with brass trim and a single moving spotlight. Move between the
              frames with the controls, or select any frame to open it in the viewer.
            </p>
          </div>

          <div ref={stageRef} className="mt-10" data-testid="exhibition-stage">
            {mode === "3d" && stageVisible ? (
              <Exhibition3D items={exhibits} onOpen={openById} />
            ) : (
              <ExhibitionStatic items={exhibits} onOpen={openById} fallback={mode !== "pending"} />
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-champagne/75">
            <p className="flex items-center gap-2">
              <Compass aria-hidden="true" className="size-3.5 text-gold" />
              {mode === "3d"
                ? "A room you can explore. It stays still when you stop."
                : "A simple gallery view for this screen or setting."}
            </p>
            <a
              href="#signatures"
              className="inline-flex items-center gap-2 text-sm font-medium text-ivory underline decoration-gold/70 underline-offset-[6px] transition-colors hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Continue to the signatures
              <ArrowRight aria-hidden="true" className="size-4 rotate-90 text-gold" />
            </a>
          </div>
        </div>
      </section>

      {/* Part B — signature looks (unique editorial section) */}
      <section
        id="signatures"
        aria-labelledby="signatures-heading"
        className="relative bg-ivory py-20 text-ink sm:py-24 lg:py-32"
      >
        <div className="container-editorial">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-gold-ink">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
                02 — The house signatures
              </p>
              <h2
                id="signatures-heading"
                className="mt-5 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[0.96] tracking-[-0.025em] text-ink"
              >
                Three looks. Three rituals.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
              The exhibition shows the room. This section shows the craft behind selected looks — and the
              service that creates each one.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-7">
            {signatures.map((entry, index) => {
              const item = entry.item;
              return (
                <Reveal key={item.id} delay={index * 0.08} className="group">
                  <button
                    type="button"
                    onClick={() => {
                      const exhibitIndex = exhibits.findIndex((e) => e.id === item.id);
                      if (exhibitIndex >= 0) setCinematicIndex(exhibitIndex);
                    }}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    aria-label={`Open ${item.title} in the gallery viewer`}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-champagne">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 30vw"
                        className="object-cover transition-transform duration-[900ms] ease-[var(--ease-silk)] group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                        <span className="eyebrow text-[9.5px] text-champagne">{item.category}</span>
                        <span className="inline-flex size-9 items-center justify-center rounded-pill bg-ivory/90 text-obsidian transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                        </span>
                      </div>
                    </div>
                  </button>
                  <p className="mt-5 font-display text-[2rem] leading-[1.02] text-ink">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{entry.note}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.caption}</p>
                  <Link
                    href={entry.serviceHref}
                    className="mt-4 inline-flex items-center gap-2 text-sm text-ink underline decoration-gold/70 underline-offset-[6px] transition-colors hover:decoration-gold"
                  >
                    {entry.serviceName}
                    <ArrowRight aria-hidden="true" className="size-3.5 text-gold" />
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 grid gap-6 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="eyebrow text-gold-ink">The atelier detail</p>
              <p className="mt-3 max-w-2xl font-display text-[clamp(1.8rem,3vw,3rem)] font-light leading-[1.05] text-ink">
                Every look starts with a conversation, then the hands do the quiet work.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-gold/70 underline-offset-[6px] transition-colors hover:decoration-gold"
            >
              Explore all services
              <ArrowRight aria-hidden="true" className="size-4 text-gold" />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section data-header-theme="dark" className="relative overflow-hidden bg-obsidian py-20 text-ivory sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_0%,rgb(115_87_69/0.28),transparent_70%)]"
        />
        <div className="container-editorial">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-champagne/80">Your turn</p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-light leading-[0.96] tracking-[-0.025em] text-ivory">
              Your own chapter starts <span className="italic text-champagne">in the chair.</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/booking"
                className="inline-flex min-h-11 items-center justify-center rounded-pill bg-gold px-7 py-3.5 text-sm font-medium tracking-wide text-obsidian transition-[background-color,transform,box-shadow] duration-300 ease-[var(--ease-silk)] hover:-translate-y-0.5 hover:bg-gold-soft hover:shadow-[0_10px_40px_rgb(176_141_87/0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Book an appointment
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-pill border border-ivory/35 px-7 py-3.5 text-sm font-medium tracking-wide text-ivory transition-[background-color,border-color,transform] duration-300 ease-[var(--ease-silk)] hover:-translate-y-0.5 hover:border-ivory/70 hover:bg-ivory/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
              >
                Back to the maison
              </Link>
            </div>
          </div>
        </div>
      </section>

      {cinematicIndex !== null && (
        <CinematicGalleryViewer
          items={exhibits}
          index={cinematicIndex}
          onClose={() => setCinematicIndex(null)}
          onIndexChange={setCinematicIndex}
        />
      )}
    </>
  );
}
