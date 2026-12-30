"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  AvailabilityConfig,
  Booking,
  BookingStatus,
  Customer,
  DashboardRole,
  DemoData,
  DemoSettings,
  GalleryItem,
  Review,
  Service,
  Stylist,
} from "@/lib/types";
import { addOns } from "@/lib/data/add-ons";
import { createId, createReference, validateAppointment, validateBookingRequest } from "@/lib/booking/engine";
import { timeToMinutes } from "@/lib/booking/schedule";
import { validateCustomer } from "@/lib/booking/validation";
import {
  createSeedData,
  defaultSettings,
  DEMO_ROLE_KEY,
  DEMO_STORAGE_KEY,
  DEMO_VERSION,
  readStoredDemo,
  storeEmail,
} from "@/lib/store/persistence";

export { DEMO_ROLE_KEY, DEMO_STORAGE_KEY, DEMO_VERSION, createSeedData, defaultSettings };
export { DEMO_EMAIL_KEY, storeEmail } from "@/lib/store/persistence";

const SEED_ANCHOR = new Date(2026, 11, 29, 12, 0, 0);

export type Result<T = undefined> =
  | ({ ok: true } & (T extends undefined ? object : { value: T }))
  | { ok: false; reason: string };

export interface BookingInput {
  customer: { name: string; email: string; phone: string };
  serviceIds: string[];
  addOnIds?: string[];
  stylistId: string;
  dateISO: string;
  time: string;
  notes?: string;
  status?: "pending" | "confirmed";
}

export interface ScheduleConflict {
  reference: string;
  customer: string;
  date: string;
  time: string;
  reason: string;
}

interface DemoContextValue {
  data: DemoData;
  hydrated: boolean;
  role: DashboardRole | null;
  setRole: (role: DashboardRole | null) => void;
  createBooking: (input: BookingInput) => Result<Booking>;
  updateBooking: (id: string, input: BookingInput) => Result<Booking>;
  cancelBooking: (id: string) => Result;
  confirmBooking: (id: string) => Result;
  completeBooking: (id: string) => Result;
  rescheduleBooking: (
    id: string,
    input: { dateISO: string; time: string; stylistId?: string },
  ) => Result<Booking>;
  addReview: (input: Omit<Review, "id" | "date" | "published">) => Result<Review>;
  updateReview: (id: string, patch: Partial<Review>) => Result;
  toggleReviewPublished: (id: string) => void;
  toggleReviewFeatured: (id: string) => void;
  deleteReview: (id: string) => void;
  addGalleryItem: (input: Omit<GalleryItem, "id" | "fictional">) => Result<GalleryItem>;
  updateGalleryItem: (id: string, patch: Partial<GalleryItem>) => Result;
  moveGalleryItem: (id: string, direction: -1 | 1) => void;
  removeGalleryItem: (id: string) => void;
  upsertService: (service: Service) => Result<Service>;
  deleteService: (id: string) => Result;
  setServiceActive: (id: string, active: boolean) => void;
  upsertStylist: (stylist: Stylist) => Result<Stylist>;
  setStylistActive: (id: string, active: boolean) => void;
  updateAvailability: (config: AvailabilityConfig, force?: boolean) => Result & { conflicts?: ScheduleConflict[] };
  updateSettings: (patch: Partial<DemoSettings>) => Result;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoData>(() => createSeedData(SEED_ANCHOR));
  const [hydrated, setHydrated] = useState(false);
  const [role, setRoleState] = useState<DashboardRole | null>(null);
  const dataRef = useRef<DemoData>(data);

