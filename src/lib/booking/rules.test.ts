import { describe, expect, it } from "vitest";
import {
  areAddOnsCompatible,
  canStylistPerform,
  findDuplicateBooking,
  getAvailableSlots,
  getEligibleStylists,
  totalDuration,
  totalPrice,
  validateAppointment,
  validateBookingRequest,
} from "@/lib/booking/engine";
import { createSeedData, parseStoredDemo } from "@/lib/store/persistence";
import { addOns } from "@/lib/data/add-ons";
import { services } from "@/lib/data/services";
import { stylists } from "@/lib/data/stylists";
import { validateContact, validateCustomer } from "@/lib/booking/validation";
import type { Booking } from "@/lib/types";

const TUESDAY = "2027-01-05";
const NOW = new Date(2026, 11, 29, 12, 0, 0);

function booking(partial: Partial<Booking> = {}): Booking {
  return {
    id: "b1",
    reference: "MS-TEST01",
    customer: { name: "Test Client", email: "test@example.com", phone: "+33 6 00 00 00 00" },
    serviceIds: ["svc-signature-cut"],
    stylistId: "sty-elise",
    date: TUESDAY,
    time: "10:00",
    durationMin: 75,
    totalPrice: 120,
    status: "confirmed",
    createdAt: "2026-12-01",
    ...partial,
  };
}

const base = {
  stylistId: "sty-elise",
  durationMin: 75,
  bookings: [] as Booking[],
  stylists,
  now: NOW,
};

