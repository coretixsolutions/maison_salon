"use client";

import { useMemo, useState } from "react";
import { PageHeader, Panel } from "@/components/dashboard/ui";
import { useDemo } from "@/lib/store/demo-store";
import { getRangeAnalytics } from "@/lib/dashboard/metrics";
import { RevenueAreaChart, TrendLineChart, HorizontalBars, StatusDonut, UtilizationBars } from "@/components/dashboard/charts";
import { formatPrice } from "@/lib/utils";

const RANGES = [
  { label: "7 days", days: 7 },
  { label: "30 days", days: 30 },
  { label: "90 days", days: 90 },
];

export function AnalyticsView() {
  const { data } = useDemo();
  const [days, setDays] = useState(30);
  const mountedNow = useMemo(() => new Date(), []);
  const a = useMemo(() => getRangeAnalytics(data, days, mountedNow), [data, days, mountedNow]);

  const statusColors: Record<string, string> = {
    pending: "#ad916b",
    confirmed: "#3f6b4f",
    completed: "#493a30",
    cancelled: "#9a3324",
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics"
        description="All figures derive from the local demo bookings. Choose a date range."
        actions={
          <div className="flex gap-2">
            {RANGES.map((r) => (
              <button
                key={r.days}
                type="button"
                onClick={() => setDays(r.days)}
                className={`rounded-pill border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] ${days === r.days ? "border-obsidian bg-obsidian text-ivory" : "border-line-strong text-ink-soft hover:border-espresso"}`}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Sample revenue" value={formatPrice(a.revenue)} hint={`${a.revenueDelta >= 0 ? "+" : ""}${a.revenueDelta}% vs previous`} />
        <Kpi label="Appointments" value={String(a.appointments)} hint={`${a.appointmentsDelta >= 0 ? "+" : ""}${a.appointmentsDelta}% vs previous`} />
        <Kpi label="Average value" value={formatPrice(a.avgValue)} hint="per billable appointment" />
        <Kpi label="New customers" value={String(a.newCustomers)} hint={`${a.returnRate}% return rate`} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Kpi label="Cancellation rate" value={`${a.cancellationRate}%`} hint={`${a.statusSplit.find((s) => s.status === "cancelled")?.count ?? 0} cancelled`} />
        <Kpi label="Completion rate" value={`${a.completionRate}%`} hint={`${a.statusSplit.find((s) => s.status === "completed")?.count ?? 0} completed`} />
        <Kpi label="Period" value={`${a.days} days`} hint="rolling window" />
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <Panel title="Revenue & appointment trend" description="Revenue (line) and appointments (bars) over the period." className="xl:col-span-8">
          <RevenueAreaChart data={a.trend} label="Revenue trend" height={260} />
          <div className="mt-4">
            <TrendLineChart data={a.trend.map((t) => ({ label: t.label, value: t.appointments }))} name="appointments" label="Appointments trend" height={160} />
          </div>
        </Panel>
        <Panel title="Status split" description="Appointments in the period." className="xl:col-span-4">
          <StatusDonut
            data={a.statusSplit.map((s) => ({ name: s.status, value: s.count, color: statusColors[s.status] }))}
            label="Appointment status split"
          />
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <Panel title="Service popularity" description="Appointments per service in the period." className="xl:col-span-6">
          <HorizontalBars data={a.services.slice(0, 8).map((s) => ({ label: s.name, value: s.bookings }))} label="Service popularity" height={280} />
        </Panel>
        <Panel title="Stylist performance" description="Utilisation and sample revenue." className="xl:col-span-6">
          <UtilizationBars data={a.stylists.map((s) => ({ name: s.name, utilization: s.utilization, revenue: s.revenue, appointments: s.appointments }))} label="Stylist performance" />
        </Panel>
      </div>
    </div>
  );
}

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-md border border-line bg-surface p-5 shadow-[var(--shadow-soft)]">
      <p className="eyebrow text-[10px] text-gold-ink">{label}</p>
      <p className="mt-2 font-display text-2xl font-medium leading-none text-ink">{value}</p>
      <p className="mt-2 text-xs text-ink-muted">{hint}</p>
    </div>
  );
}
