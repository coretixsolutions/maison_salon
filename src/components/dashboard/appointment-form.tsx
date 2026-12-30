"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarPlus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, describedBy, controlClass } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { getAvailableSlots, getEligibleStylists, totalDuration, totalPrice } from "@/lib/booking/engine";
import { addDays, cn, formatDuration, formatLongDate, formatPrice, formatShortDate, toISODate } from "@/lib/utils";
import type { Booking } from "@/lib/types";

export interface AppointmentDefaults {
  dateISO?: string;
  time?: string;
  stylistId?: string;
  serviceId?: string;
  customer?: { name: string; email: string; phone: string };
}

/**
 * Create or edit an appointment in the console. Uses the same booking engine
 * as the public site: slots, conflicts and add-on rules are re-checked on save.
 */
export function AppointmentFormDialog({
  open,
  onClose,
  editing,
  defaults,
  onSaved,
}: {
  open: boolean;
  onClose: () => void;
  editing?: Booking | null;
  defaults?: AppointmentDefaults;
  onSaved?: (booking: Booking) => void;
}) {
  const { data, hydrated, createBooking, updateBooking } = useDemo();
  const { services, stylists, addOns } = useCatalog();
  const { toast } = useToast();
  const now = useMemo(() => new Date(), []);
  const today = toISODate(now);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [stylistId, setStylistId] = useState("");
  const [dateISO, setDateISO] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Reset the form whenever the dialog opens.
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      setError("");
      setSaving(false);
      if (editing) {
        setName(editing.customer.name);
        setEmail(editing.customer.email);
        setPhone(editing.customer.phone);
        setServiceId(editing.serviceIds[0] ?? "");
        setAddOnIds(editing.addOnIds ?? []);
        setStylistId(editing.stylistId);
        setDateISO(editing.date);
        setTime(editing.time);
        setNotes(editing.notes ?? "");
      } else {
        setName(defaults?.customer?.name ?? "");
        setEmail(defaults?.customer?.email ?? "");
        setPhone(defaults?.customer?.phone ?? "");
        setServiceId(defaults?.serviceId ?? "");
        setAddOnIds([]);
        setStylistId(defaults?.stylistId ?? "");
        setDateISO(defaults?.dateISO ?? "");
        setTime(defaults?.time ?? "");
        setNotes("");
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [open, editing, defaults]);

  const service = services.find((s) => s.id === serviceId) ?? null;
  const compatibleAddOns = useMemo(
    () =>
      service
        ? addOns.filter((a) => a.appliesTo === "all" || (a.appliesTo as string[]).includes(service.id))
        : [],
    [service, addOns],
  );
  const eligibleStylists = useMemo(() => {
    if (!service) return stylists;
    return getEligibleStylists([service.id], stylists, services);
  }, [service, stylists, services]);
  const durationMin = service ? totalDuration([service.id], services, addOnIds, addOns) : 0;
  const price = service ? totalPrice([service.id], services, addOnIds, addOns) : 0;

  const slots = useMemo(() => {
    if (!hydrated || !service || !dateISO || !stylistId) return [];
    const list = getAvailableSlots({
      dateISO,
      stylistId,
      durationMin,
      bookings: data.bookings,
      stylists,
      services,
      serviceIds: [service.id],
      breaks: data.availability.breaks,
      leave: data.availability.leave,
      hours: data.availability.salonHours,
      slotStepMinutes: data.settings.slotStepMinutes,
      bufferMinutes: data.settings.bufferMinutes,
      now,
      ignoreBookingId: editing?.id,
    }).map((s) => s.time);
    if (editing && editing.date === dateISO && editing.stylistId === stylistId && !list.includes(editing.time)) {
      list.unshift(editing.time);
    }
    return list;
  }, [hydrated, service, dateISO, stylistId, durationMin, data.bookings, data.availability, data.settings, stylists, services, now, editing]);

  const dateOptions = useMemo(() => {
    const out: string[] = [];
    const start = parseISO(today);
    for (let i = 0; i < 45; i++) out.push(toISODate(addDays(start, i)));
    return out;
  }, [today]);

  const changeService = (id: string) => {
    setServiceId(id);
    const svc = services.find((s) => s.id === id);
    setAddOnIds((prev) =>
      prev.filter((aid) => {
        const a = addOns.find((x) => x.id === aid);
        return a && (a.appliesTo === "all" || (svc ? a.appliesTo.includes(svc.id) : false));
      }),
    );
    if (stylistId && svc && !svc.stylistIds.includes(stylistId)) setStylistId("");
    setTime("");
  };

  const save = () => {
    if (saving) return;
    setError("");
    if (!service) return setError("Choose a service.");
    if (!stylistId) return setError("Choose a stylist.");
    if (!dateISO || !time) return setError("Choose a date and an available time.");
    const payload = {
      customer: { name, email, phone },
      serviceIds: [service.id],
      addOnIds,
      stylistId,
      dateISO,
      time,
      notes,
    };
    setSaving(true);
    const res = editing ? updateBooking(editing.id, payload) : createBooking({ ...payload, status: "confirmed" });
    setSaving(false);
    if (!res.ok) {
      setError(res.reason);
      toast({ title: editing ? "Appointment not updated" : "Appointment not created", description: res.reason, tone: "danger" });
      return;
    }
    toast({
      title: editing ? "Appointment updated" : "Appointment created",
      description: `${res.value.reference} · ${formatShortDate(res.value.date)} at ${res.value.time}`,
      tone: "success",
    });
    onSaved?.(res.value);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={editing ? "Edit appointment" : "New appointment"}
      description={
        editing
          ? `Reference ${editing.reference}. Conflicts and rules are re-checked when you save.`
          : "Booked as “confirmed”. The slot is checked against the live calendar."
      }
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving} iconLeft={<Check aria-hidden="true" className="size-3.5" />}>
            {editing ? "Save changes" : "Create appointment"}
          </Button>
        </>
      }
    >
      {error && (
        <p role="alert" className="mb-5 rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-4 py-3 text-sm text-[#7d281c]">
          {error}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="af-name" label="Customer name">
          <Input id="af-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        </Field>
        <Field id="af-email" label="Email">
          <Input id="af-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" />
        </Field>
        <Field id="af-phone" label="Telephone">
          <Input id="af-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="off" />
        </Field>

        <Field id="af-service" label="Service">
          <select id="af-service" className={controlClass} value={serviceId} onChange={(e) => changeService(e.target.value)}>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} · {formatDuration(s.durationMin)} · {formatPrice(s.priceFrom)}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field id="af-stylist" label="Stylist" hint={service ? "Only stylists who offer the selected service are listed." : undefined}>
            <select id="af-stylist" className={controlClass} value={stylistId} onChange={(e) => { setStylistId(e.target.value); setTime(""); }}>
              <option value="">Choose a stylist</option>
              {eligibleStylists.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} · {s.role}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field id="af-date" label="Date">
          <select id="af-date" className={controlClass} value={dateISO} onChange={(e) => { setDateISO(e.target.value); setTime(""); }}>
            <option value="">Choose a date</option>
            {dateOptions.map((d) => (
              <option key={d} value={d}>
                {formatLongDate(d)}
              </option>
            ))}
          </select>
        </Field>

        <Field id="af-time" label="Time" hint={!stylistId ? "Choose a stylist first" : !dateISO ? "Choose a date first" : undefined}>
          <select id="af-time" className={controlClass} value={time} onChange={(e) => setTime(e.target.value)} disabled={!stylistId || !dateISO}>
            <option value="">{slots.length === 0 && stylistId && dateISO ? "No times available on this date" : "Choose a time"}</option>
            {slots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        {compatibleAddOns.length > 0 && (
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium text-ink">Optional add-ons</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {compatibleAddOns.map((a) => {
                const active = addOnIds.includes(a.id);
                return (
                  <label
                    key={a.id}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2 rounded-pill border px-3 py-2 text-xs transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold",
                      active ? "border-obsidian bg-obsidian text-ivory" : "border-line-strong bg-surface text-ink-soft hover:border-espresso",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => {
                        setAddOnIds((prev) => (prev.includes(a.id) ? prev.filter((x) => x !== a.id) : [...prev, a.id]));
                        setTime("");
                      }}
                      className="size-3.5 accent-[#ad916b]"
                    />
                    {a.name} +{formatPrice(a.price)}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        <Field id="af-notes" label="Notes" optional className="sm:col-span-2">
          <Textarea id="af-notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </Field>
      </div>

      {service && (
        <p className="mt-5 flex items-center gap-2 rounded-sm bg-champagne/50 px-4 py-3 text-sm text-espresso" aria-live="polite">
          <CalendarPlus aria-hidden="true" className="size-4 text-gold-ink" />
          {formatDuration(durationMin)} · sample total {formatPrice(price)}
          {stylistId && dateISO && (
            <span className="text-ink-soft">
              · {slots.length} {slots.length === 1 ? "slot" : "slots"} available
            </span>
          )}
        </p>
      )}
    </Dialog>
  );
}

function parseISO(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

void describedBy;
