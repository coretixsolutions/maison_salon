import type { Metadata } from "next";
import { AppointmentsView } from "@/components/dashboard/appointments-view";

export const metadata: Metadata = { title: "Appointments" };

export const instant = false;

export default function AppointmentsPage() {
  return <AppointmentsView />;
}