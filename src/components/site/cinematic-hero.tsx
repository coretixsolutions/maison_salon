"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, CalendarHeart } from "lucide-react";
import { heroScenes, type HeroScene } from "@/lib/hero-content";
import { useMounted } from "@/hooks/use-safe-motion";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SCENE_COUNT = heroScenes.length;

/* ------------------------------------------------------------------ */
/* Headline: words wrapped in masks so GSAP can slide them upward      */
/* ------------------------------------------------------------------ */

function words(segments: HeroScene["headline"]) {
  const list: Array<{ text: string; italic?: boolean }> = [];
  for (const seg of segments) {
    for (const word of seg.text.split(/\s+/).filter(Boolean)) {
      list.push({ text: word, italic: seg.italic });
    }
  }
  return list;
}

function MaskedHeadline({ scene, headingLevel }: { scene: HeroScene; headingLevel: "h1" | "h2" }) {
  const Tag = headingLevel;
  return (
    <Tag
      className={cn(
        "mt-5 font-display font-light leading-[0.98] tracking-[-0.025em] text-ivory",
        "text-[clamp(2.6rem,6.4vw,5.6rem)]",
        scene.align === "center" && "mx-auto",
      )}
    >
      {words(scene.headline).map((w, i) => (
        <span key={`${w.text}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]">
            <span className={cn("hero-word inline-block will-change-transform", w.italic && "italic")}>
              {w.text}
            </span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Media backdrop: video (desktop/mobile source) + poster image        */
/* ------------------------------------------------------------------ */

function MediaBackdrop({
  scene,
  priority = false,
  showVideo = false,
  videoRef,
  onVideoError,
}: {
  scene: HeroScene;
  priority?: boolean;
  showVideo?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  onVideoError?: () => void;
}) {
  return (
    <>
      {showVideo && scene.video && (
        <video
          ref={videoRef}
          data-testid="hero-video"
          className="absolute inset-0 h-full w-full object-cover"
          poster={scene.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onError={onVideoError}
        />
      )}
      <picture>
        {scene.mobileImage && <source media="(max-width: 767px)" srcSet={scene.mobileImage} />}
        <img
          src={scene.image}
          alt=""
          aria-hidden="true"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="hero-media-img absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: scene.objectPosition ?? "center" }}
        />
      </picture>
    </>
  );
}

function SceneGradient({ scene }: { scene: HeroScene }) {
  if (scene.align === "center") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(85%_85%_at_50%_50%,rgba(33,28,25,0.82)_0%,rgba(33,28,25,0.58)_55%,rgba(33,28,25,0.42)_100%)]"
      />
    );
  }
  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          scene.align === "left"
            ? "bg-gradient-to-r from-obsidian/92 via-obsidian/60 to-obsidian/10"
            : "bg-gradient-to-l from-obsidian/92 via-obsidian/60 to-obsidian/10",
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-obsidian/35"
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Scene text + invitation actions                                      */
/* ------------------------------------------------------------------ */

function SceneText({ scene, index }: { scene: HeroScene; index: number }) {
  const headingLevel = index === 0 ? "h1" : "h2";
  const alignCenter = scene.align === "center";
  const alignRight = scene.align === "right";
  return (
    <div className="container-editorial relative z-10 flex h-full w-full items-center py-24">
      <div
        className={cn(
          "max-w-2xl",
          alignRight && "ml-auto text-left lg:text-right",
          alignCenter && "mx-auto max-w-3xl text-center",
        )}
      >
        <p
          className={cn(
            "hero-meta eyebrow flex items-center gap-3 text-[10.5px] text-champagne/90 sm:text-[11px]",
            alignCenter && "justify-center",
            alignRight && "lg:justify-end",
          )}
        >
          {!alignRight && !alignCenter && (
            <span aria-hidden="true" className="inline-block h-px w-8 bg-gold" />
          )}
          <span>
            {scene.number} — {scene.chapter}
          </span>
          {(alignCenter || alignRight) && (
            <span aria-hidden="true" className="inline-block h-px w-8 bg-gold" />
          )}
        </p>

        <MaskedHeadline scene={scene} headingLevel={headingLevel} />

        <p
          className={cn(
            "hero-meta mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg",
            (alignRight || alignCenter) && "lg:ml-auto",
            alignCenter && "mx-auto",
          )}
        >
          {scene.body}
        </p>

        {index === 0 && (
          <div className="hero-meta mt-9 flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-champagne/80">
            <ArrowDown aria-hidden="true" className="size-4 text-gold motion-safe:animate-bounce" />
            Scroll to enter the house
          </div>
        )}

        {index === SCENE_COUNT - 1 && (
          <div className="hero-meta mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <ButtonLink
              href="/booking"
              size="lg"
              iconLeft={<CalendarHeart aria-hidden="true" className="size-4" />}
            >
              Book an appointment
            </ButtonLink>
            <ButtonLink
              href="/experience"
              size="lg"
              variant="inverse"
              className="border-ivory/40 bg-ivory/10 text-ivory backdrop-blur-md hover:bg-ivory hover:text-obsidian"
              iconRight={<ArrowRight aria-hidden="true" className="size-4" />}
            >
              Explore our experience
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

export function CinematicHero() {
  const rootRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeRef = useRef(0);
  const inViewRef = useRef(true);

  const mounted = useMounted();
  const reduce = useReducedMotion();
  // Static fallback for SSR, no-JS, reduced motion and low-end devices.
  const cinematic = mounted && !reduce;

  const [active, setActive] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  /* Video source selection + playback control ------------------------- */
  useEffect(() => {
    if (!cinematic || videoFailed) return;
    const video = videoRef.current;
    const source = heroScenes[0].video;
    if (!video || !source) return;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    // Prefer WebM (VP9) where the browser can decode it; MP4 is the Safari/iOS fallback.
    const canWebm = video.canPlayType('video/webm; codecs="vp9"') !== "";
    const src = isMobile
      ? (canWebm ? source.mobileWebm : undefined) ?? source.mobile
      : (canWebm ? source.desktopWebm : undefined) ?? source.desktop;
    if (video.dataset.src !== src) {
      video.dataset.src = src;
      video.src = src;
      video.load();
    }
    if (active === 0 && inViewRef.current) {
      video.play().catch(() => {
        /* autoplay blocked: the poster stays visible */
      });
    } else {
      video.pause();
    }
  }, [cinematic, active, videoFailed]);

  /* Pause the loop when the hero leaves the viewport ------------------ */
  useEffect(() => {
    if (!cinematic) return;
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        const video = videoRef.current;
        if (!video) return;
        if (!entry.isIntersecting) video.pause();
        else if (activeRef.current === 0) {
          video.play().catch(() => {
            /* ignore */
          });
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [cinematic]);

  /* GSAP scroll choreography ------------------------------------------ */
  useEffect(() => {
    if (!cinematic) return;
    const root = rootRef.current;
    if (!root) return;
    const layers = layerRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
    if (layers.length !== SCENE_COUNT) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const sceneWords = (layer: HTMLElement) => layer.querySelectorAll<HTMLElement>(".hero-word");
      const sceneMetas = (layer: HTMLElement) => layer.querySelectorAll<HTMLElement>(".hero-meta");
      const sceneMedia = (layer: HTMLElement) => layer.querySelectorAll<HTMLElement>(".hero-media-img");

      // Initial states for scenes 2–4; scene 1 content enters right away.
      for (let i = 1; i < layers.length; i++) {
        gsap.set(layers[i], { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(sceneWords(layers[i]), { yPercent: 115 });
        gsap.set(sceneMetas(layers[i]), { opacity: 0, y: 26 });
      }
      gsap.set(sceneWords(layers[0]), { yPercent: 115 });
      gsap.set(sceneMetas(layers[0]), { opacity: 0, y: 22 });

      // Entrance for scene 1 (not scrubbed — independent of scroll).
      const entrance = gsap.timeline({ delay: 0.15 });
      entrance
        .to(sceneWords(layers[0]), {
          yPercent: 0,
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
        })
        .to(
          sceneMetas(layers[0]),
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.09, ease: "power2.out" },
          0.3,
        );

      // Scrubbed timeline: four scene units, transitions centred on 0.6/1.6/2.6.
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            let idx = 0;
            for (let k = 1; k < SCENE_COUNT; k++) {
              if (self.progress >= (0.85 + (k - 1)) / SCENE_COUNT) idx = k;
            }
            setActive((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      // Progress line runs across the full hero.
      if (progressRef.current) {
        tl.fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 4 }, 0);
      }

      // Very slow push-in on scene 1 media while it holds.
      tl.fromTo(
        sceneMedia(layers[0]),
        { scale: 1.07 },
        { scale: 1, ease: "power1.out", duration: 1.1 },
        0,
      );

      for (let i = 1; i < layers.length; i++) {
        const t = 0.6 + (i - 1) * 1.0;
        const incoming = layers[i];
        const outgoing = layers[i - 1];

        tl.to(incoming, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5 }, t)
          .fromTo(
            sceneMedia(incoming),
            { scale: 1.12 },
            { scale: 1, duration: 0.75, ease: "power2.out" },
            t,
          )
          .to(
            sceneMedia(outgoing),
            { scale: 1.06, opacity: 0.6, duration: 0.55, ease: "power1.inOut" },
            t,
          )
          .to(
            sceneWords(incoming),
            { yPercent: 0, duration: 0.45, stagger: 0.05, ease: "power3.out" },
            t + 0.12,
          )
          .to(
            sceneMetas(incoming),
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" },
            t + 0.2,
          );
      }
    }, root);

    return () => {
      ctx.revert();
    };
  }, [cinematic]);

  /* ---------------------------------------------------------------- */
  /* Static fallback: SSR, no-JS, reduced motion                       */
  /* ---------------------------------------------------------------- */
  if (!cinematic) {
    return (
      <section
        ref={rootRef}
        data-testid="hero"
        data-header-theme="dark"
        data-mode="static"
        aria-label="The MAISON SALON story"
        className="relative bg-obsidian text-ivory"
      >
        {heroScenes.map((scene, index) => (
          <article
            key={scene.id}
            data-scene={scene.id}
            className="relative flex min-h-[100svh] items-center overflow-hidden"
          >
            <MediaBackdrop scene={scene} priority={index === 0} />
            <SceneGradient scene={scene} />
            <SceneText scene={scene} index={index} />
          </article>
        ))}
      </section>
    );
  }

  /* ---------------------------------------------------------------- */
  /* Cinematic mode: sticky stage + scrubbed choreography              */
  /* ---------------------------------------------------------------- */
  const currentScene = heroScenes[active];

  return (
    <section
      ref={rootRef}
      data-testid="hero"
      data-header-theme="dark"
      data-mode="cinematic"
      data-active-scene={currentScene.id}
      aria-label="The MAISON SALON story"
      className="relative bg-obsidian text-ivory"
      style={{ height: `${SCENE_COUNT * 100}svh` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {heroScenes.map((scene, index) => {
          const isActive = active === index;
          return (
            <div
              key={scene.id}
              ref={(el) => {
                layerRefs.current[index] = el;
              }}
              data-scene={scene.id}
              data-active={isActive ? "true" : "false"}
              aria-hidden={isActive ? undefined : true}
              inert={isActive ? undefined : true}
              className={cn(
                "absolute inset-0 overflow-hidden",
                index === 0 ? "z-[1]" : "z-[2]",
                isActive ? "pointer-events-auto" : "pointer-events-none",
              )}
            >
              <MediaBackdrop
                scene={scene}
                priority={index === 0}
                showVideo={index === 0 && !videoFailed}
                videoRef={videoRef}
                onVideoError={() => setVideoFailed(true)}
              />
              <SceneGradient scene={scene} />
              <SceneText scene={scene} index={index} />
            </div>
          );
        })}

        {/* Chapter progress: sits above every layer */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
          <div className="container-editorial flex items-end justify-between gap-6 pb-6 sm:pb-8">
            <p
              data-testid="hero-chapter"
              aria-live="polite"
              className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-ivory/90"
            >
              <span className="text-champagne">{currentScene.number}</span>
              <span className="mx-2 text-champagne/50">/</span>
              <span className="text-champagne/70">0{SCENE_COUNT}</span>
              <span className="mx-3 hidden text-champagne/40 sm:inline">·</span>
              <span className="hidden sm:inline">{currentScene.chapter}</span>
            </p>
            <div className="flex items-center gap-4">
              <span className="hidden text-[10px] uppercase tracking-[0.24em] text-ivory/70 sm:inline">
                {active === SCENE_COUNT - 1 ? "Reserve" : "Scroll"}
              </span>
              <span className="block h-px w-24 overflow-hidden bg-ivory/25 sm:w-36">
                <span
                  ref={progressRef}
                  aria-hidden="true"
                  className="block h-full w-full origin-left scale-x-0 bg-gold"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
