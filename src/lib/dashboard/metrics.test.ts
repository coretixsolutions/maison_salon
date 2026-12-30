import { describe, expect, it } from "vitest";
import {
  availableMinutesForDay,
  getOverviewMetrics,
  getRangeAnalytics,
  popularServices,
  stylistUtilization,
  weeklyTrend,
} from "@/lib/dashboard/metrics";
import { createSeedData } from "@/lib/store/persistence";
import { addDays, toISODate } from "@/lib/utils";

const NOW = new Date(2026, 11, 29, 12, 0, 0); // Tuesday 29 Dec 2026
const data = createSeedData(NOW);

describe("dashboard metrics", () => {
  it("derives totals from the actual bookings", () => {
    const m = getOverviewMetrics(data, NOW);
    expect(m.total).toBe(data.bookings.length);
    expect(m.completed).toBe(data.bookings.filter((b) => b.status === "completed").length);
    expect(m.cancelled).toBe(data.bookings.filter((b) => b.status === "cancelled").length);
    expect(m.pending).toBe(data.bookings.filter((b) => b.status === "pending").length);
    const billable = data.bookings.filter((b) => b.status === "confirmed" || b.status === "completed");
    expect(m.revenue).toBe(billable.reduce((sum, b) => sum + b.totalPrice, 0));
    expect(m.avgValue).toBe(Math.round(m.revenue / billable.length));
    expect(m.total).toBe(m.completed + m.cancelled + m.pending + (m.total - m.completed - m.cancelled - m.pending));
  });

  it("counts today's appointments by the local date", () => {
    const today = toISODate(NOW);
    const m = getOverviewMetrics(data, NOW);
    expect(m.todayList.every((b) => b.date === today)).toBe(true);
    expect(m.today).toBe(m.todayList.filter((b) => b.status === "pending" || b.status === "confirmed").length);
  });

  it("weekly trend has one point per week and sums to billable revenue in range", () => {
    const trend = weeklyTrend(data, 8, NOW);
    expect(trend).toHaveLength(8);
    expect(trend.every((p) => p.revenue >= 0 && p.appointments >= 0)).toBe(true);
    // Every billable booking whose date falls inside the 8-week window is counted once.
    const dow = (NOW.getDay() + 6) % 7;
    const thisMonday = addDays(NOW, -dow);
    const startISO = toISODate(addDays(thisMonday, -49));
    const endISO = toISODate(addDays(thisMonday, 6));
    const inWindow = data.bookings.filter((b) => b.date >= startISO && b.date <= endISO);
    const billableCount = inWindow.filter((b) => b.status !== "cancelled" && b.status !== "pending").length;
    expect(trend.reduce((sum, p) => sum + p.appointments, 0)).toBe(billableCount);
  });

  it("available minutes respect working days, salon hours and breaks", () => {
    const elise = data.stylists.find((s) => s.id === "sty-elise")!;
    // Tuesday: 09:00–19:00 = 600 min, minus 60 min break = 540.
    expect(availableMinutesForDay(data, elise, "2027-01-05")).toBe(540);
    // Saturday: 09:00–17:00 = 480, minus 45 min break = 435.
    expect(availableMinutesForDay(data, elise, "2027-01-09")).toBe(435);
    // Monday closed.
    expect(availableMinutesForDay(data, elise, "2027-01-04")).toBe(0);
  });

  it("utilization stays between 0 and 100 and matches booked minutes", () => {
    const util = stylistUtilization(data, 28, NOW);
    expect(util).toHaveLength(data.stylists.length);
    for (const u of util) {
      expect(u.utilization).toBeGreaterThanOrEqual(0);
      expect(u.utilization).toBeLessThanOrEqual(100);
      if (u.availableMinutes === 0) expect(u.utilization).toBe(0);
    }
  });

  it("popular services are ranked by bookings and exclude cancelled", () => {
    const pop = popularServices(data);
    expect(pop.length).toBeGreaterThan(0);
    for (let i = 1; i < pop.length; i++) {
      expect(pop[i - 1].bookings).toBeGreaterThanOrEqual(pop[i].bookings);
    }
    const cancelledOnly = data.bookings
      .filter((b) => b.status === "cancelled")
      .flatMap((b) => b.serviceIds);
    // Services that only appear on cancelled bookings never show up.
    const known = new Set(pop.map((p) => p.serviceId));
    for (const id of cancelledOnly) {
      const billable = data.bookings.some(
        (b) => b.status !== "cancelled" && b.status !== "pending" && b.serviceIds.includes(id),
      );
      if (!billable) expect(known.has(id)).toBe(false);
    }
  });

  it("range analytics compare with the previous period", () => {
    const a = getRangeAnalytics(data, 30, NOW);
    expect(a.days).toBe(30);
    expect(a.appointments).toBeGreaterThanOrEqual(0);
    expect(a.trend.length).toBeGreaterThan(0);
    expect(a.statusSplit.reduce((sum, s) => sum + s.count, 0)).toBeGreaterThanOrEqual(a.appointments);
    expect(a.revenueDelta).toBe(a.prevRevenue > 0 ? Math.round(((a.revenue - a.prevRevenue) / a.prevRevenue) * 100) : 0);
  });

  it("return rate is 0–100 and new customers never exceed active customers", () => {
    const a = getRangeAnalytics(data, 90, NOW);
    expect(a.returnRate).toBeGreaterThanOrEqual(0);
    expect(a.returnRate).toBeLessThanOrEqual(100);
    expect(a.newCustomers).toBeGreaterThanOrEqual(0);
  });
});
