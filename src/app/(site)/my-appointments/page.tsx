import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { MyAppointments } from "@/components/booking/my-appointments";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "My appointments",
  description: "View, reschedule or cancel your local demo appointments.",
};

export default function MyAppointmentsPage() {
  return (
    <>
      <PageIntro
        tone="dark"
        eyebrow="Reservations · demo"
        title="My appointments."
        description="View, reschedule or cancel bookings made in this browser. Sample records only — this is not a customer account."
      >
        <ButtonLink href="/booking" variant="inverse">
          Book a new visit
        </ButtonLink>
      </PageIntro>
      <MyAppointments />
    </>
  );
}
