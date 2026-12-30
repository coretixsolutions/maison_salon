import type {
  Booking,
  Service,
  ServiceAddOn,
  Stylist,
  StylistBreak,
  StylistLeave,
  TimeSlot,
} from "@/lib/types";
import {
  DEFAULT_BUFFER,
  DEFAULT_SLOT_STEP,
  intervalsOverlap,
  minutesToTime,
  salonHours,
  stylistBreaks,
  timeToMinutes,
} from "@/lib/booking/schedule";
import { parseISODate, toISODate } from "@/lib/utils";

/**
 * Booking engine — pure, independently testable business rules.
 * Nothing in this file touches React, the DOM or localStorage.
 * Callers pass the current bookings, stylists, services and add-ons; every
 * rule is re-checked here, so hidden or stale UI controls cannot create an
 * invalid appointment.
 */

export type Failure = { ok: false; reason: string; field?: string };
export type Success<T> = { ok: true; value: T };

export interface BookingRules {
  slotStepMinutes?: number;
  bufferMinutes?: number;
}

export interface AvailabilityOptions {
  /** Recurring weekly breaks. Defaults to the salon rota. */
  breaks?: StylistBreak[];
  /** Dated absences. Defaults to none. */
  leave?: StylistLeave[];
  /** Opening hours override (minutes from midnight). Defaults to salonHours. */
  hours?: Record<number, { open: number; close: number } | null>;
}

export interface SlotQuery extends BookingRules, AvailabilityOptions {
  dateISO: string;
  stylistId: string | "any";
  durationMin: number;
  bookings: Booking[];
  stylists: Stylist[];
  /** When given, only stylists who can perform every service are considered. */
  serviceIds?: string[];
  services?: Service[];
  /** Current time. Defaults to the real clock. */
  now?: Date;
  /** Ignore this booking when checking conflicts (reschedule). */
  ignoreBookingId?: string;
}

/** Services a stylist is qualified to perform. */
export function canStylistPerform(
  stylistId: string,
  serviceIds: string[],
  services: Service[],
) {
  if (serviceIds.length === 0) return true;
  return serviceIds.every((id) => {
    const svc = services.find((s) => s.id === id);
    return Boolean(svc && svc.stylistIds.includes(stylistId));
  });
}

/** Stylists who can perform every chosen service. */
export function getEligibleStylists(
  serviceIds: string[],
  stylists: Stylist[],
  services: Service[],
) {
  return stylists.filter((s) => canStylistPerform(s.id, serviceIds, services));
}

/** Total duration of services plus optional add-ons, in minutes. */
export function totalDuration(
  serviceIds: string[],
  services: Service[],
  addOnIds: string[] = [],
  addOns: ServiceAddOn[] = [],
) {
  const serviceSum = serviceIds.reduce((sum, id) => {
    const svc = services.find((s) => s.id === id);
    return sum + (svc?.durationMin ?? 0);
  }, 0);
  const addOnSum = addOnIds.reduce((sum, id) => {
    const addOn = addOns.find((a) => a.id === id);
    return sum + (addOn?.durationMin ?? 0);
  }, 0);
  return serviceSum + addOnSum;
}

/** Total price of services plus optional add-ons. */
export function totalPrice(
  serviceIds: string[],
  services: Service[],
  addOnIds: string[] = [],
  addOns: ServiceAddOn[] = [],
) {
  const serviceSum = serviceIds.reduce((sum, id) => {
    const svc = services.find((s) => s.id === id);
    return sum + (svc?.priceFrom ?? 0);
  }, 0);
  const addOnSum = addOnIds.reduce((sum, id) => {
    const addOn = addOns.find((a) => a.id === id);
    return sum + (addOn?.price ?? 0);
  }, 0);
  return serviceSum + addOnSum;
}

