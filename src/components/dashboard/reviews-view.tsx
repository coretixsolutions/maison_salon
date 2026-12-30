"use client";

import { useMemo, useState } from "react";
import { Search, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, controlClass } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { PageHeader, Panel, EmptyBlock } from "@/components/dashboard/ui";
import { Stars } from "@/components/ui/stars";

export function ReviewsView() {
  const { data, addReview, toggleReviewPublished, toggleReviewFeatured, deleteReview } = useDemo();
  const { services, stylists } = useCatalog();
  const { toast } = useToast();

  const [query, setQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ customerName: "", stylistId: "", serviceId: "", rating: 5, text: "" });
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...data.reviews];
    if (ratingFilter !== "all") list = list.filter((r) => r.rating === Number(ratingFilter));
    if (q) list = list.filter((r) => r.customerName.toLowerCase().includes(q) || r.text.toLowerCase().includes(q));
    return list.sort((a, b) => b.date.localeCompare(a.date));
  }, [data.reviews, query, ratingFilter]);

  const serviceName = (id: string) => services.find((s) => s.id === id)?.name ?? "Removed service";
  const stylistName = (id: string) => stylists.find((s) => s.id === id)?.name ?? "Removed stylist";

  const save = () => {
    const r = addReview({
      customerName: form.customerName,
      stylistId: form.stylistId,
      serviceId: form.serviceId,
      rating: Number(form.rating),
      text: form.text,
    });
    if (!r.ok) {
      setError(r.reason);
      toast({ title: "Review not added", description: r.reason, tone: "danger" });
      return;
    }
    toast({ title: "Review added (unpublished)", tone: "success" });
    setOpen(false);
    setForm({ customerName: "", stylistId: "", serviceId: "", rating: 5, text: "" });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reviews"
        description="Fictional sample reviews. Publish or feature them for the public site. Clearly identified as demonstration data."
        actions={<Button onClick={() => { setError(""); setOpen(true); }}>Add review</Button>}
      />

      <Panel>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or text…"
              className="h-10 w-full rounded-md border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            />
          </div>
          <select className="h-10 rounded-md border border-line bg-surface px-3 text-sm" value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
            <option value="all">All ratings</option>
            {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} stars</option>)}
          </select>
        </div>
      </Panel>

      <Panel bodyClassName="p-0">
        {filtered.length === 0 ? (
          <EmptyBlock title="No reviews" body="No reviews match the filters." icon={<Star aria-hidden="true" className="size-5" />} />
        ) : (
          <ul className="divide-y divide-line">
            {filtered.map((r) => (
              <li key={r.id} className="px-4 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Stars rating={r.rating} />
                      <span className="text-sm font-medium text-ink">{r.customerName}</span>
                      <span className="text-xs text-ink-muted">{r.date}</span>
                      {r.published ? <span className="rounded-pill border border-[#3f6b4f]/40 bg-[#3f6b4f]/10 px-2 py-0.5 text-[10px] text-[#2f5540]">Published</span> : <span className="rounded-pill border border-line px-2 py-0.5 text-[10px] text-ink-muted">Draft</span>}
                      {r.featured && <span className="rounded-pill border border-gold/50 bg-gold/10 px-2 py-0.5 text-[10px] text-espresso">Featured</span>}
                    </div>
                    <p className="mt-2 text-sm text-ink-soft">{r.text}</p>
                    <p className="mt-1 text-xs text-ink-muted">{stylistName(r.stylistId)} · {serviceName(r.serviceId)}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Button size="sm" variant="secondary" onClick={() => toggleReviewPublished(r.id)}>
                      {r.published ? "Unpublish" : "Publish"}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => toggleReviewFeatured(r.id)}>
                      {r.featured ? "Unfeature" : "Feature"}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => { deleteReview(r.id); toast({ title: "Review deleted", tone: "success" }); }}>
                      Delete
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Dialog open={open} onClose={() => setOpen(false)} title="Add sample review" size="md">
        {error && <p role="alert" className="mb-4 rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-4 py-3 text-sm text-[#7d281c]">{error}</p>}
        <div className="grid gap-4">
          <Field id="rev-name" label="Customer name">
            <Input id="rev-name" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
          </Field>
          <Field id="rev-stylist" label="Stylist">
            <select id="rev-stylist" className={controlClass} value={form.stylistId} onChange={(e) => setForm({ ...form, stylistId: e.target.value })}>
              <option value="">Choose</option>
              {stylists.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
          <Field id="rev-service" label="Service">
            <select id="rev-service" className={controlClass} value={form.serviceId} onChange={(e) => setForm({ ...form, serviceId: e.target.value })}>
              <option value="">Choose</option>
              {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
          <Field id="rev-rating" label="Rating">
            <select id="rev-rating" className={controlClass} value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}>
              {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
          <Field id="rev-text" label="Review text">
            <Textarea id="rev-text" rows={3} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
          </Field>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={save}>Add review</Button>
        </div>
      </Dialog>
    </div>
  );
}
