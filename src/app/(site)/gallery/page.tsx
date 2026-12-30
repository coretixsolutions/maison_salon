import type { Metadata } from "next";
import { GalleryLive } from "@/components/gallery/gallery-live";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A spatial 3D exhibition and a cinematic editorial gallery of hair, colour, grooming, skin and salon interiors. Fictional sample imagery.",
};

export default function GalleryPage() {
  return <GalleryLive />;
}
