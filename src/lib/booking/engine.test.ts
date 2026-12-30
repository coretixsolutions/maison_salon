import { describe, expect, it } from "vitest";
import {
  findNextAvailable,
  getAvailableSlots,
  totalDuration,
  totalPrice,
  validateAppointment,
} from "@/lib/booking/engine";
import { services } from "@/lib/data/services";
import { stylists } from "@/lib/data/stylists";
import type { Booking } from "@/lib/types";

function booking(partial: Partial<Booking>): Booking {
  return {
    id: "b1",
    reference: "MS-TEST01",
    customer: { name: "Test Client", email: "test@example.com", phone: "+33 6 00 00 00 00" },
    serviceIds: ["svc-signature-cut"],
    stylistId: "sty-elise",
    date: "2027-01-05",
    time: "10:00",
    durationMin: 75,
    totalPrice: 120,
    status: "confirmed",
    createdAt: "2026-12-01",
    ...partial,
  };
}

// 2027-01-05 is a Tuesday (open). 2027-01-04 is a Monday (closed).
const TUESDAY = "2027-01-05";
const MONDAY = "2027-01-04";
const NOW = new Date(2026, 11, 29, 12, 0, 0);

describe("service totals", () => {
  it("adds duration and price for several services", () => {
    const ids = ["svc-signature-cut", "svc-blowdry"];
    expect(totalDuration(ids, services)).toBe(120);
    expect(totalPrice(ids, services)).toBe(190);
  });
});

describe("validateAppointment", () => {
  const base = {
    stylistId: "sty-elise",
    durationMin: 75,
    bookings: [] as Booking[],
    stylists,
    now: NOW,
  };

  it("accepts a valid open-day slot", () => {
    expect(validateAppointment({ ...base, dateISO: TUESDAY, time: "10:00" })).toEqual({ ok: true });
  });

  it("rejects a closed day", () => {
    const r = validateAppointment({ ...base, dateISO: MONDAY, time: "10:00" });
    expect(r.ok).toBe(false);
  });

  it("rejects a time in the past", () => {
    const r = validateAppointment({ ...base, dateISO: "2026-12-01", time: "10:00" });
    expect(r.ok).toBe(false);
  });

  it("rejects an overlap with an existing booking", () => {
    const r = validateAppointment({
      ...base,
      dateISO: TUESDAY,
      time: "10:30",
      bookings: [booking({ date: TUESDAY, time: "10:00" })],
    });
    expect(r.ok).toBe(false);
  });

  it("rejects a slot inside the cleanup buffer", () => {
    // Existing 10:00–11:15, buffer 15 min → 11:30 is free, 11:15 is not.
    const bookings = [booking({ date: TUESDAY, time: "10:00" })];
    const blocked = validateAppointment({ ...base, dateISO: TUESDAY, time: "11:15", bookings });
    const free = validateAppointment({ ...base, dateISO: TUESDAY, time: "11:30", bookings });
    expect(blocked.ok).toBe(false);
    expect(free).toEqual({ ok: true });
  });

  it("ignores cancelled bookings", () => {
    const r = validateAppointment({
      ...base,
      dateISO: TUESDAY,
      time: "10:00",
      bookings: [booking({ date: TUESDAY, time: "10:00", status: "cancelled" })],
    });
    expect(r).toEqual({ ok: true });
  });

  it("does not treat other stylists' bookings as conflicts", () => {
    const r = validateAppointment({
      ...base,
      dateISO: TUESDAY,
      time: "10:00",
      bookings: [booking({ date: TUESDAY, time: "10:00", stylistId: "sty-theo" })],
    });
    expect(r).toEqual({ ok: true });
  });

  it("rejects a service that ends after closing", () => {
    // Saturday closes at 17:00. 2027-01-09 is a Saturday.
    const r = validateAppointment({ ...base, dateISO: "2027-01-09", time: "16:00", durationMin: 90 });
    expect(r.ok).toBe(false);
  });

  it("allows rescheduling into its own old slot", () => {
    const existing = booking({ id: "b1", date: TUESDAY, time: "10:00" });
    const r = validateAppointment({
      ...base,
      dateISO: TUESDAY,
      time: "10:00",
      bookings: [existing],
      ignoreBookingId: "b1",
    });
    expect(r).toEqual({ ok: true });
  });
});

describe("getAvailableSlots", () => {
  it("returns nothing on a closed day", () => {
    const slots = getAvailableSlots({
      dateISO: MONDAY,
      stylistId: "any",
      durationMin: 45,
      bookings: [],
      stylists,
      now: NOW,
    });
    expect(slots).toHaveLength(0);
  });

  it("returns evenly stepped slots inside opening hours", () => {
    const slots = getAvailableSlots({
      dateISO: TUESDAY,
      stylistId: "sty-elise",
      durationMin: 75,
      bookings: [],
      stylists,
      now: NOW,
    });
    expect(slots[0]).toEqual({ time: "09:00", stylistId: "sty-elise", available: true });
    expect(slots[slots.length - 1].time).toBe("17:30");
    // 09:00 → 17:30 in 30-minute steps = 18 candidates minus 4 blocked by the 13:00–14:00 break
    expect(slots).toHaveLength(14);
    const times = slots.map((s) => s.time);
    expect(times).not.toContain("12:00");
    expect(times).not.toContain("13:00");
    expect(times).toContain("14:00");
  });

  it("removes slots blocked by a booking", () => {
    const slots = getAvailableSlots({
      dateISO: TUESDAY,
      stylistId: "sty-elise",
      durationMin: 45,
      bookings: [booking({ date: TUESDAY, time: "10:00", durationMin: 75 })],
      stylists,
      now: NOW,
    });
    const times = slots.map((s) => s.time);
    expect(times).not.toContain("09:30");
    expect(times).not.toContain("10:00");
    expect(times).not.toContain("11:00");
    expect(times).not.toContain("11:15" as never);
    expect(times).toContain("11:30");
  });

  it("first-available picks a working stylist", () => {
    const slots = getAvailableSlots({
      dateISO: "2027-01-06", // Wednesday: all five stylists work
      stylistId: "any",
      durationMin: 45,
      bookings: [],
      stylists,
      now: NOW,
    });
    expect(slots.length).toBeGreaterThan(0);
    expect(stylists.some((s) => s.id === slots[0].stylistId)).toBe(true);
  });

  it("respects a stylist's working days", () => {
    // Julien works Tue–Fri only. 2027-01-09 is a Saturday.
    const sat = getAvailableSlots({
      dateISO: "2027-01-09",
      stylistId: "sty-julien",
      durationMin: 45,
      bookings: [],
      stylists,
      now: NOW,
    });
    expect(sat).toHaveLength(0);
  });
});

describe("findNextAvailable", () => {
  it("finds the first slot from a closed day", () => {
    const next = findNextAvailable({
      fromISO: MONDAY,
      leadDays: 10,
      stylistId: "sty-elise",
      durationMin: 45,
      bookings: [],
      stylists,
      now: NOW,
    });
    expect(next).not.toBeNull();
    expect(next?.dateISO).toBe(TUESDAY);
    expect(next?.time).toBe("09:00");
    expect(next?.stylistId).toBe("sty-elise");
  });

  it("returns null when the lead window has no open days", () => {
    const next = findNextAvailable({
      fromISO: MONDAY,
      leadDays: 1,
      stylistId: "sty-elise",
      durationMin: 45,
      bookings: [],
      stylists,
      now: NOW,
    });
    expect(next).toBeNull();
  });
});
