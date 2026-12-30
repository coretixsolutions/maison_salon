"use client";

import { useMemo, useState } from "react";
import { Search, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { customerStats } from "@/lib/dashboard/metrics";
import { PageHeader, Panel, EmptyBlock } from "@/components/dashboard/ui";
import { AppointmentFormDialog } from "@/components/dashboard/appointment-form";
import { formatPrice, formatShortDate } from "@/lib/utils";
import type { Customer } from "@/lib/types";

export function CustomersView() {
  const { data } = useDemo();
  const { services, stylists } = useCatalog();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Customer | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formDefaults, setFormDefaults] = useState<{ customer?: { name: string; email: string; phone: string } }>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...data.customers];
    if (q) {
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.includes(q),
      );
    }
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [data.customers, query]);

  const stats = selected ? customerStats(data, selected.email) : null;

  const serviceName = (ids: string[]) => ids.map((id) => services.find((s) => s.id === id)?.name ?? "Removed").join(" + ");
  const stylistName = (id: string) => stylists.find((s) => s.id === id)?.name ?? "Removed";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Customers"
        description="Fictional customer directory derived from booking records. Metrics are calculated from appointments."
      />

      <Panel>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email or phone…"
            className="h-10 w-full rounded-md border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
          />
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-12">
        <Panel className="lg:col-span-5" bodyClassName="p-0">
          {filtered.length === 0 ? (
            <EmptyBlock title="No customers" body="Customers appear here after a booking is created." icon={<UserRound aria-hidden="true" className="size-5" />} />
          ) : (
            <ul className="divide-y divide-line">
              {filtered.map((c) => {
                const s = customerStats(data, c.email);
                const active = selected?.id === c.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(c)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${active ? "bg-champagne/60" : "hover:bg-champagne/30"}`}
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-obsidian font-display text-sm text-ivory">
                        {c.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink">{c.name}</p>
                        <p className="truncate text-xs text-ink-muted">{c.email}</p>
                      </div>
                      <span className="text-xs text-ink-muted">{s.visits} visits</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel className="lg:col-span-7">
          {!selected || !stats ? (
            <EmptyBlock title="Select a customer" body="Choose a customer on the left to see history and totals." />
          ) : (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-[10px] text-gold-ink">Customer</p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-ink">{selected.name}</h2>
                  <p className="text-sm text-ink-soft">{selected.email} · {selected.phone}</p>
                  {selected.notes && <p className="mt-2 text-sm text-ink-soft">{selected.notes}</p>}
                </div>
                <Button
                  size="sm"
                  onClick={() => {
                    setFormDefaults({ customer: { name: selected.name, email: selected.email, phone: selected.phone } });
                    setFormOpen(true);
                  }}
                >
                  New appointment
                </Button>
              </div>

              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Visits</dt>
                  <dd className="mt-1 font-display text-3xl text-ink">{stats.visits}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Sample spend</dt>
                  <dd className="mt-1 font-display text-3xl text-ink">{formatPrice(stats.spend)}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Last visit</dt>
                  <dd className="mt-1 text-sm text-ink">{stats.lastDate ? formatShortDate(stats.lastDate) : "—"}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[9.5px] text-ink-muted">Next visit</dt>
                  <dd className="mt-1 text-sm text-ink">{stats.nextDate ? formatShortDate(stats.nextDate) : "—"}</dd>
                </div>
              </dl>

              <div>
                <p className="eyebrow mb-3 text-[10px] text-gold-ink">Appointment history</p>
                {stats.bookings.length === 0 ? (
                  <p className="text-sm text-ink-muted">No bookings.</p>
                ) : (
                  <ul className="flex flex-col divide-y divide-line">
                    {stats.bookings.map((b) => (
                      <li key={b.id} className="flex items-center gap-3 py-2.5">
                        <span className="w-24 shrink-0 text-xs text-ink-muted">{formatShortDate(b.date)} · {b.time}</span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-ink">{serviceName(b.serviceIds)}</p>
                          <p className="truncate text-xs text-ink-soft">{stylistName(b.stylistId)} · {formatPrice(b.totalPrice)}</p>
                        </div>
                        <span className="text-xs text-ink-muted">{b.status}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </Panel>
      </div>

      <AppointmentFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        defaults={formDefaults.customer ? { customer: formDefaults.customer } : undefined}
        onSaved={() => setFormOpen(false)}
      />
    </div>
  );
}
