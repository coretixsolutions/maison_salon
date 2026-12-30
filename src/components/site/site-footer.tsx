import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const explore = [
  { label: "Services", href: "/services" },
  { label: "Stylists", href: "/stylists" },
  { label: "Gallery", href: "/gallery" },
  { label: "Book an appointment", href: "/booking" },
  { label: "Manage a booking", href: "/my-appointments" },
];

const maison = [
  { label: "About & philosophy", href: "/about" },
  { label: "The salon experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export function SiteFooter() {
  return (
    <footer data-header-theme="dark" className="relative overflow-hidden bg-obsidian text-ivory">
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-editorial pb-10 pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-[2rem] leading-none">{siteConfig.name}</p>
            <p className="eyebrow mt-3 text-[9.5px] text-gold">{siteConfig.descriptor}</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-champagne/80">
              {siteConfig.tagline} A fictional salon created as a CORETiX Solutions portfolio
              demonstration.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="eyebrow text-[10px] text-gold">Explore</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-champagne/90 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="The maison">
            <h2 className="eyebrow text-[10px] text-gold">The Maison</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {maison.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-champagne/90 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-[10px] text-gold">Visit</h2>
            <address className="mt-5 flex flex-col gap-1 text-sm not-italic leading-relaxed text-champagne/90">
              <span>{siteConfig.location.line1}</span>
              <span>{siteConfig.location.line2}</span>
              <span>{siteConfig.location.city}</span>
            </address>
            <ul className="mt-5 flex flex-col gap-1.5 text-sm text-champagne/90">
              {siteConfig.contact.hours.map((h) => (
                <li key={h.days} className="flex items-baseline justify-between gap-4">
                  <span>{h.days}</span>
                  <span className="text-champagne/70">{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-1.5 text-sm">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="w-fit text-champagne/90 underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="w-fit text-champagne/90 underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-6 text-xs text-champagne/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name} · {siteConfig.company} portfolio
            demonstration
          </p>
          <p className="max-w-xl sm:text-right">{siteConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
