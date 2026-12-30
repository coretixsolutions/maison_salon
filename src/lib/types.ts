export const SERVICE_CATEGORIES = [
  "Haircuts & Styling",
  "Hair Colour",
  "Hair Treatments",
  "Men's Grooming",
  "Skin & Beauty",
  "Nails",
  "Special Occasion",
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

/** Optional extra that can be added to a booking. */
export interface ServiceAddOn {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  price: number;
  /** Service ids this add-on can attach to, or "all". */
  appliesTo: string[] | "all";
}

/** Weekly recurring unpaid break for a stylist. 0 = Sunday … 6 = Saturday. */
export interface StylistBreak {
  stylistId: string;
  day: number;
  /** HH:MM */
  start: string;
  /** HH:MM */
  end: string;
}

/** One dated absence for a stylist. */
export interface StylistLeave {
  stylistId: string;
  dateISO: string;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  description: string;
  longDescription: string;
  durationMin: number;
  priceFrom: number;
  image: string;
  highlights: string[];
  /** Experience and benefits shown on the service page. */
  benefits: string[];
  stylistIds: string[];
  featured: boolean;
  /** Archived services stay for history but are hidden from the public site. */
  active?: boolean;
}

export interface Stylist {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  longBio: string;
  /** Portrait image path. Empty string = typographic monogram plate. */
  image: string;
  /** Alt text for the portrait when `image` is set. */
  imageAlt: string;
  specialties: string[];
  /** Signature techniques shown on the stylist profile. */
  signatureTechniques: string[];
  /** Short description of the stylist's experience. */
  experience: string;
  yearsExperience: number;
  /** 0 = Sunday … 6 = Saturday */
  workDays: number[];
  /** Sample selected work for the stylist profile. */
  work: Array<{ image: string; alt: string; title: string }>;
  rating: number;
  featured: boolean;
  /** Inactive stylists are hidden from the public site and booking. */
  active?: boolean;
}

export const GALLERY_CATEGORIES = [
  "Transformations",
  "Colour",
  "Cut & Styling",
  "Grooming",
  "Beauty & Skin",
  "Nails & Finishing",
  "Interiors",
  "Campaign",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export type GalleryAspect = "portrait" | "landscape" | "square";

export interface GalleryItem {
  id: string;
  slug: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  image: string;
  /** Descriptive text for screen readers and the lightbox. */
  alt: string;
  /** Visual weight in the gallery grid and viewer. */
  aspect: GalleryAspect;
  featured: boolean;
  /** Position in the 3D exhibition wall (1-based). Omit to keep the item out of 3D. */
  exhibit?: number;
  /** Inactive items are hidden from the public gallery. */
  active?: boolean;
  fictional: true;
}

/** One of the six signature collections on the homepage and /services. */
export interface ServiceCollection {
  id: string;
  number: string;
  name: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Existing service slugs that belong to this collection. */
  serviceSlugs: string[];
  href: string;
}

/** Salon information and contact model (Phase 6 preparation). */
export interface SalonInfo {
  name: string;
  descriptor: string;
  tagline: string;
  address: { line1: string; line2: string; city: string; country: string };
  contact: { phone: string; email: string };
  hours: Array<{ days: string; time: string }>;
  social: Array<{ label: string; href: string }>;
  /** True while the address, phone and email are demo placeholders. */
  placeholders: true;
}

export interface Review {
  id: string;
  customerName: string;
  stylistId: string;
  serviceId: string;
  rating: number;
  text: string;
  date: string;
  published: boolean;
  /** Highlighted on the site. */
  featured?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  createdAt: string;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface Booking {
  id: string;
  reference: string;
  customer: { name: string; email: string; phone: string };
  serviceIds: string[];
  /** Optional add-ons attached to the appointment. */
  addOnIds?: string[];
  stylistId: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM, 24h */
  time: string;
  durationMin: number;
  totalPrice: number;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
}

export type DashboardRole = "owner" | "manager" | "stylist";

export type DemoCurrency = "EUR" | "USD" | "GBP";

export interface DemoSettings {
  /** Replaceable brand placeholder. Empty = use siteConfig.name. */
  brandPlaceholder: string;
  salonName: string;
  tagline: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  country: string;
  currency: DemoCurrency;
  bookingLeadDays: number;
  slotStepMinutes: number;
  bufferMinutes: number;
  allowFirstAvailable: boolean;
  demoNotice: boolean;
}

/** Editable opening hours (minutes from midnight) and stylist absences. */
export interface AvailabilityConfig {
  salonHours: Record<number, { open: number; close: number } | null>;
  breaks: StylistBreak[];
  leave: StylistLeave[];
}

export interface DemoData {
  version: number;
  customers: Customer[];
  bookings: Booking[];
  reviews: Review[];
  gallery: GalleryItem[];
  settings: DemoSettings;
  /** Editable copies of the service and stylist catalog. */
  services: Service[];
  stylists: Stylist[];
  availability: AvailabilityConfig;
}

export interface TimeSlot {
  time: string;
  stylistId: string;
  available: boolean;
}