/** Check that every add-on is compatible with at least one selected service. */
export function areAddOnsCompatible(
  serviceIds: string[],
  addOnIds: string[],
  addOns: ServiceAddOn[],
): { ok: true } | Failure {
  if (addOnIds.length === 0) return { ok: true };
  if (serviceIds.length === 0)
    return { ok: false, field: "addOn", reason: "Choose a service before adding extras." };
  for (const addOnId of addOnIds) {
    const addOn = addOns.find((a) => a.id === addOnId);
    if (!addOn) return { ok: false, field: "addOn", reason: "One of the extras is no longer available." };
    const allowed =
      addOn.appliesTo === "all" ||
      serviceIds.some((id) => (addOn.appliesTo as string[]).includes(id));
    if (!allowed)
      return {
        ok: false,
        field: "addOn",
        reason: `The ${addOn.name} extra is not available with this service.`,
      };
  }
  return { ok: true };
}

export function isStylistWorking(stylist: Stylist, dateISO: string) {
  const day = parseISODate(dateISO).getDay();
  return stylist.workDays.includes(day);
}

export function getSalonHours(
  dateISO: string,
  hours: Record<number, { open: number; close: number } | null> = salonHours,
) {
  const day = parseISODate(dateISO).getDay();
  return hours[day] ?? null;
}

/** Bookings that occupy a slot: pending requests and confirmed appointments. */
export function isBlockingStatus(status: Booking["status"]) {
  return status === "pending" || status === "confirmed";
}

export function isStylistOnLeave(stylistId: string, dateISO: string, leave: StylistLeave[] = []) {
  return leave.some((l) => l.stylistId === stylistId && l.dateISO === dateISO);
}

/** True when [startMin, endMin) overlaps one of the stylist's breaks that day. */
export function isDuringBreak(
  stylistId: string,
  dateISO: string,
  startMin: number,
  endMin: number,
  breaks: StylistBreak[] = stylistBreaks,
) {
  const day = parseISODate(dateISO).getDay();
  return breaks.some((b) => {
    if (b.stylistId !== stylistId || b.day !== day) return false;
    return intervalsOverlap(startMin, endMin, timeToMinutes(b.start), timeToMinutes(b.end));
  });
}

function isPastSlot(dateISO: string, time: string, now: Date) {
  const todayISO = toISODate(now);
  if (dateISO < todayISO) return true;
  if (dateISO > todayISO) return false;
  return timeToMinutes(time) <= now.getHours() * 60 + now.getMinutes() + 30;
}

export function bookingInterval(booking: Booking, buffer: number) {
  const start = timeToMinutes(booking.time);
  return { start: start - buffer, end: start + booking.durationMin + buffer };
}

/** True when a stylist has no confirmed booking overlapping the window. */
export function isStylistFree(
  stylistId: string,
  dateISO: string,
  startMin: number,
  endMin: number,
  bookings: Booking[],
  options: { bufferMinutes?: number; ignoreBookingId?: string } = {},
) {
  const buffer = options.bufferMinutes ?? DEFAULT_BUFFER;
  return !bookings.some((b) => {
    if (!isBlockingStatus(b.status)) return false;
    if (b.stylistId !== stylistId) return false;
    if (b.date !== dateISO) return false;
    if (options.ignoreBookingId && b.id === options.ignoreBookingId) return false;
    const other = bookingInterval(b, buffer);
    return intervalsOverlap(startMin, endMin, other.start, other.end);
  });
}

export interface ValidateAppointmentInput extends AvailabilityOptions {
  dateISO: string;
  time: string;
  stylistId: string;
  durationMin: number;
  bookings: Booking[];
  stylists: Stylist[];
  bufferMinutes?: number;
  ignoreBookingId?: string;
  now?: Date;
  /** When given, the stylist must be qualified for every service. */
  serviceIds?: string[];
  services?: Service[];
  addOnIds?: string[];
  addOns?: ServiceAddOn[];
}

