import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { StylistsDirectory } from "@/components/stylists/stylists-directory";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Stylists",
  description: "Meet the fictional artists of the atelier: roles, specialties, availability and services.",
};

export default function StylistsPage() {
  return (
    <>
      <PageIntro
        tone="dark"
        eyebrow="The artists"
        title="Hands that listen."
        description="Five fictional artists, each with a distinct discipline. Read their profiles, see what they offer and book with the stylist already chosen for you."
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/services" variant="inverse">
            Explore services
          </ButtonLink>
          <ButtonLink href="/booking" variant="ghost" className="border border-ivory/40 text-ivory hover:bg-ivory/10">
            Book first available
          </ButtonLink>
        </div>
      </PageIntro>

      <section aria-label="Stylist directory" className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="container-editorial">
          <StylistsDirectory />
        </div>
      </section>
    </>
  );
}
