import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { ServicesDirectory } from "@/components/services/services-directory";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description:
    "The complete sample service menu: cut, colour, treatments, grooming, skin, nails and special occasion styling.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        tone="dark"
        eyebrow="The menu"
        title="Cut, colour and ritual."
        description="Fourteen sample services across seven disciplines. Every price and duration is a fictional demo value — use them to explore the booking journey, not as commercial pricing."
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/booking">Book an appointment</ButtonLink>
          <ButtonLink href="/stylists" variant="inverse">
            Meet the stylists
          </ButtonLink>
        </div>
      </PageIntro>

      <section aria-label="Service directory" className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="container-editorial">
          <ServicesDirectory />
        </div>
      </section>

      <section className="border-t border-line bg-champagne/40 py-16">
        <div className="container-editorial flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow text-gold-ink">A note on pricing</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
              All prices are “from” sample values for {siteConfig.name}, a fictional portfolio salon.
              Final pricing depends on hair length, density and product use in a real salon. No payment
              is taken in this demonstration.
            </p>
          </div>
          <ButtonLink href="/booking" variant="secondary">
            Start a booking
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
