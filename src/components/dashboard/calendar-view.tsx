"use client";

import { useMemo, useState } from "react";
import { addDays, formatDuration, formatLongDate, toISODate } from "@/lib/utils";
import { minutesToTime, timeToMinutes } from "@/lib/booking/schedule";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { PageHeader, Panel, StatusBadge, EmptyBlock } from "@/components/dashboard/ui";
import { AppointmentFormDialog } from "@/components/dashboard/appointment-form";


export function CalendarView() {
  const { data, cancelBooking, completeBooking, confirmBooking } = useDemo();
  const { services, allStylists } = useCatalog();
  const { toast } = useToast();

  const [dateISO, setDateISO] = useState(() => toISODate(new Date()));
  const [stylistFilter, setStylistFilter] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [formDefaults, setFormDefaults] = useState<{ dateISO?: string; stylistId?: string }>({});
  const [editing, setEditing] = useState<import("@/lib/types").Booking | null>(null);
  const [detail, setDetail] = useState<import("@/lib/types").Booking | null>(null);

  const activeStylists = useMemo(
    () => allStylists.filter((s) => s.active !== false && (stylistFilter ? s.id === stylistFilter : true)),
    [allStylists, stylistFilter],
  );

  const dayBookings = useMemo(
    () => data.bookings.filter((b) => b.date === dateISO),
    [data.bookings, dateISO],
  );

  const serviceName = (ids: string[]) => ids.map((id) => services.find((s) => s.id === id)?.name ?? "Removed").join(" + ");
  const stylistName = (id: string) => allStylists.find((s) => s.id === id)?.name ?? "Removed";


  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Calendar"
        description="Appointments placed against real opening hours, working days, breaks and leave."
        actions={
          <Button
            onClick={() => {
              setEditing(null);
              setFormDefaults({ dateISO });
              setFormOpen(true);
            }}
          >
            New appointment
          </Button>
        }
      />

      <Panel>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setDateISO(toISODate(addDays(parseISO(dateISO), -1)))}
            className="rounded-md border border-line px-3 py-2 text-sm text-ink-soft hover:bg-champagne"
          >
            ← Prev
          </button>
          <input
            type="date"
            value={dateISO}
            onChange={(e) => setDateISO(e.target.value)}
            className="h-10 rounded-md border border-line bg-surface px-3 text-sm"
          />
          <button
            type="button"
            onClick={() => setDateISO(toISODate(addDays(parseISO(dateISO), 1)))}
            className="rounded-md border border-line px-3 py-2 text-sm text-ink-soft hover:bg-champagne"
          >
            Next →
          </button>
          <button
            type="button"
            onClick={() => setDateISO(toISODate(new Date()))}
            className="rounded-md border border-line px-3 py-2 text-sm text-ink-soft hover:bg-champagne"
          >
            Today
          </button>
          <select
            className="h-10 rounded-md border border-line bg-surface px-3 text-sm"
            value={stylistFilter}
            onChange={(e) => setStylistFilter(e.target.value)}
          >
            <option value="">All stylists</option>
            {allStylists.filter((s) => s.active !== false).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <p className="text-sm text-ink-muted">{formatLongDate(dateISO)}</p>
        </div>
      </Panel>

      {activeStylists.length === 0 ? (
        <EmptyBlock title="No stylists" body="No active stylists match the filter." />
      ) : (
        <div className="flex flex-col gap-5">
          {activeStylists.map((stylist) => {
            const stylistBookings = dayBookings
              .filter((b) => b.stylistId === stylist.id)
              .sort((a, b) => a.time.localeCompare(b.time));
            const onLeave = data.availability.leave.some((l) => l.stylistId === stylist.id && l.dateISO === dateISO);
            const works = stylist.workDays.includes(parseDay(dateISO));
            const breaks = data.availability.breaks.filter((b) => b.stylistId === stylist.id && b.day === parseDay(dateISO));
            return (
              <Panel
                key={stylist.id}
                title={stylist.name}
                description={`${stylist.role} · ${works ? "Working" : "Not working"}${onLeave ? " · On leave" : ""}`}
              >
                {!works || onLeave ? (
                  <p className="rounded-sm border border-dashed border-line-strong px-4 py-6 text-center text-sm text-ink-soft">
                    {onLeave ? "On leave — no appointments possible." : "Not a working day."}
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {stylistBookings.length === 0 && (
                      <p className="text-sm text-ink-muted">No appointments.</p>
                    )}
                    {stylistBookings.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setDetail(b)}
                        className="flex items-center gap-4 rounded-md border border-line bg-surface px-4 py-3 text-left transition-colors hover:bg-champagne/40"
                      >
                        <span className="w-16 shrink-0 font-display text-lg leading-none text-ink">
                          {b.time}
                        </span>
                        <span className="w-16 shrink-0 text-xs text-ink-muted">
                          {minutesToTime(timeToMinutes(b.time) + b.durationMin)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-ink">{b.customer.name}</p>
                          <p className="truncate text-xs text-ink-soft">{serviceName(b.serviceIds)}</p>
                        </div>
                        <StatusBadge status={b.status} />
                      </button>
                    ))}

                    {breaks.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-ink-muted">
                        {breaks.map((br, i) => (
                          <span key={i} className="rounded-pill border border-line px-2.5 py-1">
                            Break {br.start}–{br.end}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </Panel>
            );
          })}
        </div>
      )}

      <Dialog open={!!detail} onClose={() => setDetail(null)} title={detail ? detail.reference : "Appointment"} size="md">
        {detail && (
          <div className="flex flex-col gap-4 text-sm">
            <p className="font-medium text-ink">{detail.customer.name}</p>
            <p className="text-ink-soft">{serviceName(detail.serviceIds)}</p>
            <p className="text-ink-soft">
              {formatLongDate(detail.date)} · {detail.time} · {formatDuration(detail.durationMin)}
            </p>
            <p className="text-ink-soft">Stylist: {stylistName(detail.stylistId)}</p>
            <StatusBadge status={detail.status} />
            <div className="flex flex-wrap gap-2">
              {(detail.status === "pending" || detail.status === "confirmed") && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setEditing(detail);
                    setFormDefaults({ dateISO: detail.date, stylistId: detail.stylistId });
                    setDetail(null);
                    setFormOpen(true);
                  }}
                >
                  Edit
                </Button>
              )}
              {detail.status === "pending" && (
                <Button size="sm" onClick={() => { confirmBooking(detail.id); setDetail(null); toast({ title: "Confirmed", tone: "success" }); }}>
                  Confirm
                </Button>
              )}
              {detail.status === "confirmed" && (
                <Button size="sm" onClick={() => { completeBooking(detail.id); setDetail(null); toast({ title: "Completed", tone: "success" }); }}>
                  Complete
                </Button>
              )}
              {(detail.status === "pending" || detail.status === "confirmed") && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    cancelBooking(detail.id);
                    setDetail(null);
                    toast({ title: "Cancelled", tone: "success" });
                  }}
                >
                  Cancel
                </Button>
              )}
            </div>
          </div>
        )}
      </Dialog>

      <AppointmentFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        editing={editing}
        defaults={formDefaults}
        onSaved={() => setFormOpen(false)}
      />
    </div>
  );
}

function parseDay(iso: string) {
  return new Date(iso + "T12:00:00").getDay();
}
function parseISO(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}
