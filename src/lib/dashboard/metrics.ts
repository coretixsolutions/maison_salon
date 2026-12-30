import type { Booking, DemoData, Service, Stylist } from "@/lib/types";
import { addDays, parseISODate, toISODate } from "@/lib/utils";
import { timeToMinutes } from "@/lib/booking/schedule";

/**
 * Dashboard metrics. Pure functions over the demo store — every figure comes
 * from the same bookings, services and stylists the public booking engine uses.
 * Nothing here is hardcoded or fetched.
 */

export function todayISO(now: Date) {
  return toISODate(now);
}

function occupiesSlot(b: Booking) {
  return b.status === "pending" || b.status === "confirmed";
}

/** Revenue counts completed and confirmed appointments; never cancelled or pending. */
function isRevenue(b: Booking) {
  return b.status === "confirmed" || b.status === "completed";
}

function serviceName(services: Service[], id: string) {
  return services.find((s) => s.id === id)?.name ?? "Removed service";
}

function stylistName(stylists: Stylist[], id: string) {
  return stylists.find((s) => s.id === id)?.name ?? "Removed stylist";
}

export interface KpiSummary {
  label: string;
  value: string;
  hint: string;
  delta?: { value: number; label: string } | null;
}

export interface TrendPoint {
  label: string;
  revenue: number;
  appointments: number;
}

export interface StylistPerformance {
  stylistId: string;
  name: string;
  role: string;
  appointments: number;
  completed: number;
  revenue: number;
  /** Booked minutes ÷ available minutes in the window, 0–100. */
  utilization: number;
}

export interface ServicePopularity {
  serviceId: string;
  name: string;
  bookings: number;
  revenue: number;
}

export interface OverviewMetrics {
  total: number;
  today: number;
  upcoming: number;
  completed: number;
  cancelled: number;
  pending: number;
  revenue: number;
  avgValue: number;
  cancellationRate: number;
  completionRate: number;
  returnRate: number;
  activeCustomers: number;
  revenueTrend: TrendPoint[];
  popularServices: ServicePopularity[];
  stylistPerformance: StylistPerformance[];
  upcomingList: Booking[];
  recentActivity: Booking[];
  todayList: Booking[];
}

/** Available working minutes for one stylist on one date under the salon schedule. */
export function availableMinutesForDay(
  data: DemoData,
  stylist: Stylist,
  dateISO: string,
): number {
  const day = parseISODate(dateISO).getDay();
  if (!stylist.workDays.includes(day)) return 0;
  if ((stylist.active ?? true) === false) return 0;
  const hours = data.availability.salonHours[day];
  if (!hours) return 0;
  let mins = hours.close - hours.open;
  for (const b of data.availability.breaks) {
    if (b.stylistId !== stylist.id || b.day !== day) continue;
    const start = Math.max(hours.open, timeToMinutes(b.start));
    const end = Math.min(hours.close, timeToMinutes(b.end));
    if (end > start) mins -= end - start;
  }
  return Math.max(0, mins);
}

/** Utilisation over the `days` days ending today (inclusive). */
export function stylistUtilization(data: DemoData, days: number, now: Date) {
  const end = todayISO(now);
  const start = toISODate(addDays(now, -(days - 1)));
  return data.stylists.map((stylist) => {
    let available = 0;
    for (let i = 0; i < days; i++) {
      available += availableMinutesForDay(data, stylist, toISODate(addDays(now, -(days - 1) + i)));
    }
    const mine = data.bookings.filter(
      (b) =>
        b.stylistId === stylist.id &&
        b.status !== "cancelled" &&
        b.date >= start &&
        b.date <= end,
    );
    const booked = mine.reduce((sum, b) => sum + b.durationMin, 0);
    const revenue = mine.filter(isRevenue).reduce((sum, b) => sum + b.totalPrice, 0);
    const completed = mine.filter((b) => b.status === "completed").length;
    return {
      stylistId: stylist.id,
      name: stylist.name,
      role: stylist.role,
      appointments: mine.length,
      completed,
      revenue,
      utilization: available > 0 ? Math.min(100, Math.round((booked / available) * 100)) : 0,
      bookedMinutes: booked,
      availableMinutes: available,
    };
  });
}

