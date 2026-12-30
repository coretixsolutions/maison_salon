import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/site/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About & philosophy",
  description: "The philosophy, story and artistry behind the fictional Maison Salon atelier.",
};

const principles = [
  {
    number: "01",
    title: "Time is the first luxury",
    body: "Every service begins with an unhurried consultation. We would rather cut less and get it right than rush a shape that never settles.",
  },
  {
    number: "02",
    title: "The craft stays quiet",
    body: "No theatrical gestures, no noise. Technique should be invisible in the result: a cut that moves, colour that reads as light, a finish that lasts.",
  },
  {
    number: "03",
    title: "One house, every discipline",
    body: "Cut, colour, grooming, skin and nails sit under one roof, so a visit can move gently from one artist to the next without leaving the room.",
  },
];

const experience = [
  {
    title: "Welcome",
    body: "You are met at the door, offered tea or water, and shown to a chair. Your coat disappears, the phone goes quiet.",
  },
  {
    title: "Consultation",
    body: "Your stylist listens first: what you like, what you avoid, how many minutes you have on a weekday morning.",
  },
  {
    title: "The work",
    body: "The service is carried out at a calm pace, with every product explained and every choice checked with you.",
  },
  {
    title: "The finish",
    body: "A final look in natural light, a short note on how to repeat the finish at home, and a clear view of the next visit.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        tone="dark"
        eyebrow="The Maison"
        title="A house built on slowness."
        description={`${siteConfig.name} is a fictional atelier created for this portfolio demonstration. Its philosophy is simple: consider the person first, then the hair.`}
      />

      <section aria-labelledby="philosophy-heading" className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-gold-ink">Philosophy</p>
            <h2
              id="philosophy-heading"
              className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.8rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink"
            >
              Beauty that looks like you, not like a trend.
            </h2>
            <div className="mt-6 flex max-w-2xl flex-col gap-4 text-[15px] leading-relaxed text-ink-soft">
              <p>
                Most appointments begin with a photograph. We begin with a question: how do you want
                to feel when you walk out? The answer shapes everything — the length, the colour,
                the amount of time you are willing to spend on it on a Tuesday morning.
              </p>
              <p>
                Our artists are trained to see hair as an architecture: how it grows, how it falls,
                how it catches the light. The work is precise, but the result should look effortless
                and grow out gracefully.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-6">
              {principles.map((p) => (
                <div key={p.number} className="flex gap-5 border-t border-line pt-5">
                  <span className="font-display text-2xl leading-none text-gold-ink">{p.number}</span>
                  <div>
                    <h3 className="font-display text-2xl font-light leading-tight text-ink">{p.title}</h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <figure>               
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-champagne shadow-[var(--shadow-soft)]">
                <Image
                  src="/images/editorial/g-mirror.webp"
                  alt="Sample editorial image: a quiet salon mirror in warm light"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-ink-muted">
                Sample art direction · fictional atelier
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Brand story */}
      <section aria-labelledby="story-heading" data-header-theme="dark" className="bg-obsidian py-20 text-ivory sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-espresso">
              <Image
                src="/images/editorial/g-atelier.webp"
                alt="Sample editorial image: the atelier preparation table"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <p className="eyebrow text-champagne">The story</p>
            <h2
              id="story-heading"
              className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.8rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
            >
              One room, a small team, a long view.
            </h2>
            <div className="mt-6 flex max-w-2xl flex-col gap-4 text-[15px] leading-relaxed text-champagne/85">
              <p>
                The atelier began as a single chair shared by two artists who wanted to work without
                a clock on the wall. Word travelled slowly, as it does in a small neighbourhood, and
                the single chair became a small house of five.
              </p>
              <p>
                The brand name is a working placeholder. The identity — the palette, the tone, the
                way the house speaks — is designed to be configured for a real salon without
                redesigning anything.
              </p>
              <p className="text-xs text-champagne/70">
                Fictional brand story for a portfolio demonstration. No real address, awards or
                accreditations are claimed.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ivory/15 pt-6 sm:grid-cols-3">
              {[
                ["5", "Artists"],
                ["7", "Disciplines"],
                ["14", "Sample services"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="eyebrow text-[9.5px] text-champagne/75">{label}</dt>
                  <dd className="mt-1 font-display text-4xl leading-none text-ivory">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Client experience */}
      <section aria-labelledby="client-experience-heading" className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-gold-ink">Client experience</p>
              <h2 id="client-experience-heading" className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-light leading-none text-ink">
                What a visit feels like.
              </h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              The full experience
              <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
            </Link>
          </div>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {experience.map((step, i) => (
              <li key={step.title} className="border-t border-line pt-5">
                <span className="font-display text-2xl text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-2xl font-light leading-tight text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/stylists">Meet the artists</ButtonLink>
            <ButtonLink href="/booking" variant="secondary">
              Book an appointment
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
