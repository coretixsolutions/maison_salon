"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, Plus, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { StylistPortrait } from "@/components/stylists/stylist-portrait";
import { useCatalog } from "@/lib/store/use-catalog";
import { workDayRange } from "@/lib/data/stylists";
import { useMounted } from "@/hooks/use-safe-motion";
import { formatDuration, formatPrice } from "@/lib/utils";

/**
 * Public service detail page. Reads the editable store catalog after mount so
 * dashboard edits (name, price, duration, description, stylists, archive)
 * appear immediately. The server-rendered seed view stays stable until then.
 */
export function ServiceDetailView({ slug }: { slug: string }) {
  const { services, stylists, addOns } = useCatalog();
  const mounted = useMounted();

  const service = mounted ? services.find((s) => s.slug === slug) : services.find((s) => s.slug === slug);
  if (!service) {
    // Archived or removed service in the live catalog.
    if (mounted) notFound();
    return null;
  }

  const compatible = addOns.filter(
    (a) => a.appliesTo === "all" || (a.appliesTo as string[]).includes(service.id),
  );
  const eligibleIds = stylists.filter((st) => st.workDays.length > 0 && service.stylistIds.includes(st.id));
  const recommended = eligibleIds.length > 0 ? eligibleIds : stylists.filter((st) => service.stylistIds.includes(st.id));
  const related = services.filter((s) => s.id !== service.id && s.category === service.category).slice(0, 3);
  const bookHref = `/booking?service=${service.slug}`;

  return (
    <>
      <section data-header-theme="dark" className="relative isolate overflow-hidden bg-obsidian text-ivory">
        <div className="absolute inset-0">
          <Image src={service.image || "/images/editorial/g-atelier.webp"} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
        </div>
        <div className="container-editorial relative pb-20 pt-32 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-44">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-champagne/80">
              <li>
                <Link href="/services" className="underline-offset-4 hover:text-ivory hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>{service.category}</li>
            </ol>
          </nav>
          <p className="eyebrow mt-10 flex items-center gap-3 text-champagne">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
            {service.category}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[0.94] tracking-[-0.025em] text-ivory">
            {service.name}
          </h1>
          <p className="mt-5 max-w-xl font-display text-[clamp(1.3rem,2.2vw,1.75rem)] italic leading-snug text-champagne">
            {service.tagline}
          </p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4">
            <div>
              <dt className="eyebrow text-[9.5px] text-champagne/75">Sample price from</dt>
              <dd className="mt-1 font-display text-4xl leading-none text-ivory">{formatPrice(service.priceFrom)}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[9.5px] text-champagne/75">Estimated duration</dt>
              <dd className="mt-1.5 flex items-center gap-2 text-lg text-ivory">
                <Clock aria-hidden="true" className="size-4 text-gold" />
                {formatDuration(service.durationMin)}
              </dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href={bookHref} size="lg" variant="inverse" iconRight={<ArrowRight aria-hidden="true" className="size-4" />}>
              Book this service
            </ButtonLink>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm text-champagne underline decoration-gold/70 underline-offset-[6px] hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
              <ArrowLeft aria-hidden="true" className="size-4" />
              All services
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-heading" className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-gold-ink">The experience</p>
            <h2 id="experience-heading" className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1] tracking-[-0.02em] text-ink">
              {service.description}
            </h2>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{service.longDescription}</p>
            {service.highlights.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {service.highlights.map((h) => (
                  <li key={h} className="rounded-pill border border-line-strong px-4 py-2 text-xs tracking-wide text-espresso">
                    {h}
                  </li>
                ))}
              </ul>
            )}
            {service.benefits.length > 0 && (
              <div className="mt-10 border-t border-line pt-8">
                <h3 className="flex items-center gap-2 font-display text-2xl font-light text-ink">
                  <Sparkles aria-hidden="true" className="size-4 text-gold-ink" />
                  Benefits
                </h3>
                <ul className="mt-5 flex flex-col gap-4">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                      <span aria-hidden="true" className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-champagne text-gold-ink">
                        <Check className="size-3" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <figure>               
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-champagne shadow-[var(--shadow-soft)]">
                <Image src={service.image || "/images/editorial/g-atelier.webp"} alt={`${service.name} — sample editorial imagery`} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-xs text-ink-muted">Sample art direction · fictional service imagery</figcaption>
            </figure>

            {compatible.length > 0 && (
              <div className="mt-8 rounded-sm border border-line bg-surface p-6">
                <p className="eyebrow text-[10px] text-gold-ink">Optional add-ons</p>
                <h3 className="mt-2 font-display text-2xl font-light text-ink">Make the hour yours.</h3>
                <ul className="mt-5 flex flex-col divide-y divide-line">
                  {compatible.map((addOn) => (
                    <li key={addOn.id} className="flex items-start justify-between gap-4 py-3.5">
                      <div>
                        <p className="flex items-center gap-1.5 text-sm font-medium text-ink">
                          <Plus aria-hidden="true" className="size-3.5 text-gold-ink" />
                          {addOn.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{addOn.description}</p>
                      </div>
                      <p className="shrink-0 text-right text-sm text-espresso">
                        +{formatPrice(addOn.price)}
                        <span className="block text-[11px] text-ink-muted">+{formatDuration(addOn.durationMin)}</span>
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-ink-muted">Add-ons can be chosen in step 1 of the booking.</p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {recommended.length > 0 && (
        <section aria-labelledby="stylists-heading" className="border-t border-line bg-champagne/35 py-20 sm:py-24">
          <div className="container-editorial">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-gold-ink">Recommended artists</p>
                <h2 id="stylists-heading" className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-none text-ink">
                  Hands for this service.
                </h2>
              </div>
              <Link href="/stylists" className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                All stylists
                <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
              </Link>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recommended.map((stylist) => (
                <li key={stylist.id}>
                  <article className="flex h-full flex-col rounded-sm border border-line bg-ivory p-5">
                    <Link href={`/stylists/${stylist.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                      <StylistPortrait stylist={stylist} aspect="square" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw" imageClassName="transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:scale-[1.04]" />
                    </Link>
                    <p className="eyebrow mt-5 text-[9.5px] text-gold-ink">{stylist.role}</p>
                    <h3 className="mt-1.5 font-display text-[1.9rem] font-light leading-none text-ink">
                      <Link href={`/stylists/${stylist.slug}`} className="hover:text-espresso">{stylist.name}</Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stylist.bio}</p>
                    <p className="mt-3 text-xs text-ink-muted">Works {workDayRange(stylist)}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
                      <Link href={`/booking?service=${service.slug}&stylist=${stylist.slug}`} className="inline-flex h-10 items-center gap-2 rounded-pill bg-obsidian px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold">
                        Book with {stylist.name.split(" ")[0]}
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Link>
                      <Link href={`/stylists/${stylist.slug}`} className="text-sm text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold">
                        Profile
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-ivory py-20 sm:py-24">
          <div className="container-editorial">
            <p className="eyebrow text-gold-ink">You may also like</p>
            <h2 id="related-heading" className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-none text-ink">
              Related services.
            </h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <article className="group flex h-full flex-col">
                    <Link href={`/services/${item.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-champagne">
                      <Image src={item.image || "/images/editorial/g-atelier.webp"} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:scale-[1.04]" />
                    </Link>
                    <p className="eyebrow mt-5 text-[9.5px] text-gold-ink">{item.category}</p>
                    <h3 className="mt-2 font-display text-[1.9rem] font-light leading-none text-ink">
                      <Link href={`/services/${item.slug}`} className="hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">{item.name}</Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                    <p className="mt-3 text-sm text-espresso">From {formatPrice(item.priceFrom)} · {formatDuration(item.durationMin)}</p>
                    <Link href={`/services/${item.slug}`} className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                      View details
                      <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section data-header-theme="dark" className="relative overflow-hidden bg-obsidian py-24 text-ivory sm:py-28">
        <div className="container-editorial flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-champagne">Reserve your visit</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[0.96] tracking-[-0.025em] text-ivory">
              {service.name}, unhurried.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-champagne/85">
              From {formatPrice(service.priceFrom)} · {formatDuration(service.durationMin)} · sample price for this demonstration. Choose a stylist and a time that suits you.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={bookHref} size="lg" variant="inverse" iconRight={<ArrowRight aria-hidden="true" className="size-4" />}>
              Book this service
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="ghost" className="border border-ivory/40 text-ivory hover:bg-ivory/10">
              Ask a question
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