  const commit = useCallback((next: DemoData) => {
    dataRef.current = next;
    setData(next);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      if (cancelled) return;
      const stored = readStoredDemo();
      const next = stored ?? createSeedData();
      dataRef.current = next;
      setData(next);
      try {
        const storedRole = window.localStorage.getItem(DEMO_ROLE_KEY) as DashboardRole | null;
        if (storedRole === "owner" || storedRole === "manager" || storedRole === "stylist") {
          setRoleState(storedRole);
        }
      } catch {
        /* storage not available */
      }
      setHydrated(true);
    };
    const id = window.setTimeout(load, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* storage full or blocked — the demo still works in memory */
    }
  }, [data, hydrated]);

  const setRole = useCallback((next: DashboardRole | null) => {
    setRoleState(next);
    try {
      if (next) window.localStorage.setItem(DEMO_ROLE_KEY, next);
      else window.localStorage.removeItem(DEMO_ROLE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const upsertCustomer = useCallback((input: Booking["customer"], current: Customer[]) => {
    const email = input.email.trim().toLowerCase();
    const existing = current.find((c) => c.email.toLowerCase() === email);
    if (existing) {
      return current.map((c) =>
        c.id === existing.id
          ? { ...c, name: input.name.trim() || c.name, phone: input.phone.trim() || c.phone }
          : c,
      );
    }
    return [
      ...current,
      {
        id: createId("cus"),
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
      },
    ];
  }, []);

  /** Shared rule check for new and edited bookings. */
  const checkBooking = useCallback(
    (
      current: DemoData,
      input: BookingInput,
      customer: { name: string; email: string; phone: string },
      options: { ignoreBookingId?: string; skipDuplicateCheck?: boolean } = {},
    ) => {
      const now = new Date();
      if (!input.stylistId) {
        return { ok: false as const, reason: "Select a stylist." };
      }
      return validateBookingRequest({
        serviceIds: input.serviceIds,
        addOnIds: input.addOnIds ?? [],
        stylistId: input.stylistId,
        dateISO: input.dateISO,
        time: input.time,
        customerEmail: customer.email,
        bookings: current.bookings,
        stylists: current.stylists,
        services: current.services,
        addOns,
        rules: {
          slotStepMinutes: current.settings.slotStepMinutes,
          bufferMinutes: current.settings.bufferMinutes,
        },
        breaks: current.availability.breaks,
        leave: current.availability.leave,
        hours: current.availability.salonHours,
        ignoreBookingId: options.ignoreBookingId,
        skipDuplicateCheck: options.skipDuplicateCheck,
        now,
      });
    },
    [],
  );

  const createBooking = useCallback<DemoContextValue["createBooking"]>(
    (input) => {
      const details = validateCustomer({
        name: input.customer.name,
        email: input.customer.email,
        phone: input.customer.phone,
        notes: input.notes,
      });
      if (!details.ok) {
        const first = Object.values(details.errors)[0];
        return { ok: false, reason: first ?? "Check your details." };
      }
      const current = dataRef.current;
      if (current.stylists.every((s) => s.id !== input.stylistId)) {
        return { ok: false, reason: "Select a stylist." };
      }
      const customer = {
        name: details.value.name,
        email: details.value.email,
        phone: details.value.phone,
      };
      const check = checkBooking(current, input, customer);
      if (!check.ok) return { ok: false, reason: check.reason };

      const booking: Booking = {
        id: createId("bkg"),
        reference: createReference(),
        customer,
        serviceIds: check.value.serviceIds,
        addOnIds: check.value.addOnIds.length > 0 ? check.value.addOnIds : undefined,
        stylistId: check.value.stylistId,
        date: check.value.dateISO,
        time: check.value.time,
        durationMin: check.value.durationMin,
        totalPrice: check.value.totalPrice,
        status: input.status ?? "confirmed",
        notes: details.value.notes || undefined,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      commit({
        ...current,
        customers: upsertCustomer(customer, current.customers),
        bookings: [...current.bookings, booking],
      });
      storeEmail(customer.email);
      return { ok: true, value: booking };
    },
    [checkBooking, commit, upsertCustomer],
  );

  const updateBooking = useCallback<DemoContextValue["updateBooking"]>(
    (id, input) => {
      const details = validateCustomer({
        name: input.customer.name,
        email: input.customer.email,
        phone: input.customer.phone,
        notes: input.notes,
      });
      if (!details.ok) {
        const first = Object.values(details.errors)[0];
        return { ok: false, reason: first ?? "Check the customer details." };
      }
      const current = dataRef.current;
      const target = current.bookings.find((b) => b.id === id);
      if (!target) return { ok: false, reason: "Appointment not found." };
      if (target.status === "cancelled" || target.status === "completed") {
        return { ok: false, reason: "Only pending or confirmed appointments can be edited." };
      }
      const customer = {
        name: details.value.name,
        email: details.value.email,
        phone: details.value.phone,
      };
      const check = checkBooking(current, input, customer, { ignoreBookingId: id, skipDuplicateCheck: true });
      if (!check.ok) return { ok: false, reason: check.reason };

      const updated: Booking = {
        ...target,
        customer,
        serviceIds: check.value.serviceIds,
        addOnIds: check.value.addOnIds.length > 0 ? check.value.addOnIds : undefined,
        stylistId: check.value.stylistId,
        date: check.value.dateISO,
        time: check.value.time,
        durationMin: check.value.durationMin,
        totalPrice: check.value.totalPrice,
        notes: details.value.notes || undefined,
      };
      commit({
        ...current,
        customers: upsertCustomer(customer, current.customers),
        bookings: current.bookings.map((b) => (b.id === id ? updated : b)),
      });
      return { ok: true, value: updated };
    },
    [checkBooking, commit, upsertCustomer],
  );

  const setStatus = useCallback(
    (id: string, from: BookingStatus[], to: BookingStatus, message: string): Result => {
      const current = dataRef.current;
      const target = current.bookings.find((b) => b.id === id);
      if (!target) return { ok: false, reason: "Appointment not found." };
      if (!from.includes(target.status)) return { ok: false, reason: message };
      commit({
        ...current,
        bookings: current.bookings.map((b) => (b.id === id ? { ...b, status: to } : b)),
      });
      return { ok: true };
    },
    [commit],
  );

  const cancelBooking = useCallback<DemoContextValue["cancelBooking"]>(
    (id) => setStatus(id, ["pending", "confirmed"], "cancelled", "Only pending or confirmed appointments can be cancelled."),
    [setStatus],
  );
  const confirmBooking = useCallback<DemoContextValue["confirmBooking"]>(
    (id) => setStatus(id, ["pending"], "confirmed", "Only pending appointments can be confirmed."),
    [setStatus],
  );
  const completeBooking = useCallback<DemoContextValue["completeBooking"]>(
    (id) => setStatus(id, ["confirmed"], "completed", "Only confirmed appointments can be completed."),
    [setStatus],
  );

  const rescheduleBooking = useCallback<DemoContextValue["rescheduleBooking"]>(
    (id, input) => {
      const now = new Date();
      const current = dataRef.current;
      const target = current.bookings.find((b) => b.id === id);
      if (!target) return { ok: false, reason: "Appointment not found." };
      if (target.status !== "pending" && target.status !== "confirmed") {
        return { ok: false, reason: "Only pending or confirmed appointments can be rescheduled." };
      }
      const stylistId = input.stylistId ?? target.stylistId;
      const check = checkBooking(
        current,
        {
          customer: target.customer,
          serviceIds: target.serviceIds,
          addOnIds: target.addOnIds ?? [],
          stylistId,
          dateISO: input.dateISO,
          time: input.time,
          notes: target.notes,
        },
        target.customer,
        { ignoreBookingId: id, skipDuplicateCheck: true },
      );
      if (!check.ok) return { ok: false, reason: check.reason };
      void now;
      const updated: Booking = {
        ...target,
        stylistId: check.value.stylistId,
        date: check.value.dateISO,
        time: check.value.time,
        durationMin: check.value.durationMin,
        totalPrice: check.value.totalPrice,
      };
      commit({ ...current, bookings: current.bookings.map((b) => (b.id === id ? updated : b)) });
      return { ok: true, value: updated };
    },
    [checkBooking, commit],
  );

  /* ------------------------------- reviews ------------------------------ */

  const addReview = useCallback<DemoContextValue["addReview"]>(
    (input) => {
      if (input.rating < 1 || input.rating > 5) return { ok: false, reason: "Choose a rating from 1 to 5." };
      if (input.text.trim().length < 10) return { ok: false, reason: "Write a short review." };
      if (input.customerName.trim().length < 2) return { ok: false, reason: "Enter a name." };
      const review: Review = {
        ...input,
        id: createId("rev"),
        date: new Date().toISOString().slice(0, 10),
        published: false,
      };
      const current = dataRef.current;
      commit({ ...current, reviews: [review, ...current.reviews] });
      return { ok: true, value: review };
    },
    [commit],
  );

  const updateReview = useCallback<DemoContextValue["updateReview"]>(
    (id, patch) => {
      const current = dataRef.current;
      if (!current.reviews.some((r) => r.id === id)) return { ok: false, reason: "Review not found." };
      commit({
        ...current,
        reviews: current.reviews.map((r) => (r.id === id ? { ...r, ...patch } : r)),
      });
      return { ok: true };
    },
    [commit],
  );

  const toggleReviewPublished = useCallback(
    (id: string) => {
      const current = dataRef.current;
      commit({
        ...current,
        reviews: current.reviews.map((r) => (r.id === id ? { ...r, published: !r.published } : r)),
      });
    },
    [commit],
  );

  const toggleReviewFeatured = useCallback(
    (id: string) => {
      const current = dataRef.current;
      commit({
        ...current,
        reviews: current.reviews.map((r) => (r.id === id ? { ...r, featured: !r.featured } : r)),
      });
    },
    [commit],
  );

  const deleteReview = useCallback(
    (id: string) => {
      const current = dataRef.current;
      commit({ ...current, reviews: current.reviews.filter((r) => r.id !== id) });
    },
    [commit],
  );

  /* ------------------------------- gallery ------------------------------ */

  const addGalleryItem = useCallback<DemoContextValue["addGalleryItem"]>(
    (input) => {
      if (!input.title.trim()) return { ok: false, reason: "Enter a title." };
      if (!input.image.trim()) return { ok: false, reason: "Enter an image path." };
      if (!input.slug.trim()) return { ok: false, reason: "Enter a slug." };
      const current = dataRef.current;
      if (current.gallery.some((g) => g.slug === input.slug)) {
        return { ok: false, reason: "That slug is already used." };
      }
      const item: GalleryItem = { ...input, id: createId("gal"), fictional: true, active: true };
      commit({ ...current, gallery: [item, ...current.gallery] });
      return { ok: true, value: item };
    },
    [commit],
  );

  const updateGalleryItem = useCallback<DemoContextValue["updateGalleryItem"]>(
    (id, patch) => {
      const current = dataRef.current;
      const target = current.gallery.find((g) => g.id === id);
      if (!target) return { ok: false, reason: "Gallery item not found." };
      if (patch.title !== undefined && !patch.title.trim()) return { ok: false, reason: "Title is required." };
      if (patch.image !== undefined && !patch.image.trim()) return { ok: false, reason: "Image path is required." };
      if (patch.slug !== undefined) {
        if (!patch.slug.trim()) return { ok: false, reason: "Slug is required." };
        if (current.gallery.some((g) => g.id !== id && g.slug === patch.slug)) {
          return { ok: false, reason: "That slug is already used." };
        }
      }
      commit({ ...current, gallery: current.gallery.map((g) => (g.id === id ? { ...g, ...patch } : g)) });
      return { ok: true };
    },
    [commit],
  );

  const moveGalleryItem = useCallback(
    (id: string, direction: -1 | 1) => {
      const current = dataRef.current;
      const index = current.gallery.findIndex((g) => g.id === id);
      const swapWith = index + direction;
      if (index < 0 || swapWith < 0 || swapWith >= current.gallery.length) return;
      const next = [...current.gallery];
      [next[index], next[swapWith]] = [next[swapWith], next[index]];
      commit({ ...current, gallery: next });
    },
    [commit],
  );

  const removeGalleryItem = useCallback(
    (id: string) => {
      const current = dataRef.current;
      commit({ ...current, gallery: current.gallery.filter((g) => g.id !== id) });
    },
    [commit],
  );

  /* ------------------------------- catalog ------------------------------ */

  const upsertService = useCallback<DemoContextValue["upsertService"]>(
    (service) => {
      const current = dataRef.current;
      const name = service.name.trim();
      if (name.length < 2) return { ok: false, reason: "Enter a service name." };
      if (!(service.durationMin > 0)) return { ok: false, reason: "Duration must be more than 0 minutes." };
      if (!(service.priceFrom >= 0)) return { ok: false, reason: "Price cannot be negative." };
      const slug = slugify(service.slug || name);
      if (!slug) return { ok: false, reason: "Enter a valid slug." };
      if (current.services.some((s) => s.id !== service.id && s.slug === slug)) {
        return { ok: false, reason: "That slug is already used by another service." };
      }
      const exists = current.services.some((s) => s.id === service.id);
      const next: Service = { ...service, name, slug, active: service.active ?? true };
      commit({
        ...current,
        services: exists
          ? current.services.map((s) => (s.id === service.id ? next : s))
          : [...current.services, next],
      });
      return { ok: true, value: next };
    },
    [commit],
  );

  const deleteService = useCallback<DemoContextValue["deleteService"]>(
    (id) => {
      const current = dataRef.current;
      const today = new Date().toISOString().slice(0, 10);
      const linked = current.bookings.filter(
        (b) =>
          (b.status === "pending" || b.status === "confirmed") &&
          b.date >= today &&
          b.serviceIds.includes(id),
      );
      if (linked.length > 0) {
        return {
          ok: false,
          reason: `This service is on ${linked.length} upcoming appointment${linked.length === 1 ? "" : "s"}. Archive it instead, or move those appointments first.`,
        };
      }
      commit({
        ...current,
        services: current.services.filter((s) => s.id !== id),
      });
      return { ok: true };
    },
    [commit],
  );

  const setServiceActive = useCallback(
    (id: string, active: boolean) => {
      const current = dataRef.current;
      commit({
        ...current,
        services: current.services.map((s) => (s.id === id ? { ...s, active } : s)),
      });
    },
    [commit],
  );

  const upsertStylist = useCallback<DemoContextValue["upsertStylist"]>(
    (stylist) => {
      const current = dataRef.current;
      const name = stylist.name.trim();
      if (name.length < 2) return { ok: false, reason: "Enter the stylist's name." };
      const slug = slugify(stylist.slug || name);
      if (!slug) return { ok: false, reason: "Enter a valid slug." };
      if (current.stylists.some((s) => s.id !== stylist.id && s.slug === slug)) {
        return { ok: false, reason: "That slug is already used by another stylist." };
      }
      if (stylist.workDays.length === 0) return { ok: false, reason: "Choose at least one working day." };
      const exists = current.stylists.some((s) => s.id === stylist.id);
      const next: Stylist = { ...stylist, name, slug, active: stylist.active ?? true };
      commit({
        ...current,
        stylists: exists
          ? current.stylists.map((s) => (s.id === stylist.id ? next : s))
          : [...current.stylists, next],
      });
      return { ok: true, value: next };
    },
    [commit],
  );

  const setStylistActive = useCallback(
    (id: string, active: boolean) => {
      const current = dataRef.current;
      commit({
        ...current,
        stylists: current.stylists.map((s) => (s.id === id ? { ...s, active } : s)),
      });
    },
    [commit],
  );

  /* ----------------------------- availability --------------------------- */

  const updateAvailability = useCallback<DemoContextValue["updateAvailability"]>(
    (config, force = false) => {
      const current = dataRef.current;
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const isoToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

      // Validate every upcoming blocking appointment against the proposed schedule.
      const conflicts: ScheduleConflict[] = [];
      for (const b of current.bookings) {
        if (b.status !== "pending" && b.status !== "confirmed") continue;
        if (b.date < isoToday) continue;
        if (b.date === isoToday && timeToMinutes(b.time) <= now.getHours() * 60 + now.getMinutes()) continue;
        const check = validateAppointment({
          dateISO: b.date,
          time: b.time,
          stylistId: b.stylistId,
          durationMin: b.durationMin,
          bookings: [],
          stylists: current.stylists,
          now,
          breaks: config.breaks,
          leave: config.leave,
          hours: config.salonHours,
        });
        if (!check.ok) {
          conflicts.push({
            reference: b.reference,
            customer: b.customer.name,
            date: b.date,
            time: b.time,
            reason: check.reason,
          });
        }
      }
      if (conflicts.length > 0 && !force) {
        return {
          ok: false,
          reason: `${conflicts.length} upcoming appointment${conflicts.length === 1 ? "" : "s"} would break under this schedule.`,
          conflicts,
        };
      }
      commit({ ...current, availability: config });
      return { ok: true, conflicts: conflicts.length > 0 ? conflicts : undefined };
    },
    [commit],
  );

  const updateSettings = useCallback<DemoContextValue["updateSettings"]>(
    (patch) => {
      const current = dataRef.current;
      const next = { ...current.settings, ...patch };
      if (!next.salonName.trim()) return { ok: false, reason: "Salon name is required." };
      if (!(next.slotStepMinutes >= 15 && next.slotStepMinutes <= 120)) {
        return { ok: false, reason: "Slot interval must be between 15 and 120 minutes." };
      }
      if (!(next.bufferMinutes >= 0 && next.bufferMinutes <= 60)) {
        return { ok: false, reason: "Buffer must be between 0 and 60 minutes." };
      }
      if (!(next.bookingLeadDays >= 1 && next.bookingLeadDays <= 180)) {
        return { ok: false, reason: "Booking window must be between 1 and 180 days." };
      }
      commit({ ...current, settings: next });
      return { ok: true };
    },
    [commit],
  );

  const resetDemo = useCallback(() => {
    const fresh = createSeedData();
    commit(fresh);
    try {
      window.localStorage.removeItem(DEMO_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, [commit]);

  const value = useMemo<DemoContextValue>(
    () => ({
      data,
      hydrated,
      role,
      setRole,
      createBooking,
      updateBooking,
      cancelBooking,
      confirmBooking,
      completeBooking,
      rescheduleBooking,
      addReview,
      updateReview,
      toggleReviewPublished,
      toggleReviewFeatured,
      deleteReview,
      addGalleryItem,
      updateGalleryItem,
      moveGalleryItem,
      removeGalleryItem,
      upsertService,
      deleteService,
      setServiceActive,
      upsertStylist,
      setStylistActive,
      updateAvailability,
      updateSettings,
      resetDemo,
    }),
    [
      data,
      hydrated,
      role,
      setRole,
      createBooking,
      updateBooking,
      cancelBooking,
      confirmBooking,
      completeBooking,
      rescheduleBooking,
      addReview,
      updateReview,
      toggleReviewPublished,
      toggleReviewFeatured,
      deleteReview,
      addGalleryItem,
      updateGalleryItem,
      moveGalleryItem,
      removeGalleryItem,
      upsertService,
      deleteService,
      setServiceActive,
      upsertStylist,
      setStylistActive,
      updateAvailability,
      updateSettings,
      resetDemo,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
}
