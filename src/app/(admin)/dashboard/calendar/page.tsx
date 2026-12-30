import type { Metadata } from "next";
import { CalendarView } from "@/components/dashboard/calendar-view";

export const metadata: Metadata = { title: "Calendar" };

export const instant = false;

export default function CalendarPage() {
  return <CalendarView />;
}