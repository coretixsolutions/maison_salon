import type { Metadata } from "next";
import { AnalyticsView } from "@/components/dashboard/analytics-view";

export const metadata: Metadata = { title: "Analytics" };

export const instant = false;

export default function AnalyticsPage() {
  return <AnalyticsView />;
}