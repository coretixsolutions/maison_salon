import type { Metadata } from "next";
import Link from "next/link";
import { Database, HardDrive, Lock, RefreshCw, ServerOff, Trash2 } from "lucide-react";
import { PageIntro } from "@/components/site/page-intro";
import { DemoResetButton } from "@/components/site/demo-reset-button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How the Maison Salon portfolio demonstration handles data: local browser storage only.",
};

const sections = [
  {
    icon: <HardDrive aria-hidden="true" className="size-5" />,
    title: "What is stored, and where",
    body: "Bookings, customer names, email addresses, telephone numbers and notes you enter are saved in this browser’s local storage under one key (maison-salon-demo-v1). The same store keeps your demo settings, reviews and gallery edits. Nothing leaves your device.",
  },
  {
    icon: <ServerOff aria-hidden="true" className="size-5" />,
    title: "What is not done",
    body: "There is no server, no database and no analytics. No booking is sent to a salon, no confirmation email or SMS is sent, and no payment is taken. The address, phone number and email shown on the site are fictional placeholders.",
  },
  {
    icon: <Database aria-hidden="true" className="size-5" />,
    title: "Sample data",
    body: `All names, reviews, appointments and prices belong to ${siteConfig.name}, a fictional portfolio salon. No real person’s details are used. The dashboard login is a simulated role switch, not real authentication.`,
  },
  {
    icon: <Lock aria-hidden="true" className="size-5" />,
    title: "Not a secure multi-user service",
    body: "Local storage is visible to anyone who uses this browser and is not shared between devices. Do not enter real personal, medical or payment information. For a production salon, a hosted database with access control and encryption would be required.",
  },
  {
    icon: <RefreshCw aria-hidden="true" className="size-5" />,
    title: "Removing your data",
    body: "Use the reset button below to restore the original sample data and remove everything you entered. Clearing this site’s data in your browser settings removes the same records.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        tone="dark"
        eyebrow="Privacy · demonstration"
        title="Your data stays in this browser."
        description="How this portfolio demonstration handles the details you enter, in plain language."
      />

      <section aria-labelledby="privacy-sections" className="bg-ivory py-16 sm:py-20">
        <div className="container-editorial max-w-4xl">
          <h2 id="privacy-sections" className="sr-only">
            Demo privacy notice
          </h2>
          <ul className="flex flex-col gap-8">
            {sections.map((s) => (
              <li key={s.title} className="flex gap-5 border-b border-line pb-8">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-champagne text-gold-ink">
                  {s.icon}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-light leading-tight text-ink">{s.title}</h3>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-sm border border-gold/40 bg-champagne/40 p-6 sm:flex-row sm:items-center">
            <div className="flex gap-4">
              <Trash2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-ink" />
              <div>
                <h3 className="font-display text-2xl font-light text-ink">Erase everything you entered</h3>
                <p className="mt-1 max-w-lg text-sm leading-relaxed text-ink-soft">
                  Restores the original fictional bookings, services, stylists and settings in this browser.
                </p>
              </div>
            </div>
            <DemoResetButton />
          </div>

          <p className="mt-8 text-xs leading-relaxed text-ink-muted">
            This notice describes a portfolio demonstration and is not legal advice. See also{" "}
            <Link href="/contact" className="underline decoration-gold/70 underline-offset-4 hover:decoration-gold">
              Contact
            </Link>{" "}
            for the placeholder contact details.
          </p>
        </div>
      </section>
    </>
  );
}
