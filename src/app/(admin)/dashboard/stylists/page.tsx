import type { Metadata } from "next";
import { StylistsView } from "@/components/dashboard/stylists-view";

export const metadata: Metadata = { title: "Stylists" };

export const instant = false;

export default function StylistsPage() {
  return <StylistsView />;
}