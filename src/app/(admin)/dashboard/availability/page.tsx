import type { Metadata } from "next";
import { AvailabilityView } from "@/components/dashboard/availability-view";

export const metadata: Metadata = { title: "Availability" };

export const instant = false;

export default function AvailabilityPage() {
  return <AvailabilityView />;
}