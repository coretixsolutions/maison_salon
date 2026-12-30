import { z } from "zod";
import type { AvailabilityConfig, DemoData, DemoSettings, Service, Stylist } from "@/lib/types";
import { createSeedBookings, createSeedCustomers } from "@/lib/data/seed-bookings";
import { galleryItems } from "@/lib/data/gallery";
import { reviews as seedReviews } from "@/lib/data/reviews";
import { services as seedServices } from "@/lib/data/services";
import { stylists as seedStylists } from "@/lib/data/stylists";
import {
  DEFAULT_BUFFER,
  DEFAULT_LEAD_DAYS,
  DEFAULT_SLOT_STEP,
  salonHours,
  stylistBreaks,
} from "@/lib/booking/schedule";
import { siteConfig } from "@/lib/site-config";

export const DEMO_STORAGE_KEY = "maison-salon-demo-v1";
export const DEMO_ROLE_KEY = "maison-salon-role-v1";
export const DEMO_EMAIL_KEY = "maison-salon-my-email-v1";
export const DEMO_VERSION = 1;

export const defaultSettings: DemoSettings = {
  brandPlaceholder: "Maison Salon",
  salonName: siteConfig.name,
  tagline: siteConfig.tagline,
  phone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  addressLine1: siteConfig.location.line1,
  addressLine2: siteConfig.location.line2,
  city: siteConfig.location.city,
  country: siteConfig.location.country,
  currency: "EUR",
  bookingLeadDays: DEFAULT_LEAD_DAYS,
  slotStepMinutes: DEFAULT_SLOT_STEP,
  bufferMinutes: DEFAULT_BUFFER,
  allowFirstAvailable: true,
  demoNotice: true,
};

export function createSeedAvailability(): AvailabilityConfig {
  return {
    salonHours: { ...salonHours },
    breaks: stylistBreaks.map((b) => ({ ...b })),
    leave: [],
  };
}

export function createSeedData(today: Date = new Date()): DemoData {
  const customers = createSeedCustomers(today);
  return {
    version: DEMO_VERSION,
    customers,
    bookings: createSeedBookings(today, customers),
    reviews: seedReviews.map((r) => ({ ...r })),
    gallery: galleryItems.map((g) => ({ ...g })),
    settings: { ...defaultSettings },
    services: seedServices.map((s) => ({ ...s, active: s.active ?? true })),
    stylists: seedStylists.map((s) => ({ ...s, active: s.active ?? true })),
    availability: createSeedAvailability(),
  };
}

/* ------------------------------------------------------------------ */
/* Persisted-data validation                                           */
/* ------------------------------------------------------------------ */

const customerRecord = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().min(3),
  phone: z.string().min(3),
  notes: z.string().optional(),
  createdAt: z.string(),
});

const bookingRecord = z.object({
  id: z.string().min(1),
  reference: z.string().min(3),
  customer: z.object({
    name: z.string().min(1),
    email: z.string().min(3),
    phone: z.string().min(3),
  }),
  serviceIds: z.array(z.string().min(1)).min(1),
  addOnIds: z.array(z.string()).optional(),
  stylistId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  durationMin: z.number().positive(),
  totalPrice: z.number().nonnegative(),
  status: z.enum(["pending", "confirmed", "cancelled", "completed"]),
  notes: z.string().optional(),
  createdAt: z.string(),
});

const reviewRecord = z.object({
  id: z.string().min(1),
  customerName: z.string().min(1),
  stylistId: z.string(),
  serviceId: z.string(),
  rating: z.number().min(1).max(5),
  text: z.string(),
  date: z.string(),
  published: z.boolean(),
  featured: z.boolean().optional(),
});

const galleryRecord = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  caption: z.string(),
  category: z.string().min(1),
  image: z.string().min(1),
  alt: z.string(),
  aspect: z.enum(["portrait", "landscape", "square"]),
  featured: z.boolean(),
  exhibit: z.number().optional(),
  active: z.boolean().optional(),
  fictional: z.literal(true),
});

const serviceRecord = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  category: z.string().min(1),
  tagline: z.string(),
  description: z.string(),
  longDescription: z.string(),
  durationMin: z.number().positive(),
  priceFrom: z.number().nonnegative(),
  image: z.string(),
  highlights: z.array(z.string()),
  benefits: z.array(z.string()),
  stylistIds: z.array(z.string()),
  featured: z.boolean(),
  active: z.boolean().optional(),
});

