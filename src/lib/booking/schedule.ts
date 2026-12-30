import type { StylistBreak, StylistLeave } from "@/lib/types";
import { addDays, toISODate } from "@/lib/utils";

/** Salon opening hours as minutes from midnight. 0 = Sunday … 6 = Saturday. */
export const salonHours: Record<number, { open: number; close: number } | null> = {
  0: null,
  1: null,
  2: { open: 9 * 60, close: 19 * 60 },
  3: { open: 9 * 60, close: 19 * 60 },
  4: { open: 9 * 60, close: 19 * 60 },
  5: { open: 9 * 60, close: 19 * 60 },
  6: { open: 9 * 60, close: 17 * 60 },
};

export const DEFAULT_SLOT_STEP = 30;
export const DEFAULT_BUFFER = 15;
export const DEFAULT_LEAD_DAYS = 45;

/**
 * Weekly unpaid breaks. A break blocks any appointment that overlaps it.
 * 0 = Sunday … 6 = Saturday. Sample rota for the demo.
 */
export const stylistBreaks: StylistBreak[] = [
  { stylistId: "sty-elise", day: 2, start: "13:00", end: "14:00" },
  { stylistId: "sty-elise", day: 3, start: "13:00", end: "14:00" },
  { stylistId: "sty-elise", day: 4, start: "13:00", end: "14:00" },
  { stylistId: "sty-elise", day: 5, start: "13:00", end: "14:00" },
  { stylistId: "sty-elise", day: 6, start: "12:30", end: "13:15" },
  { stylistId: "sty-theo", day: 2, start: "12:30", end: "13:30" },
  { stylistId: "sty-theo", day: 3, start: "12:30", end: "13:30" },
  { stylistId: "sty-theo", day: 4, start: "12:30", end: "13:30" },
  { stylistId: "sty-theo", day: 5, start: "12:30", end: "13:30" },
  { stylistId: "sty-theo", day: 6, start: "12:30", end: "13:30" },
  { stylistId: "sty-amara", day: 2, start: "13:00", end: "13:45" },
  { stylistId: "sty-amara", day: 3, start: "13:00", end: "13:45" },
  { stylistId: "sty-amara", day: 4, start: "13:00", end: "13:45" },
  { stylistId: "sty-amara", day: 5, start: "13:00", end: "13:45" },
  { stylistId: "sty-amara", day: 6, start: "13:00", end: "13:45" },
  { stylistId: "sty-julien", day: 2, start: "12:00", end: "13:00" },
  { stylistId: "sty-julien", day: 3, start: "12:00", end: "13:00" },
  { stylistId: "sty-julien", day: 4, start: "12:00", end: "13:00" },
  { stylistId: "sty-julien", day: 5, start: "12:00", end: "13:00" },
  { stylistId: "sty-sofia", day: 3, start: "14:00", end: "15:00" },
  { stylistId: "sty-sofia", day: 4, start: "14:00", end: "15:00" },
  { stylistId: "sty-sofia", day: 5, start: "14:00", end: "15:00" },
  { stylistId: "sty-sofia", day: 6, start: "13:30", end: "14:30" },
];

/**
 * Dated leave for the demo, relative to today so the calendar always shows a
 * few days out of action. Deterministic for a given `today`.
 */
export function createStylistLeave(today: Date): StylistLeave[] {
  const on = (offset: number) => toISODate(addDays(today, offset));
  return [
    { stylistId: "sty-elise", dateISO: on(6) },
    { stylistId: "sty-elise", dateISO: on(7) },
    { stylistId: "sty-theo", dateISO: on(3) },
    { stylistId: "sty-amara", dateISO: on(8) },
    { stylistId: "sty-julien", dateISO: on(4) },
    { stylistId: "sty-sofia", dateISO: on(5) },
  ];
}

export function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function minutesToTime(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function intervalsOverlap(
  aStart: number,
  aEnd: number,
  bStart: number,
  bEnd: number,
) {
  return aStart < bEnd && bStart < aEnd;
}
