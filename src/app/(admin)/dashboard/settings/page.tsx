import type { Metadata } from "next";
import { SettingsView } from "@/components/dashboard/settings-view";

export const metadata: Metadata = { title: "Settings" };

export const instant = false;

export default function SettingsPage() {
  return <SettingsView />;
}