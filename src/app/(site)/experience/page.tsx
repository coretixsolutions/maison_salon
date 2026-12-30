import type { Metadata } from "next";
import Image from "next/image";
import { Armchair, Coffee, HandHeart, ShieldCheck, Sparkles } from "lucide-react";
import { PageIntro } from "@/components/site/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "The salon experience",
  description: "Atmosphere, rituals, hospitality and professional standards at the fictional Maison Salon atelier.",
};

const rituals = [
  {
    title: "The consultation",
    body: "A quiet conversation before anything begins. We look at how your hair falls, ask about your mornings and agree the plan together.",
  },
  {
    title: "The basin",
    body: "A warm rinse at the basin with a scalp massage. For many clients it is the most restful ten minutes of the week.",
  },
  {
    title: "The work",
    body: "Precise, unhurried technique with products chosen for your hair and skin on the day — never applied by habit.",
  },
  {
    title: "The finishing mirror",
    body: "A final check in natural light, seen from the back as well as the front, with a short lesson to repeat the look at home.",
  },
];

const standards = [
  {
    icon: <Sparkles aria-hidden="true" className="size-5" />,
    title: "Clean, considered products",
    body: "Tools are sanitised between every client. Products are selected for the individual, with gentler options always available.",
  },
  {
    icon: <ShieldCheck aria-hidden="true" className="size-5" />,
    title: "Clear advice",
    body: "Every stylist explains what they are using, why, and what it will take to look after it. No pressure to buy.",
  },
  {
    icon: <HandHeart aria-hidden="true" className="size-5" />,
    title: "Care for every hair type",
    body: "From fine hair to tight curls, from barbering to bridal, the house trains across textures and keeps its promises realistic.",
  },
  {
    icon: <Coffee aria-hidden="true" className="size-5" />,
    title: "Hospitality",
    body: "Tea, water and a place to breathe. Appointments are spaced so the room never feels rushed or crowded.",
  },
];

const gallery = [
  { src: "/images/editorial/g-atelier.webp", alt: "Sample editorial image: atelier tools laid out on stone", span: "lg:col-span-7", aspect: "aspect-[16/10]" },
  { src: "/images/editorial/g-mirror.webp", alt: "Sample editorial image: mirror and warm light in the salon", span: "lg:col-span-5", aspect: "aspect-[4/5]" },
  { src: "/images/editorial/g-champagne-ribbons.webp", alt: "Sample editorial image: soft champagne-toned hair styling", span: "lg:col-span-5", aspect: "aspect-[4/5]" },
  { src: "/images/editorial/g-finishing-touch.webp", alt: "Sample editorial image: finishing details and warm tones", span: "lg:col-span-7", aspect: "aspect-[16/10]" },
];

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        tone="dark"
        eyebrow="The experience"
        title="An hour that belongs to you."
        description="What a visit feels like, from the welcome at the door to the last look in the mirror. Fictional sample copy for a portfolio demonstration."
      />

      <section aria-labelledby="atmosphere-heading" className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-champagne shadow-[var(--shadow-soft)]">
                <Image
                  src="/images/editorial/g-mirror.webp"
                  alt="Sample editorial image: the calm interior of the atelier with warm reflected light"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-ink-muted">Sample art direction · interior atmosphere</figcaption>
            </figure>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <p className="eyebrow text-gold-ink">Interior atmosphere</p>
            <h2
              id="atmosphere-heading"
              className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.8rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink"
            >
              Warm stone, soft light, low voices.
            </h2>
            <div className="mt-6 flex max-w-2xl flex-col gap-4 text-[15px] leading-relaxed text-ink-soft">
              <p>
                The room is small on purpose. Ivory plaster, champagne linen, antique brass and dark
                stone set a calm backdrop for the work. Mirrors are lit from the side, so colour is
                judged in honest light.
              </p>
              <p>
                Music stays low. Phones stay on silent. Chairs are spaced so conversations stay
                private. It should feel less like a busy salon floor and more like a quiet studio.
              </p>
            </div>
            <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
              {[
                { icon: <Armchair aria-hidden="true" className="size-5" />, title: "Comfort", body: "Wide chairs, warm towels, room to settle." },
                { icon: <Coffee aria-hidden="true" className="size-5" />, title: "Hospitality", body: "Tea or water, offered before you ask." },
                { icon: <Sparkles aria-hidden="true" className="size-5" />, title: "Details", body: "The small things, checked twice." },
              ].map((item) => (
                <div key={item.title}>
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-champagne text-gold-ink">
                    {item.icon}
                  </span>
                  <h3 className="mt-3 font-display text-xl text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="rituals-heading" className="border-t border-line bg-champagne/35 py-20 sm:py-24">
        <div className="container-editorial">
          <p className="eyebrow text-gold-ink">Service rituals</p>
          <h2 id="rituals-heading" className="mt-3 max-w-2xl font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-light leading-none text-ink">
            Four moments, every visit.
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {rituals.map((r, i) => (
              <li key={r.title} className="border-t border-line-strong pt-5">
                <span className="font-display text-3xl leading-none text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-2xl font-light leading-tight text-ink">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="standards-heading" className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold-ink">Professional standards</p>
            <h2 id="standards-heading" className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-light leading-[1.02] text-ink">
              Calm is built on discipline.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
              The relaxed feeling in the room depends on careful routines behind it. These are sample
              standards for the fictional atelier — no real certification is claimed.
            </p>
            <div className="mt-8">
              <ButtonLink href="/booking">Book an appointment</ButtonLink>
            </div>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {standards.map((s) => (
              <li key={s.title} className="rounded-sm border border-line bg-surface p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-champagne text-gold-ink">
                  {s.icon}
                </span>
                <h3 className="mt-3 font-display text-xl text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mood-heading" data-header-theme="dark" className="bg-obsidian py-20 text-ivory sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-champagne">In the room</p>
              <h2 id="mood-heading" className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-light leading-none text-ivory">
                The house, in four frames.
              </h2>
            </div>
            <ButtonLink href="/gallery" variant="inverse" size="sm">
              Full gallery
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {gallery.map((g) => (
              <figure key={g.src + g.alt} className={`relative overflow-hidden rounded-sm bg-espresso ${g.span} ${g.aspect}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              </figure>
            ))}
          </div>
          <p className="mt-5 text-xs text-champagne/70">Sample editorial imagery · fictional atelier</p>
        </div>
      </section>
    </>
  );
}