/** Last `weeks` Monday-based weeks of revenue and appointment volume. */
export function weeklyTrend(data: DemoData, weeks: number, now: Date): TrendPoint[] {
  const today = parseISODate(todayISO(now));
  const dow = (today.getDay() + 6) % 7; // Monday = 0
  const thisMonday = addDays(today, -dow);
  const points: TrendPoint[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const start = addDays(thisMonday, -7 * i);
    const end = addDays(start, 6);
    const startISO = toISODate(start);
    const endISO = toISODate(end);
    const inWeek = data.bookings.filter(
      (b) => b.date >= startISO && b.date <= endISO && b.status !== "cancelled" && b.status !== "pending",
    );
    points.push({
      label: `${start.getDate()} ${start.toLocaleString("en-GB", { month: "short" })}`,
      revenue: inWeek.reduce((sum, b) => sum + b.totalPrice, 0),
      appointments: inWeek.length,
    });
  }
  return points;
}

/** Daily trend for short ranges, weekly buckets for longer ranges. */
export function trendForRange(data: DemoData, days: number, now: Date): TrendPoint[] {
  if (days > 14) {
    const weeks = Math.max(2, Math.ceil(days / 7));
    return weeklyTrend(data, weeks, now);
  }
  const points: TrendPoint[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(now, -i);
    const iso = toISODate(d);
    const inDay = data.bookings.filter(
      (b) => b.date === iso && b.status !== "cancelled" && b.status !== "pending",
    );
    points.push({
      label: `${d.getDate()} ${d.toLocaleString("en-GB", { month: "short" })}`,
      revenue: inDay.reduce((sum, b) => sum + b.totalPrice, 0),
      appointments: inDay.length,
    });
  }
  return points;
}

export function popularServices(data: DemoData, filter?: (b: Booking) => boolean): ServicePopularity[] {
  const map = new Map<string, ServicePopularity>();
  for (const b of data.bookings) {
    if (b.status === "cancelled" || b.status === "pending") continue;
    if (filter && !filter(b)) continue;
    // Revenue is attributed to the first (main) service; every service is counted.
    b.serviceIds.forEach((id, index) => {
      const entry = map.get(id) ?? {
        serviceId: id,
        name: serviceName(data.services, id),
        bookings: 0,
        revenue: 0,
      };
      entry.bookings += 1;
      if (index === 0) entry.revenue += b.totalPrice;
      map.set(id, entry);
    });
  }
  return [...map.values()].sort((a, b) => b.bookings - a.bookings || b.revenue - a.revenue);
}

export function getOverviewMetrics(data: DemoData, now: Date): OverviewMetrics {
  const today = todayISO(now);
  const { bookings } = data;
  const billable = bookings.filter(isRevenue);
  const revenue = billable.reduce((sum, b) => sum + b.totalPrice, 0);
  const completed = bookings.filter((b) => b.status === "completed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");
  const pending = bookings.filter((b) => b.status === "pending");
  const upcoming = bookings
    .filter((b) => occupiesSlot(b) && b.date >= today)
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  const todayList = bookings
    .filter((b) => b.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));
  const recentActivity = [...bookings]
    .sort((a, b) => (b.createdAt + b.id).localeCompare(a.createdAt + a.id))
    .slice(0, 6);

  const nonCancelled = bookings.filter((b) => b.status !== "cancelled");
  const customerEmails = new Set(nonCancelled.map((b) => b.customer.email.toLowerCase()));
  const visitCounts = new Map<string, number>();
  for (const b of nonCancelled) {
    const key = b.customer.email.toLowerCase();
    visitCounts.set(key, (visitCounts.get(key) ?? 0) + 1);
  }
  const returning = [...visitCounts.values()].filter((n) => n >= 2).length;

  const performance = stylistUtilization(data, 28, now).map(
    ({ stylistId, name, role, appointments, completed: done, revenue: rev, utilization }) => ({
      stylistId,
      name,
      role,
      appointments,
      completed: done,
      revenue: rev,
      utilization,
    }),
  );

  return {
    total: bookings.length,
    today: todayList.filter(occupiesSlot).length,
    upcoming: upcoming.length,
    completed: completed.length,
    cancelled: cancelled.length,
    pending: pending.length,
    revenue,
    avgValue: billable.length > 0 ? Math.round(revenue / billable.length) : 0,
    cancellationRate: bookings.length > 0 ? Math.round((cancelled.length / bookings.length) * 100) : 0,
    completionRate: bookings.length > 0 ? Math.round((completed.length / bookings.length) * 100) : 0,
    returnRate: customerEmails.size > 0 ? Math.round((returning / customerEmails.size) * 100) : 0,
    activeCustomers: customerEmails.size,
    revenueTrend: weeklyTrend(data, 8, now),
    popularServices: popularServices(data).slice(0, 6),
    stylistPerformance: performance.sort((a, b) => b.revenue - a.revenue),
    upcomingList: upcoming.slice(0, 6),
    recentActivity,
    todayList,
  };
}

