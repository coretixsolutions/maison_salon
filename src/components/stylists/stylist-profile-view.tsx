"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { StylistPortrait } from "@/components/stylists/stylist-portrait";
import { useCatalog } from "@/lib/store/use-catalog";
import { useDemo } from "@/lib/store/demo-store";
import { formatWorkDays, workDayRange } from "@/lib/data/stylists";
import { minutesToTime } from "@/lib/booking/schedule";
import { useMounted } from "@/hooks/use-safe-motion";
import { formatDuration, formatPrice } from "@/lib/utils";

const SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Public stylist profile, driven by the editable store catalog and rota. */
export function StylistProfileView({ slug }: { slug: string }) {
  const { stylists, services } = useCatalog();
  const { data } = useDemo();
  const mounted = useMounted();
  const stylist = stylists.find((s) => s.slug === slug);
  if (!stylist) {
    if (mounted) notFound();
    return null;
  }

  const offered = services.filter((s) => s.stylistIds.includes(stylist.id));
  const others = stylists.filter((s) => s.id !== stylist.id).slice(0, 3);
  const bookHref = `/booking?stylist=${stylist.slug}`;
  const firstName = stylist.name.split(" ")[0];
  const { salonHours, breaks } = data.availability;

  const breakSummary = stylist.workDays
    .map((day) => {
      const b = breaks.find((item) => item.stylistId === stylist.id && item.day === day);
      return b ? `${SHORT[day]} ${b.start}–${b.end}` : null;
    })
    .filter(Boolean)
    .join(" · ");

  const salonOpenSummary = stylist.workDays
    .map((day) => {
      const h = salonHours[day];
      return h ? `${SHORT[day]} ${minutesToTime(h.open)}–${minutesToTime(h.close)}` : null;
    })
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <section data-header-theme="dark" className="relative isolate overflow-hidden bg-obsidian text-ivory">
        <div className="container-editorial grid gap-10 pb-16 pt-28 sm:pt-32 lg:grid-cols-12 lg:gap-14 lg:pb-24 lg:pt-36">
          <div className="order-2 lg:order-1 lg:col-span-7 lg:py-6">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-champagne/80">
                <li>
                  <Link href="/stylists" className="underline-offset-4 hover:text-ivory hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                    Stylists
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>{stylist.name}</li>
              </ol>
            </nav>
            <p className="eyebrow mt-10 flex items-center gap-3 text-champagne">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
              {stylist.role}
            </p>
            <h1 className="mt-5 font-display text-[clamp(3rem,6.5vw,5.5rem)] font-light leading-[0.94] tracking-[-0.025em] text-ivory">
              {stylist.name}
            </h1>
            <p className="mt-5 max-w-xl font-display text-[clamp(1.3rem,2.1vw,1.7rem)] italic leading-snug text-champagne">
              {stylist.bio}
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-champagne/85">
              {stylist.longBio.split("\n\n")[0]}
            </p>
            <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-ivory/15 pt-6">
              <div>
                <dt className="eyebrow text-[9.5px] text-champagne/75">Experience</dt>
                <dd className="mt-1 font-display text-3xl leading-none text-ivory">{stylist.yearsExperience} years</dd>
              </div>
              <div>
                <dt className="eyebrow text-[9.5px] text-champagne/75">Works</dt>
                <dd className="mt-1.5 text-base text-ivory">{workDayRange(stylist)}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[9.5px] text-champagne/75">Services</dt>
                <dd className="mt-1.5 text-base text-ivory">{offered.length} offered</dd>
              </div>
            </dl>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink href={bookHref} size="lg" variant="inverse" iconRight={<ArrowRight aria-hidden="true" className="size-4" />}>
                Book with {firstName}
              </ButtonLink>
              <Link href="/stylists" className="inline-flex items-center gap-2 text-sm text-champagne underline decoration-gold/70 underline-offset-[6px] hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                All stylists
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <StylistPortrait stylist={stylist} aspect="portrait" priority sizes="(min-width: 1024px) 40vw, 100vw" className="shadow-[var(--shadow-lift)]" />
            <p className="mt-3 text-xs text-champagne/70">Sample art direction · fictional profile</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-heading" className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-gold-ink">Biography</p>
            <h2 id="about-heading" className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink">
              {stylist.bio}
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-[15px] leading-relaxed text-ink-soft">
              {stylist.longBio.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            {stylist.signatureTechniques.length > 0 && (
              <>
                <h3 className="mt-10 flex items-center gap-2 font-display text-2xl font-light text-ink">
                  <Sparkles aria-hidden="true" className="size-4 text-gold-ink" />
                  Signature techniques
                </h3>
                <ul className="mt-5 flex flex-col gap-4">
                  {stylist.signatureTechniques.map((tech, i) => (
                    <li key={tech} className="flex gap-4 border-b border-line pb-4 text-[15px] leading-relaxed text-ink-soft">
                      <span className="font-display text-lg text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                      {tech}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {stylist.experience && (
              <>
                <h3 className="mt-10 font-display text-2xl font-light text-ink">Experience</h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{stylist.experience}</p>
              </>
            )}
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="rounded-sm border border-line bg-surface p-6 sm:p-7">
              <p className="eyebrow flex items-center gap-2 text-[10px] text-gold-ink">
                <CalendarDays aria-hidden="true" className="size-3.5" />
                Availability
              </p>
              <dl className="mt-5 flex flex-col divide-y divide-line text-sm">
                <div className="pb-4">
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Working days</dt>
                  <dd className="mt-1.5 text-ink-soft">{formatWorkDays(stylist)}</dd>
                </div>
                <div className="py-4">
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Salon hours on those days</dt>
                  <dd className="mt-1.5 text-ink-soft">{salonOpenSummary || "—"}</dd>
                </div>
                <div className="py-4">
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Daily break</dt>
                  <dd className="mt-1.5 text-ink-soft">{breakSummary || "None scheduled"}</dd>
                </div>
                <div className="pt-4">
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Specialties</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {stylist.specialties.map((s) => (
                      <span key={s} className="rounded-pill border border-line-strong px-3 py-1.5 text-xs text-espresso">{s}</span>
                    ))}
                  </dd>
                </div>
              </dl>
              <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-gold-ink" />
                Live availability — including dated leave and existing appointments — is shown in the booking calendar.
              </p>
              <div className="mt-6">
                <ButtonLink href={bookHref} fullWidth iconRight={<ArrowRight aria-hidden="true" className="size-4" />}>
                  See available times
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {stylist.work.length > 0 && (
        <section aria-labelledby="work-heading" data-header-theme="dark" className="bg-obsidian py-20 text-ivory sm:py-24">
          <div className="container-editorial">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-champagne">Selected work</p>
                <h2 id="work-heading" className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-none text-ivory">
                  A study in {stylist.specialties[0]?.toLowerCase() ?? "the craft"}.
                </h2>
              </div>
              <Link href="/gallery" className="inline-flex w-fit items-center gap-1.5 text-sm text-champagne underline decoration-gold/70 underline-offset-[6px] hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                Full gallery
                <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
              </Link>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-3">
              {stylist.work.map((item, i) => (
                <li key={item.title + i}>
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-espresso">
                      <Image src={item.image} alt={item.alt} fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-champagne/80">
                      <span className="font-display text-lg italic text-champagne">{item.title}</span>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="services-heading" className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial">
          <p className="eyebrow text-gold-ink">Available services</p>
          <h2 id="services-heading" className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-none text-ink">
            What {firstName} offers.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
            Booking from this list preselects both {firstName} and the service.
          </p>

          {offered.length === 0 ? (
            <p className="mt-8 rounded-sm border border-dashed border-line-strong px-6 py-10 text-center text-sm text-ink-soft">
              {firstName} has no listed services right now. Choose another artist or ask the salon.
            </p>
          ) : (
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {offered.map((service) => (
                <li key={service.id}>
                  <article className="flex h-full gap-5 rounded-sm border border-line bg-surface p-4 sm:p-5">
                    <Link href={`/services/${service.slug}`} tabIndex={-1} aria-hidden="true" className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-sm bg-champagne sm:w-32">
                      <Image src={service.image || "/images/editorial/g-atelier.webp"} alt="" fill sizes="128px" className="object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="eyebrow text-[9.5px] text-gold-ink">{service.category}</p>
                      <h3 className="mt-1.5 font-display text-[1.55rem] font-light leading-[1.05] text-ink">
                        <Link href={`/services/${service.slug}`} className="hover:text-espresso">{service.name}</Link>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{service.description}</p>
                      <p className="mt-3 text-xs text-ink-muted">{formatDuration(service.durationMin)} · from {formatPrice(service.priceFrom)}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <Link href={`/booking?service=${service.slug}&stylist=${stylist.slug}`} className="inline-flex h-10 items-center gap-2 rounded-pill bg-obsidian px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold">
                          Book
                          <ArrowRight aria-hidden="true" className="size-3.5" />
                        </Link>
                        <Link href={`/services/${service.slug}`} className="text-sm text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold">
                          Details
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}

          {offered.length < services.length && offered.length > 0 && (
            <p className="mt-6 text-xs text-ink-muted">
              {firstName} offers {offered.length} of {services.length} listed services. Choose another stylist or “first available” in the booking to see the rest.
            </p>
          )}
        </div>
      </section>

      {others.length > 0 && (
        <section aria-labelledby="others-heading" className="border-t border-line bg-champagne/35 py-16 sm:py-20">
          <div className="container-editorial">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 id="others-heading" className="font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-none text-ink">More artists</h2>
              <Link href="/stylists" className="inline-flex items-center gap-1.5 text-sm text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold">
                View all
                <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {others.map((other) => (
                <li key={other.id}>
                  <Link href={`/stylists/${other.slug}`} className="group block rounded-sm border border-line bg-ivory p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                    <StylistPortrait stylist={other} aspect="square" sizes="(min-width: 640px) 30vw, 100vw" imageClassName="transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:scale-[1.04]" />
                    <p className="eyebrow mt-4 text-[9.5px] text-gold-ink">{other.role}</p>
                    <p className="mt-1 font-display text-2xl font-light leading-none text-ink group-hover:text-espresso">{other.name}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section data-header-theme="dark" className="bg-obsidian py-20 text-ivory sm:py-24">
        <div className="container-editorial flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-champagne">Reserve your visit</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[0.96] tracking-[-0.025em] text-ivory">Sit with {firstName}.</h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-champagne/85">
              {firstName} is preselected in the booking journey. You can still change stylist, date or service before you confirm.
            </p>
          </div>
          <ButtonLink href={bookHref} size="lg" variant="inverse" iconRight={<ArrowRight aria-hidden="true" className="size-4" />}>
            Book with {firstName}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
