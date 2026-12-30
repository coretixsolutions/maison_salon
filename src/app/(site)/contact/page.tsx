import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { ContactExperience } from "@/components/site/contact-experience";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact details, opening hours, a demo contact form and a demo map for the fictional Maison Salon atelier.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        tone="dark"
        eyebrow="Contact"
        title="Find the atelier."
        description="Placeholder address, telephone and email for a fictional salon. The opening hours below are the same hours the booking calendar uses."
      >
        <ButtonLink href="/booking" variant="inverse">
          Book an appointment
        </ButtonLink>
      </PageIntro>
      <ContactExperience />
    </>
  );
}
