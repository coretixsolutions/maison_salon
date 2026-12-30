"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, controlClass } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { PageHeader, Panel } from "@/components/dashboard/ui";
import { SERVICE_CATEGORIES } from "@/lib/types";
import type { Service } from "@/lib/types";

export function ServicesView() {
  const { data, upsertService, deleteService, setServiceActive } = useDemo();
  const { stylists } = useCatalog();
  const { toast } = useToast();

  const [editing, setEditing] = useState<Service | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Partial<Service>>({});
  const [error, setError] = useState("");

  const openNew = () => {
    setEditing(null);
    setForm({ active: true, featured: false, stylistIds: [], highlights: [], benefits: [], image: "" });
    setError("");
    setOpen(true);
  };
  const openEdit = (s: Service) => {
    setEditing(s);
    setForm({ ...s });
    setError("");
    setOpen(true);
  };

  const save = () => {
    const service: Service = {
      id: editing?.id ?? `svc-${Date.now()}`,
      slug: form.slug || form.name || "",
      name: form.name || "",
      category: (form.category as Service["category"]) || SERVICE_CATEGORIES[0],
      tagline: form.tagline || "",
      description: form.description || "",
      longDescription: form.longDescription || "",
      durationMin: Number(form.durationMin) || 30,
      priceFrom: Number(form.priceFrom) || 0,
      image: form.image || "",
      highlights: Array.isArray(form.highlights) ? form.highlights : String(form.highlights || "").split(",").map((s) => s.trim()).filter(Boolean),
      benefits: Array.isArray(form.benefits) ? form.benefits : String(form.benefits || "").split(",").map((s) => s.trim()).filter(Boolean),
      stylistIds: form.stylistIds || [],
      featured: Boolean(form.featured),
      active: form.active !== false,
    };
    const r = upsertService(service);
    if (!r.ok) {
      setError(r.reason);
      toast({ title: "Service not saved", description: r.reason, tone: "danger" });
      return;
    }
    toast({ title: editing ? "Service updated" : "Service created", tone: "success" });
    setOpen(false);
  };

  const remove = (s: Service) => {
    if (!window.confirm(`Delete ${s.name}? Active appointments block deletion.`)) return;
    const r = deleteService(s.id);
    if (!r.ok) toast({ title: "Cannot delete", description: r.reason, tone: "danger" });
    else toast({ title: "Service deleted", tone: "success" });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Services"
        description="Edit the public service menu. Changes reach the website and booking engine immediately."
        actions={<Button onClick={openNew} iconLeft={<Plus aria-hidden="true" className="size-3.5" />}>New service</Button>}
      />

      <Panel bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <thead className="border-b border-line bg-champagne/40 text-left text-xs uppercase tracking-[0.08em] text-ink-muted">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Price from</th>
                <th className="px-4 py-3">Stylists</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.services.map((s) => (
                <tr key={s.id} className="hover:bg-champagne/20">
                  <td className="px-4 py-3 font-medium text-ink">{s.name}</td>
                  <td className="px-4 py-3 text-ink-soft">{s.category}</td>
                  <td className="px-4 py-3 text-ink-soft">{s.durationMin} min</td>
                  <td className="px-4 py-3 text-ink-soft">€{s.priceFrom}</td>
                  <td className="px-4 py-3 text-ink-soft">{s.stylistIds.length}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setServiceActive(s.id, s.active === false)}
                      className="text-xs"
                    >
                      <span className={`rounded-pill border px-2.5 py-1 ${s.active !== false ? "border-[#3f6b4f]/40 bg-[#3f6b4f]/10 text-[#2f5540]" : "border-line text-ink-muted"}`}>
                        {s.active !== false ? "Active" : "Archived"}
                      </span>
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1.5">
                      <button type="button" onClick={() => openEdit(s)} className="rounded-sm border border-line px-2.5 py-1.5 text-xs text-ink-soft hover:bg-champagne">
                        <Pencil aria-hidden="true" className="size-3.5" />
                      </button>
                      <button type="button" onClick={() => remove(s)} className="rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-2.5 py-1.5 text-xs text-[#7d281c] hover:bg-[#9a3324]/15">
                        <Trash2 aria-hidden="true" className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? "Edit service" : "New service"} size="lg">
        {error && <p role="alert" className="mb-4 rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-4 py-3 text-sm text-[#7d281c]">{error}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="svc-name" label="Name">
            <Input id="svc-name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field id="svc-slug" label="Slug" optional>
            <Input id="svc-slug" value={form.slug || ""} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </Field>
          <Field id="svc-cat" label="Category">
            <select id="svc-cat" className={controlClass} value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value as Service["category"] })}>
              {SERVICE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field id="svc-tag" label="Tagline">
            <Input id="svc-tag" value={form.tagline || ""} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
          </Field>
          <Field id="svc-dur" label="Duration (min)">
            <Input id="svc-dur" type="number" value={form.durationMin ?? ""} onChange={(e) => setForm({ ...form, durationMin: Number(e.target.value) })} />
          </Field>
          <Field id="svc-price" label="Price from">
            <Input id="svc-price" type="number" value={form.priceFrom ?? ""} onChange={(e) => setForm({ ...form, priceFrom: Number(e.target.value) })} />
          </Field>
          <Field id="svc-img" label="Image path" optional className="sm:col-span-2">
            <Input id="svc-img" value={form.image || ""} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </Field>
          <Field id="svc-desc" label="Description" className="sm:col-span-2">
            <Textarea id="svc-desc" rows={2} value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
          <Field id="svc-long" label="Long description" className="sm:col-span-2">
            <Textarea id="svc-long" rows={3} value={form.longDescription || ""} onChange={(e) => setForm({ ...form, longDescription: e.target.value })} />
          </Field>
          <Field id="svc-high" label="Highlights (comma)" optional className="sm:col-span-2">
            <Input id="svc-high" value={Array.isArray(form.highlights) ? form.highlights.join(", ") : form.highlights || ""} onChange={(e) => setForm({ ...form, highlights: e.target.value as unknown as string[] })} />
          </Field>
          <Field id="svc-ben" label="Benefits (comma)" optional className="sm:col-span-2">
            <Input id="svc-ben" value={Array.isArray(form.benefits) ? form.benefits.join(", ") : form.benefits || ""} onChange={(e) => setForm({ ...form, benefits: e.target.value as unknown as string[] })} />
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium text-ink">Stylists who offer this service</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {stylists.map((st) => {
                const active = (form.stylistIds || []).includes(st.id);
                return (
                  <label key={st.id} className={`inline-flex cursor-pointer items-center gap-2 rounded-pill border px-3 py-2 text-xs ${active ? "border-obsidian bg-obsidian text-ivory" : "border-line-strong bg-surface text-ink-soft"}`}>
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => {
                        const ids = form.stylistIds || [];
                        setForm({ ...form, stylistIds: active ? ids.filter((x) => x !== st.id) : [...ids, st.id] });
                      }}
                      className="size-3.5 accent-[#ad916b]"
                    />
                    {st.name}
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
