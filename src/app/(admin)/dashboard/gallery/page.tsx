import type { Metadata } from "next";
import { GalleryView } from "@/components/dashboard/gallery-view";

export const metadata: Metadata = { title: "Gallery" };

export const instant = false;

export default function GalleryPage() {
  return <GalleryView />;
}