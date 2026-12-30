import { siteConfig } from "@/lib/site-config";
import type { SalonInfo } from "@/lib/types";

/**
 * Salon information and contact content model (Phase 6 preparation).
 * Values come from the single brand placeholder in siteConfig.
 * The address, phone and email are fictional and clearly labelled as such.
 */
export const salonInfo: SalonInfo = {
  name: siteConfig.name,
  descriptor: siteConfig.descriptor,
  tagline: siteConfig.tagline,
  address: { ...siteConfig.location },
  contact: {
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
  },
  hours: siteConfig.contact.hours.map((h) => ({ ...h })),
  social: siteConfig.social.map((s) => ({ ...s })),
  placeholders: true,
};

/** Labelled copy for placeholder contact details. */
export const placeholderNotice = {
  address: "Fictional address for this portfolio demonstration",
  contact: "Demo contact details — not monitored",
};
