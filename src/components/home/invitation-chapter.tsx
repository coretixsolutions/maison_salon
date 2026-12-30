import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { invitationChapter } from "@/lib/content/home";
import { placeholderNotice, salonInfo } from "@/lib/data/salon";

/**
 * Chapter 05 — The invitation.
 * Deep obsidian closing chapter with a serif headline, fine antique-gold
 * accents, one primary booking action and clearly labelled placeholder
 * contact and location details.
 */
export function InvitationChapter() {
  return (
    <section
      id="invitation"
      data-testid="chapter-invitation"
      data-header-theme="dark"
      aria-labelledby="invitation-heading"
      className="grain relative isolate overflow-clip bg-obsidian text-ivory"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={invitationChapter.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[radial-gradient(70rem_40rem_at_50%_20%,rgb(73_58_48/0.75),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/45 to-obsidian" />
      </div>

      <div className="container-editorial pb-20 pt-24 sm:pt-28 lg:pb-24 lg:pt-36">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow inline-flex items-center gap-3 text-champagne/85">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-gold" />
            {invitationChapter.eyebrow}
            <span aria-hidden="true" className="inline-block h-px w-8 bg-gold" />
          </p>
          <h2
            id="invitation-heading"
            className="mt-7 font-display font-light leading-[0.94] tracking-[-0.03em] text-ivory"
          >
            {invitationChapter.heading.map((line, i) => (
              <span key={line.text} className="block text-[clamp(2.8rem,7.6vw,6.6rem)]">
                {line.text.split(" ").map((word, j) => (
                  <span
                    key={`${word}-${j}`}
                    className={i === 1 && j === 1 ? "italic text-champagne" : undefined}
                  >
                    {word}
                    {j < line.text.split(" ").length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-champagne/85 sm:text-lg">
            {invitationChapter.body}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={invitationChapter.primary.href}
              className="inline-flex h-14 min-h-14 items-center justify-center gap-2 rounded-pill border border-ivory bg-ivory px-8 text-xs font-semibold uppercase tracking-[0.08em] text-obsidian transition-colors duration-200 hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold"
            >
              {invitationChapter.primary.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href={invitationChapter.secondary.href}
              className="inline-flex h-14 min-h-14 items-center justify-center gap-2 rounded-pill border border-champagne/40 px-8 text-xs font-semibold uppercase tracking-[0.08em] text-ivory transition-colors duration-200 hover:border-champagne hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold"
            >
              {invitationChapter.secondary.label}
              <ArrowUpRight aria-hidden="true" className="size-4 text-gold" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 lg:mt-24">
          <div className="rule-gold" />
          <div className="grid gap-10 pt-10 sm:grid-cols-3 sm:gap-8">
            <div>
              <h3 className="eyebrow flex items-center gap-2 text-[10px] text-gold">
                <MapPin aria-hidden="true" className="size-3.5" />
                Find the atelier
              </h3>
              <address className="mt-4 flex flex-col gap-1 text-[15px] not-italic leading-relaxed text-champagne/90">
                <span>{salonInfo.address.line1}</span>
                <span>{salonInfo.address.line2}</span>
                <span>
                  {salonInfo.address.city}, {salonInfo.address.country}
                </span>
              </address>
              <p className="mt-2.5 text-xs text-champagne/60">{placeholderNotice.address}.</p>
            </div>

            <div>
              <h3 className="eyebrow flex items-center gap-2 text-[10px] text-gold">
                <Phone aria-hidden="true" className="size-3.5" />
                Speak with us
              </h3>
              <div className="mt-4 flex flex-col gap-1.5 text-[15px] text-champagne/90">
                <a
                  href={`tel:${salonInfo.contact.phone.replace(/\s/g, "")}`}
                  className="w-fit underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {salonInfo.contact.phone}
                </a>
                <a
                  href={`mailto:${salonInfo.contact.email}`}
                  className="w-fit underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {salonInfo.contact.email}
                </a>
              </div>
              <p className="mt-2.5 text-xs text-champagne/60">{placeholderNotice.contact}.</p>
            </div>

            <div>
              <h3 className="eyebrow text-[10px] text-gold">Opening hours</h3>
              <ul className="mt-4 flex flex-col gap-1.5 text-[15px] text-champagne/90">
                {salonInfo.hours.map((h) => (
                  <li key={h.days} className="flex items-baseline justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="text-champagne/65">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
