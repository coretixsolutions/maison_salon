import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { BookingWizard } from "@/components/booking/booking-wizard";
import { SectionLoading } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Booking",
  description:
    "Book a sample appointment in five steps: service, stylist, date and time, your details and review.",
};

export default function BookingPage() {
  return (
    <>
      <section data-header-theme="dark" className="bg-obsidian text-ivory">
        <div className="container-editorial pb-12 pt-28 sm:pb-14 sm:pt-32">
          <p className="eyebrow flex items-center gap-3 text-champagne">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
            Reservations · demo
          </p>
          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="max-w-2xl font-display text-[clamp(2.6rem,5.2vw,4.5rem)] font-light leading-[0.95] tracking-[-0.025em] text-ivory">
              Book your visit.
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-champagne/85">
              Five short steps. Availability uses the real salon hours, stylist rota, breaks, leave
              and existing appointments. Nothing is sent to a real salon.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Booking" className="relative bg-ivory">
        <Suspense fallback={<SectionLoading label="Preparing the booking journey" />}>
          <BookingWizard />
        </Suspense>
      </section>

      <section className="border-t border-line bg-champagne/35 py-10">
        <div className="container-editorial flex flex-col items-start justify-between gap-4 text-sm text-ink-soft sm:flex-row sm:items-center">
          <p>
            Need to change a booking later? Use{" "}
            <Link href="/my-appointments" className="underline decoration-gold/70 underline-offset-4 hover:decoration-gold">
              My appointments
            </Link>
            .
          </p>
          <p className="text-xs text-ink-muted">All bookings are fictional demo records stored in this browser.</p>
        </div>
      </section>
    </>
  );
}