/** Validate that a stylist can take a service block at a date and time. */
export function validateAppointment(
  input: ValidateAppointmentInput,
): { ok: true } | Failure {
  const { dateISO, time, stylistId, durationMin, bookings, stylists } = input;
  const now = input.now ?? new Date();
  const hours = getSalonHours(dateISO, input.hours);
  const stylist = stylists.find((s) => s.id === stylistId);
  const breaks = input.breaks ?? stylistBreaks;
  const leave = input.leave ?? [];

  if (!hours) return { ok: false, field: "date", reason: "The salon is closed on this day." };
  if (!stylist) return { ok: false, field: "stylist", reason: "Select a stylist." };
  if (durationMin <= 0)
    return { ok: false, field: "service", reason: "Select at least one service." };
  if (input.serviceIds && input.services) {
    if (input.serviceIds.length === 0)
      return { ok: false, field: "service", reason: "Select at least one service." };
    if (!canStylistPerform(stylistId, input.serviceIds, input.services))
      return {
        ok: false,
        field: "stylist",
        reason: `${stylist.name} does not offer this service.`,
      };
  }
  if (input.addOnIds && input.addOnIds.length > 0 && input.addOns && input.serviceIds) {
    const addOnCheck = areAddOnsCompatible(input.serviceIds, input.addOnIds, input.addOns);
    if (!addOnCheck.ok) return addOnCheck;
  }
  if (!isStylistWorking(stylist, dateISO))
    return { ok: false, field: "date", reason: `${stylist.name} does not work on this day.` };
  if (isStylistOnLeave(stylistId, dateISO, leave))
    return { ok: false, field: "date", reason: `${stylist.name} is away on this date.` };
  if (isPastSlot(dateISO, time, now))
    return { ok: false, field: "time", reason: "This time is in the past or too soon to book." };

  const start = timeToMinutes(time);
  const end = start + durationMin;
  if (start < hours.open || end > hours.close)
    return { ok: false, field: "time", reason: "This service does not fit inside opening hours." };
  if (isDuringBreak(stylistId, dateISO, start, end, breaks))
    return { ok: false, field: "time", reason: `This time falls inside ${stylist.name}'s break.` };

  const buffer = input.bufferMinutes ?? DEFAULT_BUFFER;
  if (
    !isStylistFree(stylistId, dateISO, start, end, bookings, {
      bufferMinutes: buffer,
      ignoreBookingId: input.ignoreBookingId,
    })
  )
    return { ok: false, field: "time", reason: `${stylist.name} is already booked at this time.` };

  return { ok: true };
}

/** A stylist is available for the window when working, not on leave, not on break, and free. */
function isStylistAvailableForSlot(
  stylist: Stylist,
  dateISO: string,
  startMin: number,
  endMin: number,
  query: SlotQuery,
  breaks: StylistBreak[],
  leave: StylistLeave[],
) {
  if (!isStylistWorking(stylist, dateISO)) return false;
  if (isStylistOnLeave(stylist.id, dateISO, leave)) return false;
  if (isDuringBreak(stylist.id, dateISO, startMin, endMin, breaks)) return false;
  if (query.serviceIds && query.services) {
    if (!canStylistPerform(stylist.id, query.serviceIds, query.services)) return false;
  }
  const buffer = query.bufferMinutes ?? DEFAULT_BUFFER;
  return isStylistFree(stylist.id, dateISO, startMin, endMin, query.bookings, {
    bufferMinutes: buffer,
    ignoreBookingId: query.ignoreBookingId,
  });
}

/**
 * Build the slot list for a date.
 * With `stylistId: "any"`, a slot is available when at least one eligible
 * stylist is free. The suggested stylist has the lightest load that day.
 * Slots respect opening hours, working days, breaks, leave, existing
 * appointments, buffers, service duration and (optionally) stylist skills.
 */