export interface RangeAnalytics {
  days: number;
  revenue: number;
  prevRevenue: number;
  revenueDelta: number;
  appointments: number;
  prevAppointments: number;
  appointmentsDelta: number;
  avgValue: number;
  cancellationRate: number;
  completionRate: number;
  returnRate: number;
  newCustomers: number;
  trend: TrendPoint[];
  services: ServicePopularity[];
  stylists: StylistPerformance[];
  statusSplit: Array<{ status: string; count: number }>;
}

export function getRangeAnalytics(data: DemoData, days: number, now: Date): RangeAnalytics {
  const end = parseISODate(todayISO(now));
  const start = addDays(end, -(days - 1));
  const prevEnd = addDays(start, -1);
  const prevStart = addDays(prevEnd, -(days - 1));
  const inRange = (b: Booking, a: Date, z: Date) => {
    const iso = b.date;
    return iso >= toISODate(a) && iso <= toISODate(z);
  };
  const current = data.bookings.filter((b) => inRange(b, start, end));
  const previous = data.bookings.filter((b) => inRange(b, prevStart, prevEnd));

  const revenueOf = (list: Booking[]) =>
    list.filter(isRevenue).reduce((sum, b) => sum + b.totalPrice, 0);
  const revenue = revenueOf(current);
  const prevRevenue = revenueOf(previous);
  const countActive = (list: Booking[]) => list.filter((b) => b.status !== "cancelled").length;
  const appointments = countActive(current);
  const prevAppointments = countActive(previous);

  const billable = current.filter(isRevenue);
  const cancelled = current.filter((b) => b.status === "cancelled");
  const completed = current.filter((b) => b.status === "completed");

  const nonCancelled = current.filter((b) => b.status !== "cancelled");
  const counts = new Map<string, number>();
  for (const b of nonCancelled) {
    const key = b.customer.email.toLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const returning = [...counts.values()].filter((n) => n >= 2).length;
  const firstTime = [...counts.keys()].filter((email) => {
    const earlier = data.bookings.some(
      (b) => b.customer.email.toLowerCase() === email && b.status !== "cancelled" && b.date < toISODate(start),
    );
    return !earlier;
  }).length;

  const stylists = stylistUtilization(data, Math.min(days, 60), now)
    .filter((s) => s.appointments > 0 || s.bookedMinutes > 0)
    .map(({ stylistId, name, role, appointments: count, completed: done, revenue: rev, utilization }) => ({
      stylistId,
      name,
      role,
      appointments: count,
      completed: done,
      revenue: rev,
      utilization,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  const statuses = ["pending", "confirmed", "completed", "cancelled"] as const;

  return {
    days,
    revenue,
    prevRevenue,
    revenueDelta: prevRevenue > 0 ? Math.round(((revenue - prevRevenue) / prevRevenue) * 100) : 0,
    appointments,
    prevAppointments,
    appointmentsDelta:
      prevAppointments > 0 ? Math.round(((appointments - prevAppointments) / prevAppointments) * 100) : 0,
    avgValue: billable.length > 0 ? Math.round(revenue / billable.length) : 0,
    cancellationRate: current.length > 0 ? Math.round((cancelled.length / current.length) * 100) : 0,
    completionRate: current.length > 0 ? Math.round((completed.length / current.length) * 100) : 0,
    returnRate: counts.size > 0 ? Math.round((returning / counts.size) * 100) : 0,
    newCustomers: firstTime,
    trend: trendForRange(data, days, now),
    services: popularServices(data, (b) => inRange(b, start, end)),
    stylists,
    statusSplit: statuses.map((status) => ({
      status,
      count: current.filter((b) => b.status === status).length,
    })),
  };
}

/** Aggregate per-customer stats used by the customers page. */
export function customerStats(data: DemoData, email: string) {
  const key = email.toLowerCase();
  const mine = data.bookings
    .filter((b) => b.customer.email.toLowerCase() === key)
    .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  const revenue = mine.filter(isRevenue).reduce((sum, b) => sum + b.totalPrice, 0);
  const last = mine.find((b) => b.status !== "cancelled");
  const next = [...mine]
    .reverse()
    .find((b) => occupiesSlot(b) && b.date >= toISODate(new Date()));
  return {
    bookings: mine,
    visits: mine.filter((b) => b.status !== "cancelled").length,
    spend: revenue,
    lastDate: last?.date ?? null,
    nextDate: next?.date ?? null,
    stylistIds: [...new Set(mine.map((b) => b.stylistId))],
  };
}

export { serviceName, stylistName };
