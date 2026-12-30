"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, CalendarPlus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { getAvailableSlots } from "@/lib/booking/engine";
import { PageHeader, Panel, StatusBadge, EmptyBlock } from "@/components/dashboard/ui";
import { AppointmentFormDialog } from "@/components/dashboard/appointment-form";
import { formatDuration, formatLongDate, formatPrice, formatShortDate } from "@/lib/utils";
import type { Booking } from "@/lib/types";

const STATUSES = ["all", "pending", "confirmed", "completed", "cancelled"] as const;

export function AppointmentsView() {
  const { data, cancelBooking, confirmBooking, completeBooking, rescheduleBooking } = useDemo();
  const { services, stylists } = useCatalog();
  const { toast } = useToast();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("all");
  const [stylistId, setStylistId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [sort, setSort] = useState<"date-asc" | "date-desc" | "created">("date-asc");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Booking | null>(null);
  const [detail, setDetail] = useState<Booking | null>(null);
  const [rescheduling, setRescheduling] = useState<Booking | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleTime, setRescheduleTime] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...data.bookings];
    if (status !== "all") list = list.filter((b) => b.status === status);
    if (stylistId) list = list.filter((b) => b.stylistId === stylistId);
    if (serviceId) list = list.filter((b) => b.serviceIds.includes(serviceId));
    if (q) {
      list = list.filter(
        (b) =>
          b.reference.toLowerCase().includes(q) ||
          b.customer.name.toLowerCase().includes(q) ||
          b.customer.email.toLowerCase().includes(q) ||
          b.customer.phone.includes(q),
      );
    }
    list.sort((a, b) => {
      if (sort === "created") return (b.createdAt + b.id).localeCompare(a.createdAt + a.id);
      const cmp = `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
      return sort === "date-asc" ? cmp : -cmp;
    });
    return list;
  }, [data.bookings, query, status, stylistId, serviceId, sort]);

  const serviceNames = (ids: string[]) =>
    ids.map((id) => services.find((s) => s.id === id)?.name ?? "Removed service").join(" + ");
  const stylistName = (id: string) => stylists.find((s) => s.id === id)?.name ?? "Removed stylist";

  const act = (fn: () => { ok: boolean; reason?: string }, success: string) => {
    const r = fn();
    if (!r.ok) toast({ title: "Action failed", description: r.reason ?? "Try again.", tone: "danger" });
    else toast({ title: success, tone: "success" });
  };

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (b: Booking) => {
    setDetail(null);
    setEditing(b);
    setFormOpen(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Appointments"
        description="Search, filter and manage every fictional appointment. Changes update the calendar, customers and analytics."
        actions={
          <Button onClick={openCreate} iconLeft={<CalendarPlus aria-hidden="true" className="size-3.5" />}>
            New appointment
          </Button>
        }
      />

      <Panel>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reference, name, email or phone…"
              className="h-10 w-full rounded-md border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            />
          </div>
          <select className="h-10 rounded-md border border-line bg-surface px-3 text-sm" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : s[0].toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
          <select className="h-10 rounded-md border border-line bg-surface px-3 text-sm" value={stylistId} onChange={(e) => setStylistId(e.target.value)}>
            <option value="">All stylists</option>
            {stylists.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select className="h-10 rounded-md border border-line bg-surface px-3 text-sm" value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
            <option value="">All services</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select className="h-10 rounded-md border border-line bg-surface px-3 text-sm" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            <option value="date-asc">Date ↑</option>
            <option value="date-desc">Date ↓</option>
            <option value="created">Newest first</option>
          </select>
          {(query || status !== "all" || stylistId || serviceId) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setStatus("all");
                setStylistId("");
                setServiceId("");
              }}
              className="inline-flex h-10 items-center gap-1 rounded-md border border-line px-3 text-xs text-ink-soft hover:bg-champagne"
            >
              <X aria-hidden="true" className="size-3.5" /> Clear
            </button>
          )}
        </div>
      </Panel>

      <Panel bodyClassName="p-0">
        {filtered.length === 0 ? (
          <EmptyBlock
            title="No appointments match"
            body="Adjust the filters or create a new appointment."
            action={<Button onClick={openCreate}>New appointment</Button>}
            icon={<CalendarCheck aria-hidden="true" className="size-5" />}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="border-b border-line bg-champagne/40 text-left text-xs uppercase tracking-[0.08em] text-ink-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Reference</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="px-4 py-3 font-semibold">Stylist</th>
                  <th className="px-4 py-3 font-semibold">Date & time</th>
                  <th className="px-4 py-3 font-semibold">Duration / price</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-champagne/20">
                    <td className="px-4 py-3 font-mono text-xs text-ink">{b.reference}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{b.customer.name}</p>
                      <p className="text-xs text-ink-muted">{b.customer.email}</p>
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{serviceNames(b.serviceIds)}</td>
                    <td className="px-4 py-3 text-ink-soft">{stylistName(b.stylistId)}</td>
                    <td className="px-4 py-3 text-ink-soft">
                      {formatShortDate(b.date)} · {b.time}
                    </td>
                    <td className="px-4 py-3 text-ink-soft">
                      {formatDuration(b.durationMin)} · {formatPrice(b.totalPrice)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDetail(b)}
                          className="rounded-sm border border-line px-2.5 py-1.5 text-xs text-ink-soft hover:bg-champagne"
                        >
                          View
                        </button>
                        {(b.status === "pending" || b.status === "confirmed") && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEdit(b)}
                              className="rounded-sm border border-line px-2.5 py-1.5 text-xs text-ink-soft hover:bg-champagne"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRescheduling(b);
                                setRescheduleDate(b.date);
                                setRescheduleTime("");
                              }}
                              className="rounded-sm border border-line px-2.5 py-1.5 text-xs text-ink-soft hover:bg-champagne"
                            >
                              Reschedule
                            </button>
                          </>
                        )}
                        {b.status === "pending" && (
                          <button
                            type="button"
                            onClick={() => act(() => confirmBooking(b.id), "Appointment confirmed")}
                            className="rounded-sm border border-[#3f6b4f]/40 bg-[#3f6b4f]/10 px-2.5 py-1.5 text-xs text-[#2f5540] hover:bg-[#3f6b4f]/20"
                          >
                            Confirm
                          </button>
                        )}
                        {b.status === "confirmed" && (
                          <button
                            type="button"
                            onClick={() => act(() => completeBooking(b.id), "Appointment completed")}
                            className="rounded-sm border border-espresso/30 bg-champagne px-2.5 py-1.5 text-xs text-espresso hover:bg-champagne/70"
                          >
                            Complete
                          </button>
                        )}
                        {(b.status === "pending" || b.status === "confirmed") && (
                          <button
                            type="button"
                            onClick={() => act(() => cancelBooking(b.id), "Appointment cancelled")}
                            className="rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-2.5 py-1.5 text-xs text-[#7d281c] hover:bg-[#9a3324]/15"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {/* Detail dialog */}
      <Dialog open={!!detail} onClose={() => setDetail(null)} title={detail ? `Appointment ${detail.reference}` : "Appointment"} size="md">
        {detail && (
          <div className="flex flex-col gap-4 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-[9.5px] text-ink-muted">Customer</p>
                <p className="mt-1 font-medium text-ink">{detail.customer.name}</p>
                <p className="text-xs text-ink-soft">{detail.customer.email}</p>
                <p className="text-xs text-ink-soft">{detail.customer.phone}</p>
              </div>
              <div>
                <p className="eyebrow text-[9.5px] text-ink-muted">Service</p>
                <p className="mt-1 font-medium text-ink">{serviceNames(detail.serviceIds)}</p>
                <p className="mt-1 text-xs text-ink-soft">{formatDuration(detail.durationMin)} · {formatPrice(detail.totalPrice)}</p>
              </div>
              <div>
                <p className="eyebrow text-[9.5px] text-ink-muted">Stylist</p>
                <p className="mt-1 font-medium text-ink">{stylistName(detail.stylistId)}</p>
              </div>
              <div>
                <p className="eyebrow text-[9.5px] text-ink-muted">When</p>
                <p className="mt-1 font-medium text-ink">{formatLongDate(detail.date)} at {detail.time}</p>
              </div>
            </div>
            {detail.notes && (
              <div>
                <p className="eyebrow text-[9.5px] text-ink-muted">Notes</p>
                <p className="mt-1 text-ink-soft">{detail.notes}</p>
              </div>
            )}
            <p className="text-xs text-ink-muted">Created {detail.createdAt} · status {detail.status}</p>
          </div>
        )}
      </Dialog>

      {/* Reschedule dialog */}
      <Dialog
        open={!!rescheduling}
        onClose={() => setRescheduling(null)}
        title={rescheduling ? `Reschedule ${rescheduling.reference}` : "Reschedule"}
        description="Pick a new date and one of the available times. The old slot is released only after the new one passes validation."
        footer={
          <>
            <Button variant="ghost" onClick={() => setRescheduling(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!rescheduling || !rescheduleDate || !rescheduleTime) return;
                const r = rescheduleBooking(rescheduling.id, { dateISO: rescheduleDate, time: rescheduleTime });
                if (!r.ok) toast({ title: "Reschedule failed", description: r.reason, tone: "danger" });
                else {
                  toast({ title: "Appointment rescheduled", description: `${formatShortDate(r.value.date)} at ${r.value.time}`, tone: "success" });
                  setRescheduling(null);
                }
              }}
            >
              Confirm new time
            </Button>
          </>
        }
      >
        {rescheduling && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-ink-soft">
              {serviceNames(rescheduling.serviceIds)} · {stylistName(rescheduling.stylistId)}
            </p>
            <select
              className="h-10 rounded-md border border-line bg-surface px-3 text-sm"
              value={rescheduleDate}
              onChange={(e) => {
                setRescheduleDate(e.target.value);
                setRescheduleTime("");
              }}
            >
              <option value="">Choose a date</option>
              {Array.from({ length: 45 }).map((_, i) => {
                const d = new Date();
                d.setDate(d.getDate() + i);
                const iso = d.toISOString().slice(0, 10);
                return (
                  <option key={iso} value={iso}>
                    {formatLongDate(iso)}
                  </option>
                );
              })}
            </select>
            <select
              className="h-10 rounded-md border border-line bg-surface px-3 text-sm"
              value={rescheduleTime}
              onChange={(e) => setRescheduleTime(e.target.value)}
              disabled={!rescheduleDate}
            >
              <option value="">{rescheduleDate ? "Choose a time" : "Choose a date first"}</option>
              {rescheduleDate &&
                getAvailableSlots({
                  dateISO: rescheduleDate,
                  stylistId: rescheduling.stylistId,
                  durationMin: rescheduling.durationMin,
                  bookings: data.bookings,
                  stylists: data.stylists,
                  serviceIds: rescheduling.serviceIds,
                  services: data.services,
                  slotStepMinutes: data.settings.slotStepMinutes,
                  bufferMinutes: data.settings.bufferMinutes,
                  breaks: data.availability.breaks,
                  leave: data.availability.leave,
                  hours: data.availability.salonHours,
                  now: new Date(),
                  ignoreBookingId: rescheduling.id,
                })
                  .map((s) => s.time)
                  .map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
            </select>
            {rescheduleDate && rescheduleTime === "" && (
              <p className="text-xs text-ink-muted">No times shown? Try another date.</p>
            )}
          </div>
        )}
      </Dialog>

      <AppointmentFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        editing={editing}
        onSaved={() => setFormOpen(false)}
      />
    </div>
  );
}

