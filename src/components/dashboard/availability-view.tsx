"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { PageHeader, Panel } from "@/components/dashboard/ui";
import { minutesToTime, timeToMinutes } from "@/lib/booking/schedule";
import { formatShortDate } from "@/lib/utils";

const DAY_LABELS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function AvailabilityView() {
  const { data, updateAvailability, updateSettings } = useDemo();
  const { toast } = useToast();

  const [hours, setHours] = useState(data.availability.salonHours);
  const [breaks, setBreaks] = useState(data.availability.breaks);
  const [leave, setLeave] = useState(data.availability.leave);
  const [slotStep, setSlotStep] = useState(data.settings.slotStepMinutes);
  const [buffer, setBuffer] = useState(data.settings.bufferMinutes);
  const [conflicts, setConflicts] = useState<{ reference: string; customer: string; date: string; time: string; reason: string }[] | null>(null);
  const [newBreak, setNewBreak] = useState({ stylistId: "", day: "1", start: "12:00", end: "13:00" });
  const [newLeave, setNewLeave] = useState({ stylistId: "", dateISO: "" });

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setHours(data.availability.salonHours);
    setBreaks(data.availability.breaks);
    setLeave(data.availability.leave);
    setSlotStep(data.settings.slotStepMinutes);
    setBuffer(data.settings.bufferMinutes);
  }, [data]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const save = (force = false) => {
    const config = { salonHours: hours, breaks, leave };
    const r = updateAvailability(config, force) as { ok: boolean; reason?: string; conflicts?: { reference: string; customer: string; date: string; time: string; reason: string }[] };
    const settingsR = updateSettings({ slotStepMinutes: slotStep, bufferMinutes: buffer });
    if (!settingsR.ok) {
      toast({ title: "Settings invalid", description: settingsR.reason, tone: "danger" });
      return;
    }
    if (!r.ok) {
      setConflicts(r.conflicts ?? []);
      toast({ title: "Schedule conflict", description: r.reason, tone: "danger" });
      return;
    }
    toast({ title: "Availability updated", tone: "success" });
    setConflicts(null);
  };

  const toggleDay = (day: number) => {
    setHours((prev) => {
      const next = { ...prev };
      if (next[day]) next[day] = null;
      else next[day] = { open: 9 * 60, close: 19 * 60 };
      return next;
    });
  };
  const setHour = (day: number, field: "open" | "close", value: string) => {
    setHours((prev) => {
      const next = { ...prev };
      const cur = next[day] ?? { open: 9 * 60, close: 19 * 60 };
      next[day] = { ...cur, [field]: timeToMinutes(value) };
      return next;
    });
  };

  const addBreak = () => {
    if (!newBreak.stylistId) return;
    setBreaks((prev) => [
      ...prev,
      { stylistId: newBreak.stylistId, day: Number(newBreak.day), start: newBreak.start, end: newBreak.end },
    ]);
  };
  const removeBreak = (i: number) => setBreaks((prev) => prev.filter((_, idx) => idx !== i));

  const addLeave = () => {
    if (!newLeave.stylistId || !newLeave.dateISO) return;
    setLeave((prev) => [...prev, { stylistId: newLeave.stylistId, dateISO: newLeave.dateISO }]);
    setNewLeave({ stylistId: "", dateISO: "" });
  };
  const removeLeave = (i: number) => setLeave((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Availability"
        description="Salon hours, stylist breaks, leave and booking rules. Changes are checked against existing appointments."
      />

      <Panel title="Salon opening hours" description="Toggle a day closed or set its hours.">
        <div className="flex flex-col gap-3">
          {DAY_LABELS.map((label, day) => {
            const h = hours[day];
            return (
              <div key={day} className="flex flex-wrap items-center gap-3 rounded-md border border-line bg-surface px-4 py-3">
                <label className="flex items-center gap-2 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={!!h}
                    onChange={() => toggleDay(day)}
                    className="size-4 accent-[#211c19]"
                  />
                  {label}
                </label>
                {h && (
                  <>
                    <input
                      type="time"
                      value={minutesToTime(h.open)}
                      onChange={(e) => setHour(day, "open", e.target.value)}
                      className="h-9 rounded-md border border-line bg-surface px-2 text-sm"
                    />
                    <span className="text-ink-muted">to</span>
                    <input
                      type="time"
                      value={minutesToTime(h.close)}
                      onChange={(e) => setHour(day, "close", e.target.value)}
                      className="h-9 rounded-md border border-line bg-surface px-2 text-sm"
                    />
                  </>
                )}
                {!h && <span className="text-xs text-ink-muted">Closed</span>}
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Stylist breaks" description="Recurring weekly breaks.">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <select className="h-9 rounded-md border border-line bg-surface px-2 text-sm" value={newBreak.stylistId} onChange={(e) => setNewBreak({ ...newBreak, stylistId: e.target.value })}>
                <option value="">Stylist</option>
                {data.stylists.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <select className="h-9 rounded-md border border-line bg-surface px-2 text-sm" value={newBreak.day} onChange={(e) => setNewBreak({ ...newBreak, day: e.target.value })}>
                {DAY_LABELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
              </select>
              <input type="time" value={newBreak.start} onChange={(e) => setNewBreak({ ...newBreak, start: e.target.value })} className="h-9 rounded-md border border-line bg-surface px-2 text-sm" />
              <input type="time" value={newBreak.end} onChange={(e) => setNewBreak({ ...newBreak, end: e.target.value })} className="h-9 rounded-md border border-line bg-surface px-2 text-sm" />
              <Button size="sm" onClick={addBreak}>Add</Button>
            </div>
            <ul className="flex flex-col divide-y divide-line">
              {breaks.map((b, i) => {
                const s = data.stylists.find((x) => x.id === b.stylistId);
                return (
                  <li key={i} className="flex items-center justify-between py-2 text-sm">
                    <span>{s?.name ?? b.stylistId} · {DAY_LABELS[b.day]} · {b.start}–{b.end}</span>
                    <button type="button" onClick={() => removeBreak(i)} className="text-xs text-[#7d281c] hover:underline">Remove</button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Panel>

        <Panel title="Stylist leave" description="Dated absences.">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <select className="h-9 rounded-md border border-line bg-surface px-2 text-sm" value={newLeave.stylistId} onChange={(e) => setNewLeave({ ...newLeave, stylistId: e.target.value })}>
                <option value="">Stylist</option>
                {data.stylists.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <input type="date" value={newLeave.dateISO} onChange={(e) => setNewLeave({ ...newLeave, dateISO: e.target.value })} className="h-9 rounded-md border border-line bg-surface px-2 text-sm" />
              <Button size="sm" onClick={addLeave}>Add</Button>
            </div>
            <ul className="flex flex-col divide-y divide-line">
              {leave.map((l, i) => {
                const s = data.stylists.find((x) => x.id === l.stylistId);
                return (
                  <li key={i} className="flex items-center justify-between py-2 text-sm">
                    <span>{s?.name ?? l.stylistId} · {formatShortDate(l.dateISO)}</span>
                    <button type="button" onClick={() => removeLeave(i)} className="text-xs text-[#7d281c] hover:underline">Remove</button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Panel>
      </div>

      <Panel title="Booking rules" description="Interval and buffer applied to every slot.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="slot" label="Slot interval (min)">
            <Input id="slot" type="number" value={slotStep} onChange={(e) => setSlotStep(Number(e.target.value))} />
          </Field>
          <Field id="buf" label="Buffer between appointments (min)">
            <Input id="buf" type="number" value={buffer} onChange={(e) => setBuffer(Number(e.target.value))} />
          </Field>
        </div>
      </Panel>

      <div className="flex justify-end gap-2">
        <Button onClick={() => save(false)}>Save availability</Button>
      </div>

      <Dialog
        open={!!conflicts}
        onClose={() => setConflicts(null)}
        title="Schedule conflicts"
        description="These upcoming appointments would break under the new schedule. Save anyway to override, or adjust."
        footer={
          <>
            <Button variant="ghost" onClick={() => setConflicts(null)}>Cancel</Button>
            <Button onClick={() => save(true)}>Save anyway</Button>
          </>
        }
      >
        <ul className="flex flex-col gap-2 text-sm">
          {(conflicts ?? []).map((c, i) => (
            <li key={i} className="rounded-sm border border-[#9a3324]/30 bg-[#9a3324]/8 px-3 py-2">
              <p className="font-medium text-[#7d281c]">{c.reference} · {c.customer}</p>
              <p className="text-xs text-[#7d281c]/80">{c.date} at {c.time} — {c.reason}</p>
            </li>
          ))}
        </ul>
      </Dialog>
    </div>
  );
}
