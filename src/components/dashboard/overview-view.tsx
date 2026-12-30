"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CalendarDays,
  CircleDollarSign,
  Clock,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Panel, PageHeader, StatusBadge, DemoNote } from "@/components/dashboard/ui";
import { RevenueAreaChart, HorizontalBars, UtilizationBars } from "@/components/dashboard/charts";
import { useDemo } from "@/lib/store/demo-store";
import { getOverviewMetrics } from "@/lib/dashboard/metrics";
import { ROLE_INFO } from "@/lib/dashboard/roles";
import { useMounted } from "@/hooks/use-safe-motion";
import { formatLongDate, formatPrice, formatShortDate } from "@/lib/utils";

export function OverviewView() {
  const { data, role, hydrated } = useDemo();
  const mounted = useMounted();
  const now = useMemo(() => (mounted ? new Date() : new Date(2026, 11, 29, 12, 0, 0)), [mounted]);
  const m = useMemo(() => getOverviewMetrics(data, now), [data, now]);

  const serviceName = (id: string) => data.services.find((s) => s.id === id)?.name ?? "Removed service";
  const stylistName = (id: string) => data.stylists.find((s) => s.id === id)?.name ?? "Removed stylist";
  const today = formatLongDate(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`);

  const openDays = Object.entries(data.availability.salonHours).filter(([, h]) => h !== null).length;
  const upcomingLeave = data.availability.leave.filter((l) => l.dateISO >= `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`);
  const activeStylists = data.stylists.filter((s) => s.active !== false).length;

  if (!mounted || !hydrated) {
    return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-28 animate-pulse rounded-md bg-champagne/60" />)}</div>;
  }

  const kpis = [
    { label: "Today", value: String(m.today), hint: today, icon: CalendarDays, href: `/dashboard/calendar` },
    { label: "Upcoming", value: String(m.upcoming), hint: "pending + confirmed ahead", icon: CalendarCheck, href: "/dashboard/appointments?status=confirmed" },
    { label: "Sample revenue", value: formatPrice(m.revenue), hint: "confirmed + completed bookings", icon: CircleDollarSign, href: "/dashboard/analytics" },
    { label: "Average value", value: formatPrice(m.avgValue), hint: "per billable appointment", icon: TrendingUp, href: "/dashboard/analytics" },
  ];
  const secondary = [
    { label: "Total appointments", value: m.total, hint: `${m.completed} completed` },
    { label: "Completed", value: m.completed, hint: `${m.completionRate}% completion rate` },
    { label: "Cancelled", value: m.cancelled, hint: `${m.cancellationRate}% cancellation rate` },
    { label: "Pending", value: m.pending, hint: "awaiting confirmation" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={`${ROLE_INFO[role ?? "owner"].label} view`}
        title={`Good ${now.getHours() < 12 ? "morning" : now.getHours() < 18 ? "afternoon" : "evening"}, ${ROLE_INFO[role ?? "owner"].name.split(" ")[0]}.`}
        description="A live summary of the fictional atelier. Every figure is calculated from the bookings, services and stylists stored in this browser."
        actions={
          <>
            <ButtonLink href="/dashboard/appointments?new=1" size="sm" iconLeft={<Plus aria-hidden="true" className="size-3.5" />}>
              New appointment
            </ButtonLink>
            <ButtonLink href="/dashboard/calendar" size="sm" variant="secondary" iconRight={<ArrowRight aria-hidden="true" className="size-3.5" />}>
              Open calendar
            </ButtonLink>
          </>
        }
      />

      <DemoNote>
        Demonstration console · all names, bookings and amounts are fictional sample data stored only in
        this browser. Figures update live as you change records.
      </DemoNote>

      {/* Primary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Link
              key={k.label}
              href={k.href}
              className="group rounded-md border border-line bg-surface p-5 shadow-[var(--shadow-soft)] transition-colors hover:border-gold/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="eyebrow text-[10px] text-gold-ink">{k.label}</p>
                <Icon aria-hidden="true" className="size-4 text-gold-ink" />
              </div>
              <p className="mt-2 font-display text-[2.1rem] font-medium leading-none text-ink">{k.value}</p>
              <p className="mt-2 text-xs text-ink-muted">{k.hint}</p>
            </Link>
          );
        })}
      </div>

      {/* Secondary totals */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {secondary.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-3 rounded-md border border-line bg-surface/70 px-4 py-3">
            <div>
              <p className="text-xs font-medium text-ink-soft">{s.label}</p>
              <p className="text-[11px] text-ink-muted">{s.hint}</p>
            </div>
            <p className="font-display text-2xl leading-none text-ink">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* Revenue trend */}
        <Panel
          title="Revenue trend"
          description="Sample revenue from confirmed and completed appointments, last 8 weeks."
          className="xl:col-span-8"
          actions={<Link href="/dashboard/analytics" className="inline-flex items-center gap-1 text-xs font-medium text-espresso underline decoration-gold/70 underline-offset-4 hover:decoration-gold">Analytics <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>}
        >
          <RevenueAreaChart data={m.revenueTrend} label="Sample revenue by week for the last 8 weeks" />
        </Panel>

        {/* Today */}
        <Panel
          title="Today’s schedule"
          description={today}
          className="xl:col-span-4"
          actions={<Link href="/dashboard/calendar" className="text-xs font-medium text-espresso underline decoration-gold/70 underline-offset-4 hover:decoration-gold">Calendar</Link>}
        >
          {m.todayList.length === 0 ? (
            <p className="rounded-sm border border-dashed border-line-strong px-4 py-8 text-center text-sm text-ink-soft">
              No appointments today. {openDays === 0 ? "The salon is closed." : "Enjoy the quiet."}
            </p>
          ) : (
            <ul className="flex flex-col divide-y divide-line">
              {m.todayList.map((b) => (
                <li key={b.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="w-12 shrink-0 font-display text-lg leading-tight text-ink">{b.time}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{b.customer.name}</p>
                    <p className="truncate text-xs text-ink-soft">
                      {b.serviceIds.map(serviceName).join(" + ")} · {stylistName(b.stylistId)}
                    </p>
                  </div>
                  <StatusBadge status={b.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* Popular services */}
        <Panel title="Popular services" description="Appointments per service (cancelled and pending excluded)." className="xl:col-span-4">
          {m.popularServices.length === 0 ? (
            <p className="py-6 text-center text-sm text-ink-muted">No service data yet.</p>
          ) : (
            <HorizontalBars
              data={m.popularServices.slice(0, 6).map((s) => ({ label: s.name, value: s.bookings }))}
              label="Most booked services"
              height={260}
            />
          )}
        </Panel>

        {/* Upcoming appointments */}
        <Panel
          title="Upcoming appointments"
          description="Next visits, sorted by date and time."
          className="xl:col-span-5"
          actions={<Link href="/dashboard/appointments" className="text-xs font-medium text-espresso underline decoration-gold/70 underline-offset-4 hover:decoration-gold">View all</Link>}
        >
          {m.upcomingList.length === 0 ? (
            <p className="rounded-sm border border-dashed border-line-strong px-4 py-8 text-center text-sm text-ink-soft">
              No upcoming appointments. Create one from the Appointments page.
            </p>
          ) : (
            <ul className="flex flex-col divide-y divide-line">
              {m.upcomingList.map((b) => (
                <li key={b.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                  <span className="w-20 shrink-0 text-xs text-ink-muted">{formatShortDate(b.date)} · {b.time}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{b.customer.name}</p>
                    <p className="truncate text-xs text-ink-soft">{b.serviceIds.map(serviceName).join(" + ")} · {stylistName(b.stylistId)}</p>
                  </div>
                  <StatusBadge status={b.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Availability summary */}
        <Panel title="Availability summary" description="Current rules in the booking engine." className="xl:col-span-3">
          <dl className="flex flex-col gap-4 text-sm">
            <div>
              <dt className="eyebrow text-[9.5px] text-ink-muted">Open days per week</dt>
              <dd className="mt-1 font-display text-3xl leading-none text-ink">{openDays}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[9.5px] text-ink-muted">Active stylists</dt>
              <dd className="mt-1 font-display text-3xl leading-none text-ink">{activeStylists} <span className="text-base text-ink-muted">of {data.stylists.length}</span></dd>
            </div>
            <div>
              <dt className="eyebrow text-[9.5px] text-ink-muted">Booking interval · buffer</dt>
              <dd className="mt-1 text-ink">{data.settings.slotStepMinutes} min · {data.settings.bufferMinutes} min</dd>
            </div>
            <div>
              <dt className="eyebrow text-[9.5px] text-ink-muted">Leave days ahead</dt>
              <dd className="mt-1 text-ink">{upcomingLeave.length} scheduled</dd>
            </div>
          </dl>
          <Link href="/dashboard/availability" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-espresso underline decoration-gold/70 underline-offset-4 hover:decoration-gold">
            Manage availability
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* Stylist performance */}
        <Panel
          title="Stylist performance"
          description="Utilisation over the last 28 days, with sample revenue."
          className="xl:col-span-6"
          actions={<Link href="/dashboard/stylists" className="inline-flex items-center gap-1 text-xs font-medium text-espresso underline decoration-gold/70 underline-offset-4 hover:decoration-gold">Stylists <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>}
        >
          <UtilizationBars
            data={m.stylistPerformance.map((s) => ({ name: s.name, utilization: s.utilization, revenue: s.revenue, appointments: s.appointments }))}
            label="Stylist utilisation and sample revenue"
          />
        </Panel>

        {/* Recent activity */}
        <Panel title="Recent activity" description="Latest booking records by creation date." className="xl:col-span-6">
          <ul className="flex flex-col divide-y divide-line">
            {m.recentActivity.map((b) => (
              <li key={b.id} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-champagne text-gold-ink">
                  <Clock aria-hidden="true" className="size-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink">
                    <span className="font-medium">{b.customer.name}</span> booked{" "}
                    {b.serviceIds.map(serviceName).join(" + ")} for {formatShortDate(b.date)} at {b.time}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Ref {b.reference} · created {b.createdAt} · {formatPrice(b.totalPrice)}
                  </p>
                </div>
                <StatusBadge status={b.status} />
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-muted">
            <Users aria-hidden="true" className="size-3.5" />
            {m.activeCustomers} customers with active or past bookings · {m.returnRate}% returned for a second visit
          </p>
        </Panel>
      </div>
    </div>
  );
}
