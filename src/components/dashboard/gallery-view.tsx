"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, controlClass } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { PageHeader, Panel, EmptyBlock } from "@/components/dashboard/ui";
import { GALLERY_CATEGORIES } from "@/lib/types";
import type { GalleryItem } from "@/lib/types";

export function GalleryView() {
  const { data, addGalleryItem, updateGalleryItem, moveGalleryItem, removeGalleryItem } = useDemo();
  const { toast } = useToast();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [form, setForm] = useState<Partial<GalleryItem>>({});
  const [error, setError] = useState("");

  const openNew = () => {
    setEditing(null);
    setForm({ category: GALLERY_CATEGORIES[0], aspect: "landscape", featured: false, active: true, caption: "", alt: "" });
    setError("");
    setOpen(true);
  };
  const openEdit = (g: GalleryItem) => {
    setEditing(g);
    setForm({ ...g });
    setError("");
    setOpen(true);
  };

  const save = () => {
    if (editing) {
      const r = updateGalleryItem(editing.id, form);
      if (!r.ok) {
        setError(r.reason);
        toast({ title: "Update failed", description: r.reason, tone: "danger" });
        return;
      }
      toast({ title: "Gallery item updated", tone: "success" });
      setOpen(false);
      return;
    }
    const item = {
      id: "",
      slug: form.slug || (form.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: form.title || "",
      caption: form.caption || "",
      category: form.category || GALLERY_CATEGORIES[0],
      image: form.image || "",
      alt: form.alt || "",
      aspect: form.aspect || "landscape",
      featured: Boolean(form.featured),
      active: form.active !== false,
    };
    const r = addGalleryItem(item as Omit<GalleryItem, "id" | "fictional">);
    if (!r.ok) {
      setError(r.reason);
      toast({ title: "Add failed", description: r.reason, tone: "danger" });
      return;
    }
    toast({ title: "Gallery item added", tone: "success" });
    setOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Gallery"
        description="Manage fictional gallery records. Changes reach the public gallery immediately."
        actions={<Button onClick={openNew} iconLeft={<Plus aria-hidden="true" className="size-3.5" />}>Add image record</Button>}
      />

      <Panel bodyClassName="p-0">
        {data.gallery.length === 0 ? (
          <EmptyBlock title="No gallery items" body="Add an image record to get started." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="border-b border-line bg-champagne/40 text-left text-xs uppercase tracking-[0.08em] text-ink-muted">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Aspect</th>
                  <th className="px-4 py-3">Featured</th>
                  <th className="px-4 py-3">Active</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.gallery.map((g, i) => (
                  <tr key={g.id} className="hover:bg-champagne/20">
                    <td className="px-4 py-3 font-medium text-ink">{g.title}</td>
                    <td className="px-4 py-3 text-ink-soft">{g.category}</td>
                    <td className="px-4 py-3 text-ink-soft">{g.aspect}</td>
                    <td className="px-4 py-3 text-ink-soft">{g.featured ? "Yes" : "—"}</td>
                    <td className="px-4 py-3 text-ink-soft">{g.active !== false ? "Active" : "Hidden"}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button type="button" onClick={() => moveGalleryItem(g.id, -1)} disabled={i === 0} className="rounded-sm border border-line px-2 py-1.5 text-xs text-ink-soft hover:bg-champagne disabled:opacity-40">
                          <ArrowUp aria-hidden="true" className="size-3.5" />
                        </button>
                        <button type="button" onClick={() => moveGalleryItem(g.id, 1)} disabled={i === data.gallery.length - 1} className="rounded-sm border border-line px-2 py-1.5 text-xs text-ink-soft hover:bg-champagne disabled:opacity-40">
                          <ArrowDown aria-hidden="true" className="size-3.5" />
                        </button>
                        <button type="button" onClick={() => openEdit(g)} className="rounded-sm border border-line px-2.5 py-1.5 text-xs text-ink-soft hover:bg-champagne">
                          <Pencil aria-hidden="true" className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Remove ${g.title}?`)) removeGalleryItem(g.id);
                          }}
                          className="rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-2.5 py-1.5 text-xs text-[#7d281c] hover:bg-[#9a3324]/15"
                        >
                          <Trash2 aria-hidden="true" className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? "Edit gallery item" : "Add gallery item"} size="lg">
        {error && <p role="alert" className="mb-4 rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-4 py-3 text-sm text-[#7d281c]">{error}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="gal-title" label="Title">
            <Input id="gal-title" value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </Field>
          <Field id="gal-slug" label="Slug" optional>
            <Input id="gal-slug" value={form.slug || ""} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </Field>
          <Field id="gal-cat" label="Category">
            <select id="gal-cat" className={controlClass} value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value as GalleryItem["category"] })}>
              {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field id="gal-aspect" label="Aspect">
            <select id="gal-aspect" className={controlClass} value={form.aspect || "landscape"} onChange={(e) => setForm({ ...form, aspect: e.target.value as GalleryItem["aspect"] })}>
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
              <option value="square">Square</option>
            </select>
          </Field>
          <Field id="gal-img" label="Image path" className="sm:col-span-2">
            <Input id="gal-img" value={form.image || ""} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </Field>
          <Field id="gal-alt" label="Alt text" className="sm:col-span-2">
            <Input id="gal-alt" value={form.alt || ""} onChange={(e) => setForm({ ...form, alt: e.target.value })} />
          </Field>
          <Field id="gal-cap" label="Caption" className="sm:col-span-2">
            <Textarea id="gal-cap" rows={2} value={form.caption || ""} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={Boolean(form.featured)} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="size-4 accent-[#211c19]" />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.active !== false} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="size-4 accent-[#211c19]" />
            Active
          </label>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={save}>Save</Button>
        </div>
      </Dialog>
    </div>
  );
}