const stylistRecord = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  role: z.string(),
  bio: z.string(),
  longBio: z.string(),
  image: z.string(),
  imageAlt: z.string(),
  specialties: z.array(z.string()),
  signatureTechniques: z.array(z.string()),
  experience: z.string(),
  yearsExperience: z.number().nonnegative(),
  workDays: z.array(z.number().int().min(0).max(6)),
  work: z.array(z.object({ image: z.string(), alt: z.string(), title: z.string() })),
  rating: z.number(),
  featured: z.boolean(),
  active: z.boolean().optional(),
});

const settingsRecord = z.object({
  brandPlaceholder: z.string(),
  salonName: z.string(),
  tagline: z.string(),
  phone: z.string(),
  email: z.string(),
  addressLine1: z.string(),
  addressLine2: z.string(),
  city: z.string(),
  country: z.string(),
  currency: z.enum(["EUR", "USD", "GBP"]),
  bookingLeadDays: z.number().int().positive(),
  slotStepMinutes: z.number().int().positive(),
  bufferMinutes: z.number().int().nonnegative(),
  allowFirstAvailable: z.boolean(),
  demoNotice: z.boolean(),
});

const availabilityRecord = z.object({
  salonHours: z.record(
    z.string(),
    z.object({ open: z.number().min(0).max(1439), close: z.number().min(1).max(1440) }).nullable(),
  ),
  breaks: z.array(
    z.object({
      stylistId: z.string(),
      day: z.number().int().min(0).max(6),
      start: z.string(),
      end: z.string(),
    }),
  ),
  leave: z.array(z.object({ stylistId: z.string(), dateISO: z.string() })),
});

const demoRecord = z.object({
  version: z.number(),
  customers: z.array(z.unknown()),
  bookings: z.array(z.unknown()),
  reviews: z.array(z.unknown()),
  gallery: z.array(z.unknown()),
  settings: z.unknown().optional(),
  services: z.array(z.unknown()).optional(),
  stylists: z.array(z.unknown()).optional(),
  availability: z.unknown().optional(),
});

/** Keep only records that match the current shape. */
function keepValid<T>(items: unknown[], schema: z.ZodType<T>): T[] {
  const out: T[] = [];
  for (const item of items) {
    const parsed = schema.safeParse(item);
    if (parsed.success) out.push(parsed.data);
  }
  return out;
}

/**
 * Parse a raw localStorage string. Corrupted JSON, an outdated version or a
 * non-object value returns null so the caller can fall back to fresh seed data.
 * Individual bad records inside a valid store are dropped; missing optional
 * sections (catalog, availability, newer settings fields) fall back to defaults.
 */
export function parseStoredDemo(raw: string | null): DemoData | null {
  if (!raw) return null;
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return null;
  }
  const top = demoRecord.safeParse(json);
  if (!top.success) return null;
  if (top.data.version !== DEMO_VERSION) return null;

  const settingsParsed = settingsRecord
    .partial()
    .safeParse(top.data.settings ?? {});
  const settings: DemoSettings = {
    ...defaultSettings,
    ...(settingsParsed.success ? (settingsParsed.data as Partial<DemoSettings>) : {}),
  };

  const services = keepValid(top.data.services ?? [], serviceRecord) as Service[];
  const stylists = keepValid(top.data.stylists ?? [], stylistRecord) as Stylist[];

  const availabilityParsed = availabilityRecord.safeParse(top.data.availability);
  const availability: AvailabilityConfig = availabilityParsed.success
    ? {
        salonHours: availabilityParsed.data.salonHours as AvailabilityConfig["salonHours"],
        breaks: availabilityParsed.data.breaks,
        leave: availabilityParsed.data.leave,
      }
    : createSeedAvailability();

  return {
    version: DEMO_VERSION,
    customers: keepValid(top.data.customers, customerRecord),
    bookings: keepValid(top.data.bookings, bookingRecord),
    reviews: keepValid(top.data.reviews, reviewRecord) as DemoData["reviews"],
    gallery: keepValid(top.data.gallery, galleryRecord) as DemoData["gallery"],
    settings,
    services: services.length > 0 ? services : createSeedData().services,
    stylists: stylists.length > 0 ? stylists : createSeedData().stylists,
    availability,
  };
}

/** Read the demo store from localStorage safely. */
export function readStoredDemo(): DemoData | null {
  if (typeof window === "undefined") return null;
  try {
    return parseStoredDemo(window.localStorage.getItem(DEMO_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** Email remembered for the local "My appointments" area. */
export function readStoredEmail(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(DEMO_EMAIL_KEY) ?? "";
  } catch {
    return "";
  }
}

export function storeEmail(email: string) {
  if (typeof window === "undefined") return;
  try {
    if (email.trim()) window.localStorage.setItem(DEMO_EMAIL_KEY, email.trim().toLowerCase());
  } catch {
    /* storage blocked */
  }
}