export function getAvailableSlots(query: SlotQuery): TimeSlot[] {
  const { dateISO, stylistId, durationMin, bookings, stylists } = query;
  const step = query.slotStepMinutes ?? DEFAULT_SLOT_STEP;
  const now = query.now ?? new Date();
  const hours = getSalonHours(dateISO, query.hours);
  const breaks = query.breaks ?? stylistBreaks;
  const leave = query.leave ?? [];

  if (!hours || durationMin <= 0) return [];
  if (dateISO < toISODate(now)) return [];

  let candidates =
    stylistId === "any"
      ? stylists.filter((s) => isStylistWorking(s, dateISO))
      : stylists.filter((s) => s.id === stylistId && isStylistWorking(s, dateISO));

  if (query.serviceIds && query.services) {
    candidates = candidates.filter((s) => canStylistPerform(s.id, query.serviceIds!, query.services!));
  }
  if (candidates.length === 0) return [];

  const load = new Map<string, number>();
  for (const s of candidates) {
    load.set(
      s.id,
      bookings.filter((b) => isBlockingStatus(b.status) && b.stylistId === s.id && b.date === dateISO)
        .length,
    );
  }
  // Stable, deterministic preference order: lightest load, then listed order.
  const ordered = [...candidates].sort(
    (a, b) => (load.get(a.id) ?? 0) - (load.get(b.id) ?? 0),
  );

  const slots: TimeSlot[] = [];
  for (let start = hours.open; start + durationMin <= hours.close; start += step) {
    const time = minutesToTime(start);
    if (isPastSlot(dateISO, time, now)) continue;
    const end = start + durationMin;
    const free = ordered.find((s) =>
      isStylistAvailableForSlot(s, dateISO, start, end, query, breaks, leave),
    );
    if (free) slots.push({ time, stylistId: free.id, available: true });
  }
  return slots;
}

/** True when the date has at least one bookable slot. */
export function hasAvailability(query: Omit<SlotQuery, "dateISO"> & { dateISO: string }) {
  return getAvailableSlots(query).length > 0;
}

/** The first bookable slot in the next `leadDays` days. */
export function findNextAvailable(input: {
  fromISO?: string;
  leadDays?: number;
  stylistId: string | "any";
  durationMin: number;
  bookings: Booking[];
  stylists: Stylist[];
  slotStepMinutes?: number;
  bufferMinutes?: number;
  now?: Date;
  serviceIds?: string[];
  services?: Service[];
  breaks?: StylistBreak[];
  leave?: StylistLeave[];
  hours?: Record<number, { open: number; close: number } | null>;
}): { dateISO: string; time: string; stylistId: string } | null {
  const now = input.now ?? new Date();
  const start = input.fromISO ? parseISODate(input.fromISO) : parseISODate(toISODate(now));
  const leadDays = input.leadDays ?? 45;
  for (let i = 0; i < leadDays; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dateISO = toISODate(d);
    const slots = getAvailableSlots({
      dateISO,
      stylistId: input.stylistId,
      durationMin: input.durationMin,
      bookings: input.bookings,
      stylists: input.stylists,
      slotStepMinutes: input.slotStepMinutes,
      bufferMinutes: input.bufferMinutes,
      now,
      serviceIds: input.serviceIds,
      services: input.services,
      breaks: input.breaks,
      leave: input.leave,
      hours: input.hours,
    });
    if (slots.length > 0) {
      return { dateISO, time: slots[0].time, stylistId: slots[0].stylistId };
    }
  }
  return null;
}

/** A confirmed booking for the same customer, stylist, date and time. */
export function findDuplicateBooking(
  bookings: Booking[],
  input: { email: string; stylistId: string; dateISO: string; time: string },
) {
  const email = input.email.trim().toLowerCase();
  return bookings.find(
    (b) =>
      isBlockingStatus(b.status) &&
      b.stylistId === input.stylistId &&
      b.date === input.dateISO &&
      b.time === input.time &&
      b.customer.email.trim().toLowerCase() === email,
  );
}

/** End time `HH:MM` of an appointment. */
export function endTime(time: string, durationMin: number) {
  return minutesToTime(timeToMinutes(time) + durationMin);
}

export interface BookingRequest {
  serviceIds: string[];
  addOnIds?: string[];
  stylistId: string;
  dateISO: string;
  time: string;
  notes?: string;
  customerEmail?: string;
  bookings: Booking[];
  stylists: Stylist[];
  services: Service[];
  addOns?: ServiceAddOn[];
  rules?: BookingRules;
  breaks?: StylistBreak[];
  leave?: StylistLeave[];
  hours?: Record<number, { open: number; close: number } | null>;
  ignoreBookingId?: string;
  now?: Date;
  /** Skip the same-customer duplicate check (admin edits). */
  skipDuplicateCheck?: boolean;
}

