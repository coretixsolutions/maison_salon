"use client";

import { useMemo } from "react";
import { useDemo } from "@/lib/store/demo-store";
import { addOns } from "@/lib/data/add-ons";

/**
 * Public views read the editable catalog from the demo store, so dashboard
 * changes (prices, names, active status) reach the website and the booking
 * engine. Before hydration the seed catalog is shown, so SSR markup is stable.
 */
export function useCatalog() {
  const { data, hydrated } = useDemo();
  return useMemo(
    () => ({
      services: data.services.filter((s) => s.active !== false),
      allServices: data.services,
      stylists: data.stylists.filter((s) => s.active !== false),
      allStylists: data.stylists,
      addOns,
      hydrated,
    }),
    [data.services, data.stylists, hydrated],
  );
}