describe("add-ons and totals", () => {
  it("adds add-on price and duration to the service", () => {
    expect(totalDuration(["svc-couture-colour"], services, ["add-bond-builder"], addOns)).toBe(165);
    expect(totalPrice(["svc-couture-colour"], services, ["add-bond-builder"], addOns)).toBe(265);
  });

  it("rejects an add-on that is not compatible with the service", () => {
    const res = areAddOnsCompatible(["svc-barber-cut"], ["add-bond-builder"], addOns);
    expect(res.ok).toBe(false);
    expect(areAddOnsCompatible(["svc-couture-colour"], ["add-bond-builder"], addOns).ok).toBe(true);
    expect(areAddOnsCompatible(["svc-barber-cut"], ["add-scalp-massage"], addOns).ok).toBe(true);
  });

  it("validateBookingRequest rejects an incompatible add-on", () => {
    const res = validateBookingRequest({
      serviceIds: ["svc-barber-cut"],
      addOnIds: ["add-bond-builder"],
      stylistId: "sty-theo",
      dateISO: TUESDAY,
      time: "09:00",
      bookings: [],
      stylists,
      services,
      addOns,
      now: NOW,
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("addOn");
  });

  it("an add-on that runs past closing time is rejected", () => {
    // Saturday closes at 17:00. 16:00 + 45 (barber cut) + 10 (scalp massage) = 16:55 fits; 30 min facial does not.
    const res = validateAppointment({
      ...base,
      stylistId: "sty-theo",
      dateISO: "2027-01-09",
      time: "16:15",
      durationMin: 45 + 10,
    });
    expect(res.ok).toBe(false);
  });
});

describe("breaks, leave and skills", () => {
  it("rejects a slot inside the stylist's recurring break", () => {
    // Élise has a 13:00–14:00 break on Tuesdays.
    const res = validateAppointment({ ...base, dateISO: TUESDAY, time: "13:00" });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.reason).toMatch(/break/i);
    expect(validateAppointment({ ...base, dateISO: TUESDAY, time: "14:00" }).ok).toBe(true);
  });

  it("rejects a slot on a stylist's leave date", () => {
    const res = validateAppointment({
      ...base,
      dateISO: TUESDAY,
      time: "10:00",
      leave: [{ stylistId: "sty-elise", dateISO: TUESDAY }],
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.reason).toMatch(/away/i);
  });

  it("does not offer slots for a stylist on leave or during a break", () => {
    const slots = getAvailableSlots({
      dateISO: TUESDAY,
      stylistId: "sty-elise",
      durationMin: 45,
      bookings: [],
      stylists,
      now: NOW,
      leave: [{ stylistId: "sty-elise", dateISO: TUESDAY }],
    });
    expect(slots).toHaveLength(0);

    const withBreak = getAvailableSlots({
      dateISO: TUESDAY,
      stylistId: "sty-elise",
      durationMin: 45,
      bookings: [],
      stylists,
      now: NOW,
      breaks: [{ stylistId: "sty-elise", day: 2, start: "10:00", end: "11:00" }],
    }).map((s) => s.time);
    expect(withBreak).not.toContain("09:30");
    expect(withBreak).not.toContain("10:00");
    expect(withBreak).not.toContain("10:30");
    expect(withBreak).toContain("11:00");
  });

  it("only shows stylists who can perform the service", () => {
    const eligible = getEligibleStylists(["svc-balayage"], stylists, services).map((s) => s.id);
    expect(eligible).toEqual(["sty-amara"]);
    expect(canStylistPerform("sty-theo", ["svc-balayage"], services)).toBe(false);
    const slots = getAvailableSlots({
      dateISO: "2027-01-11", // Monday – closed
      stylistId: "any",
      durationMin: 180,
      bookings: [],
      stylists,
      services,
      serviceIds: ["svc-balayage"],
      now: NOW,
    });
    expect(slots).toHaveLength(0);
    const tue = getAvailableSlots({
      dateISO: TUESDAY,
      stylistId: "any",
      durationMin: 180,
      bookings: [],
      stylists,
      services,
      serviceIds: ["svc-balayage"],
      now: NOW,
    });
    expect(tue.length).toBeGreaterThan(0);
    expect(tue.every((s) => s.stylistId === "sty-amara")).toBe(true);
  });

  it("uses the configured opening hours", () => {
    const shortDay = { ...{ 2: { open: 11 * 60, close: 15 * 60 } } };
    const slots = getAvailableSlots({
      dateISO: TUESDAY,
      stylistId: "sty-elise",
      durationMin: 60,
      bookings: [],
      stylists,
      now: NOW,
      hours: shortDay,
      breaks: [],
    }).map((s) => s.time);
    expect(slots[0]).toBe("11:00");
    expect(slots[slots.length - 1]).toBe("14:00");
  });
});

describe("status, duplicates and reschedule", () => {
  it("a pending request occupies the slot; a cancelled booking releases it", () => {
    const pending = booking({ status: "pending" });
    expect(
      getAvailableSlots({
        dateISO: TUESDAY,
        stylistId: "sty-elise",
        durationMin: 45,
        bookings: [pending],
        stylists,
        now: NOW,
      }).map((s) => s.time),
    ).not.toContain("10:00");
    expect(
      getAvailableSlots({
        dateISO: TUESDAY,
        stylistId: "sty-elise",
        durationMin: 45,
        bookings: [booking({ status: "cancelled" })],
        stylists,
        now: NOW,
      }).map((s) => s.time),
    ).toContain("10:00");
  });

  it("detects a duplicate confirmation for the same customer, stylist and time", () => {
    const dup = findDuplicateBooking([booking()], {
      email: "TEST@example.com",
      stylistId: "sty-elise",
      dateISO: TUESDAY,
      time: "10:00",
    });
    expect(dup?.id).toBe("b1");
    const res = validateBookingRequest({
      serviceIds: ["svc-signature-cut"],
      stylistId: "sty-elise",
      dateISO: TUESDAY,
      time: "10:00",
      customerEmail: "test@example.com",
      bookings: [booking()],
      stylists,
      services,
      addOns,
      now: NOW,
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("duplicate");
  });

  it("reschedule validates the new slot and ignores the booking being moved", () => {
    const existing = booking();
    const moved = validateBookingRequest({
      serviceIds: ["svc-signature-cut"],
      stylistId: "sty-elise",
      dateISO: TUESDAY,
      time: "10:00",
      bookings: [existing],
      stylists,
      services,
      addOns,
      ignoreBookingId: existing.id,
      now: NOW,
    });
    expect(moved.ok).toBe(true);
    const conflict = validateBookingRequest({
      serviceIds: ["svc-signature-cut"],
      stylistId: "sty-elise",
      dateISO: TUESDAY,
      time: "10:00",
      bookings: [existing],
      stylists,
      services,
      addOns,
      now: NOW,
    });
    expect(conflict.ok).toBe(false);
  });

  it("rejects stale selections: unknown service or stylist", () => {
    const badService = validateBookingRequest({
      serviceIds: ["svc-does-not-exist"],
      stylistId: "sty-elise",
      dateISO: TUESDAY,
      time: "10:00",
      bookings: [],
      stylists,
      services,
      now: NOW,
    });
    expect(badService.ok).toBe(false);
    const badStylist = validateBookingRequest({
      serviceIds: ["svc-signature-cut"],
      stylistId: "sty-unknown",
      dateISO: TUESDAY,
      time: "10:00",
      bookings: [],
      stylists,
      services,
      now: NOW,
    });
    expect(badStylist.ok).toBe(false);
  });

  it("returns recalculated duration and price", () => {
    const res = validateBookingRequest({
      serviceIds: ["svc-couture-colour"],
      addOnIds: ["add-bond-builder"],
      stylistId: "sty-amara",
      dateISO: TUESDAY,
      time: "09:00",
      bookings: [],
      stylists,
      services,
      addOns,
      now: NOW,
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.value.durationMin).toBe(165);
      expect(res.value.totalPrice).toBe(265);
      expect(res.value.endTime).toBe("11:45");
    }
  });
});

describe("customer validation", () => {
  it("returns friendly field errors", () => {
    const res = validateCustomer({ name: "A", email: "nope", phone: "1", notes: "" });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.errors.name).toMatch(/full name/i);
      expect(res.errors.email).toMatch(/valid email/i);
      expect(res.errors.phone).toMatch(/valid phone/i);
    }
  });
  it("accepts a valid customer", () => {
    expect(
      validateCustomer({ name: "Camille Rousseau", email: "camille@example.com", phone: "+33 6 12 34 56 78" }).ok,
    ).toBe(true);
  });
  it("validates the contact form", () => {
    const res = validateContact({ name: "A", email: "x", subject: "General question", message: "short" });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.errors.message).toMatch(/more/i);
  });
});

describe("persistence", () => {
  it("returns null for corrupted, outdated or empty data", () => {
    expect(parseStoredDemo(null)).toBeNull();
    expect(parseStoredDemo("not json")).toBeNull();
    expect(parseStoredDemo("null")).toBeNull();
    expect(parseStoredDemo(JSON.stringify({ version: 99, customers: [], bookings: [], reviews: [], gallery: [] }))).toBeNull();
  });

  it("round-trips a valid store and drops bad records", () => {
    const seed = createSeedData(NOW);
    const parsed = parseStoredDemo(JSON.stringify(seed));
    expect(parsed).not.toBeNull();
    expect(parsed!.bookings.length).toBe(seed.bookings.length);
    expect(parsed!.services.length).toBe(seed.services.length);
    expect(parsed!.availability.salonHours[2]?.open).toBe(9 * 60);

    const dirty = {
      ...seed,
      bookings: [...seed.bookings, { id: "broken" }, null, 42],
      customers: [{ id: "x" }],
      settings: { salonName: "" },
    };
    const parsedDirty = parseStoredDemo(JSON.stringify(dirty));
    expect(parsedDirty!.bookings.length).toBe(seed.bookings.length);
    expect(parsedDirty!.customers).toHaveLength(0);
    // Missing newer settings fields fall back to defaults.
    expect(parsedDirty!.settings.slotStepMinutes).toBe(seed.settings.slotStepMinutes);
  });

  it("falls back to seed catalog when older stored data has none", () => {
    const seed = createSeedData(NOW);
    const old = { ...seed } as Record<string, unknown>;
    delete old.services;
    delete old.stylists;
    delete old.availability;
    const parsed = parseStoredDemo(JSON.stringify(old));
    expect(parsed!.services.length).toBeGreaterThan(0);
    expect(parsed!.stylists.length).toBeGreaterThan(0);
    expect(parsed!.availability.breaks.length).toBeGreaterThan(0);
  });
});
