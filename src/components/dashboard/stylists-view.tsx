"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { PageHeader, Panel } from "@/components/dashboard/ui";
import type { Stylist } from "@/lib/types";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function StylistsView() {
  const { data, upsertStylist, setStylistActive } = useDemo();
  const { services } = useCatalog();
  const { toast } = useToast();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Stylist | null>(null);
  const [form, setForm] = useState<Partial<Stylist>>({});
  const [error, setError] = useState("");

  const openNew = () => {
    setEditing(null);
    setForm({ active: true, featured: false, workDays: [2, 3, 4, 5, 6], specialties: [], signatureTechniques: [], work: [], rating: 4.8, yearsExperience: 5 });
    setError("");
    setOpen(true);
  };
  const openEdit = (s: Stylist) => {
    setEditing(s);
    setForm({ ...s, specialties: [...s.specialties], signatureTechniques: [...s.signatureTechniques] });
    setError("");
    setOpen(true);
  };

  const save = () => {
    const stylist: Stylist = {
      id: editing?.id ?? `sty-${Date.now()}`,
      slug: form.slug || form.name || "",
      name: form.name || "",
      role: form.role || "",
      bio: form.bio || "",
      longBio: form.longBio || "",
      image: form.image || "",
      imageAlt: form.imageAlt || "",
      specialties: Array.isArray(form.specialties) ? form.specialties : String(form.specialties || "").split(",").map((s) => s.trim()).filter(Boolean),
      signatureTechniques: Array.isArray(form.signatureTechniques) ? form.signatureTechniques : String(form.signatureTechniques || "").split(",").map((s) => s.trim()).filter(Boolean),
      experience: form.experience || "",
      yearsExperience: Number(form.yearsExperience) || 0,
      workDays: form.workDays || [],
      work: form.work || [],
      rating: Number(form.rating) || 4.8,
      featured: Boolean(form.featured),
      active: form.active !== false,
    };
    const r = upsertStylist(stylist);
    if (!r.ok) {
      setError(r.reason);
      toast({ title: "Stylist not saved", description: r.reason, tone: "danger" });
      return;
    }
    toast({ title: editing ? "Stylist updated" : "Stylist created", tone: "success" });
    setOpen(false);
  };

  const offeredServices = (ids: string[]) => services.filter((s) => ids.includes(s.id)).map((s) => s.name).join(", ");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Stylists"
        description="Manage artist profiles, specialties and supported services. Changes reach public profiles and booking availability."
        actions={<Button onClick={openNew} iconLeft={<Plus aria-hidden="true" className="size-3.5" />}>New stylist</Button>}
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {data.stylists.map((s) => (
          <Panel key={s.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow text-[10px] text-gold-ink">{s.role}</p>
                <h3 className="mt-1 font-display text-2xl font-medium text-ink">{s.name}</h3>
                <p className="mt-1 text-xs text-ink-muted">{s.yearsExperience} yrs · {s.specialties.join(", ")}</p>
              </div>
              <button
                type="button"
                onClick={() => setStylistActive(s.id, s.active === false)}
                className={`rounded-pill border px-2.5 py-1 text-xs ${s.active !== false ? "border-[#3f6b4f]/40 bg-[#3f6b4f]/10 text-[#2f5540]" : "border-line text-ink-muted"}`}
              >
                {s.active !== false ? "Active" : "Inactive"}
              </button>
            </div>
            <p className="mt-3 text-sm text-ink-soft line-clamp-3">{s.bio}</p>
            <p className="mt-3 text-xs text-ink-muted">Services: {offeredServices(s.id ? services.filter((svc) => svc.stylistIds.includes(s.id)).map((svc) => svc.id) : []) || "none"}</p>
            <p className="mt-1 text-xs text-ink-muted">Works: {s.workDays.map((d) => DAYS[d]).join(", ")}</p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => openEdit(s)}>Edit</Button>
            </div>
          </Panel>
        ))}
      </div>

      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? "Edit stylist" : "New stylist"} size="lg">
        {error && <p role="alert" className="mb-4 rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-4 py-3 text-sm text-[#7d281c]">{error}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="sty-name" label="Name">
            <Input id="sty-name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field id="sty-slug" label="Slug" optional>
            <Input id="sty-slug" value={form.slug || ""} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </Field>
          <Field id="sty-role" label="Role">
            <Input id="sty-role" value={form.role || ""} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          </Field>
          <Field id="sty-exp" label="Years experience">
            <Input id="sty-exp" type="number" value={form.yearsExperience ?? ""} onChange={(e) => setForm({ ...form, yearsExperience: Number(e.target.value) })} />
          </Field>
          <Field id="sty-img" label="Image path" optional className="sm:col-span-2">
            <Input id="sty-img" value={form.image || ""} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </Field>
          <Field id="sty-bio" label="Bio" className="sm:col-span-2">
            <Textarea id="sty-bio" rows={2} value={form.bio || ""} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </Field>
          <Field id="sty-long" label="Long bio" className="sm:col-span-2">
            <Textarea id="sty-long" rows={3} value={form.longBio || ""} onChange={(e) => setForm({ ...form, longBio: e.target.value })} />
          </Field>
          <Field id="sty-expd" label="Experience description" className="sm:col-span-2">
            <Textarea id="sty-expd" rows={2} value={form.experience || ""} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
          </Field>
          <Field id="sty-spec" label="Specialties (comma)" className="sm:col-span-2">
            <Input id="sty-spec" value={Array.isArray(form.specialties) ? form.specialties.join(", ") : form.specialties || ""} onChange={(e) => setForm({ ...form, specialties: e.target.value as unknown as string[] })} />
          </Field>
          <Field id="sty-tech" label="Signature techniques (comma)" className="sm:col-span-2">
            <Input id="sty-tech" value={Array.isArray(form.signatureTechniques) ? form.signatureTechniques.join(", ") : form.signatureTechniques || ""} onChange={(e) => setForm({ ...form, signatureTechniques: e.target.value as unknown as string[] })} />
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium text-ink">Working days</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {DAYS.map((label, i) => {
                const active = (form.workDays || []).includes(i);
                return (
                  <label key={label} className={`inline-flex cursor-pointer items-center gap-2 rounded-pill border px-3 py-2 text-xs ${active ? "border-obsidian bg-obsidian text-ivory" : "border-line-strong bg-surface text-ink-soft"}`}>
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => {
                        const days = form.workDays || [];
                        setForm({ ...form, workDays: active ? days.filter((d) => d !== i) : [...days, i] });
                      }}
                      className="size-3.5 accent-[#ad916b]"
                    />
                    {label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={save}>Save</Button>
        </div>
      </Dialog>
    </div>
  );
}
