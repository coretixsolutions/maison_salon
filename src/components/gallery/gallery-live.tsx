"use client";

import { useMemo } from "react";
import { GalleryExperience } from "@/components/gallery/gallery-experience";
import { useDemo } from "@/lib/store/demo-store";
import { galleryItems as seedItems } from "@/lib/data/gallery";
import { useMounted } from "@/hooks/use-safe-motion";

/**
 * Public gallery fed by the editable store, so dashboard changes (new items,
 * titles, order, active state) appear on the site. Falls back to the seed
 * items on the server and before hydration.
 */
export function GalleryLive() {
  const { data, hydrated } = useDemo();
  const mounted = useMounted();
  const items = useMemo(() => {
    if (!hydrated) return seedItems;
    return data.gallery.filter((g) => g.active !== false);
  }, [data.gallery, hydrated]);
  if (!mounted) return <GalleryExperience items={seedItems} />;
  return <GalleryExperience items={items} />;
}
