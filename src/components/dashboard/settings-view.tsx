"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, controlClass } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { PageHeader, Panel, DemoNote } from "@/components/dashboard/ui";

export function SettingsView() {
  const { data, updateSettings, resetDemo } = useDemo();
  const { toast } = useToast();

  const [form, setForm] = useState(data.settings);
  const [confirmReset, setConfirmReset] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => setForm(data.settings), [data.settings]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const save = () => {
    const r = updateSettings(form);
    if (!r.ok) {
      toast({ title: "Settings invalid", description: r.reason, tone: "danger" });
      return;
    }
    toast({ title: "Settings saved", tone: "success" });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Configurable salon identity, contact details, opening rules and demo controls."
      />

      <DemoNote>
        Brand name, address, phone and email are placeholders. This is a demonstration console — no real salon data is stored.
      </DemoNote>

      <Panel title="Salon identity">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="set-name" label="Salon name">
            <Input id="set-name" value={form.salonName} onChange={(e) => setForm({ ...form, salonName: e.target.value })} />
          </Field>
          <Field id="set-brand" label="Brand placeholder">
            <Input id="set-brand" value={form.brandPlaceholder} onChange={(e) => setForm({ ...form, brandPlaceholder: e.target.value })} />
          </Field>
          <Field id="set-tag" label="Tagline" className="sm:col-span-2">
            <Input id="set-tag" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
          </Field>
        </div>
      </Panel>

      <Panel title="Contact details (placeholders)">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="set-phone" label="Phone">
            <Input id="set-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </Field>
          <Field id="set-email" label="Email">
            <Input id="set-email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field id="set-addr1" label="Address line 1">
            <Input id="set-addr1" value={form.addressLine1} onChange={(e) => setForm({ ...form, addressLine1: e.target.value })} />
          </Field>
          <Field id="set-addr2" label="Address line 2">
            <Input id="set-addr2" value={form.addressLine2} onChange={(e) => setForm({ ...form, addressLine2: e.target.value })} />
          </Field>
          <Field id="set-city" label="City">
            <Input id="set-city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </Field>
          <Field id="set-country" label="Country">
            <Input id="set-country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
          </Field>
        </div>
      </Panel>

      <Panel title="Booking rules">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field id="set-currency" label="Currency">
            <select id="set-currency" className={controlClass} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value as "EUR" | "USD" | "GBP" })}>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
              <option value="GBP">GBP</option>
            </select>
          </Field>
          <Field id="set-lead" label="Booking lead days">
            <Input id="set-lead" type="number" value={form.bookingLeadDays} onChange={(e) => setForm({ ...form, bookingLeadDays: Number(e.target.value) })} />
          </Field>
          <Field id="set-slot" label="Slot interval (min)">
            <Input id="set-slot" type="number" value={form.slotStepMinutes} onChange={(e) => setForm({ ...form, slotStepMinutes: Number(e.target.value) })} />
          </Field>
          <Field id="set-buf" label="Buffer (min)">
            <Input id="set-buf" type="number" value={form.bufferMinutes} onChange={(e) => setForm({ ...form, bufferMinutes: Number(e.target.value) })} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.allowFirstAvailable} onChange={(e) => setForm({ ...form, allowFirstAvailable: e.target.checked })} className="size-4 accent-[#211c19]" />
            Allow &quot;first available&quot; stylist
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.demoNotice} onChange={(e) => setForm({ ...form, demoNotice: e.target.checked })} className="size-4 accent-[#211c19]" />
            Show demo notice
          </label>
        </div>
      </Panel>

      <div className="flex flex-wrap justify-end gap-2">
        <Button onClick={save}>Save settings</Button>
      </div>

      <Panel title="Demo data" description="Restore the original fictional sample data in this browser.">
        <p className="text-sm text-ink-soft">
          This removes every booking, customer, review, gallery edit and settings change you have made.
        </p>
        <div className="mt-4">
          <Button variant="ghost" onClick={() => setConfirmReset(true)}>Reset demo data</Button>
        </div>
      </Panel>

      <Dialog open={confirmReset} onClose={() => setConfirmReset(false)} title="Reset demo data?" description="This restores the original sample records. Your changes will be lost.">
        <p className="text-sm text-ink-soft">Confirm to reset.</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setConfirmReset(false)}>Cancel</Button>
          <Button onClick={() => { resetDemo(); setConfirmReset(false); toast({ title: "Demo data reset", tone: "success" }); }}>Reset</Button>
        </div>
      </Dialog>
    </div>
  );
}