export interface BookingQuote {
  serviceIds: string[];
  addOnIds: string[];
  stylistId: string;
  dateISO: string;
  time: string;
  endTime: string;
  durationMin: number;
  totalPrice: number;
}

/**
 * Full business-rule check for a booking request. Returns the recalculated
 * duration, end time and price, or a friendly failure with a field name.
 * Used immediately before a booking is stored and again on reschedule.
 */
export function validateBookingRequest(input: BookingRequest): Success<BookingQuote> | Failure {
  const addOns = input.addOns ?? [];
  const addOnIds = input.addOnIds ?? [];
  const rules = input.rules ?? {};

  if (input.serviceIds.length === 0)
    return { ok: false, field: "service", reason: "Select at least one service." };

  for (const id of input.serviceIds) {
    if (!input.services.some((s) => s.id === id))
      return { ok: false, field: "service", reason: "One of the selected services is no longer available." };
  }

  const addOnCheck = areAddOnsCompatible(input.serviceIds, addOnIds, addOns);
  if (!addOnCheck.ok) return addOnCheck;

  const durationMin = totalDuration(input.serviceIds, input.services, addOnIds, addOns);
  const price = totalPrice(input.serviceIds, input.services, addOnIds, addOns);

  if (input.customerEmail && !input.ignoreBookingId && !input.skipDuplicateCheck) {
    const duplicate = findDuplicateBooking(input.bookings, {
      email: input.customerEmail,
      stylistId: input.stylistId,
      dateISO: input.dateISO,
      time: input.time,
    });
    if (duplicate)
      return {
        ok: false,
        field: "duplicate",
        reason: `You already have a booking at this time (${duplicate.reference}).`,
      };
  }

  const check = validateAppointment({
    dateISO: input.dateISO,
    time: input.time,
    stylistId: input.stylistId,
    durationMin,
    bookings: input.bookings,
    stylists: input.stylists,
    bufferMinutes: rules.bufferMinutes,
    ignoreBookingId: input.ignoreBookingId,
    now: input.now,
    serviceIds: input.serviceIds,
    services: input.services,
    addOnIds,
    addOns,
    breaks: input.breaks,
    leave: input.leave,
    hours: input.hours,
  });
  if (!check.ok) return check;

  return {
    ok: true,
    value: {
      serviceIds: input.serviceIds,
      addOnIds,
      stylistId: input.stylistId,
      dateISO: input.dateISO,
      time: input.time,
      endTime: endTime(input.time, durationMin),
      durationMin,
      totalPrice: price,
    },
  };
}

/** Six letters/digits, e.g. MS-7K2Q9A */
export function createReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  const values = new Uint8Array(6);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(values);
  } else {
    for (let i = 0; i < values.length; i++) values[i] = Math.floor(Math.random() * 256);
  }
  for (const v of values) out += chars[v % chars.length];
  return `MS-${out}`;
}

export function createId(prefix: string) {
  const rand =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${rand}`;
}

/**
 * Build a list of dates for the booking calendar starting from `from`.
 */
export function buildDateRange(from: Date, days: number) {
  const out: string[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(from);
    d.setDate(from.getDate() + i);
    out.push(toISODate(d));
  }
  return out;
}

/** Dates in the lead window where a stylist (or any eligible stylist) can take the service. */
export function getAvailableDates(
  query: Omit<SlotQuery, "dateISO"> & { leadDays?: number; fromISO?: string },
): string[] {
  const now = query.now ?? new Date();
  const start = query.fromISO ? parseISODate(query.fromISO) : parseISODate(toISODate(now));
  const days = query.leadDays ?? 45;
  const out: string[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dateISO = toISODate(d);
    if (getAvailableSlots({ ...query, dateISO, now }).length > 0) out.push(dateISO);
  }
  return out;
}
