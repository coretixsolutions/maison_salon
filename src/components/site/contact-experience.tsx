"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, describedBy } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { validateContact, type ContactField } from "@/lib/booking/validation";
import { minutesToTime } from "@/lib/booking/schedule";

const SUBJECTS = ["General question", "First visit", "Bridal enquiry", "Services & pricing", "Feedback"];

const DAYS = [
  { day: 1, label: "Monday" },
  { day: 2, label: "Tuesday" },
  { day: 3, label: "Wednesday" },
  { day: 4, label: "Thursday" },
  { day: 5, label: "Friday" },
  { day: 6, label: "Saturday" },
  { day: 0, label: "Sunday" },
];

/**
 * Contact details and demo contact form. Details come from editable store
 * settings. The form validates locally and never sends data anywhere.
 */
export function ContactExperience() {
  const { data, hydrated } = useDemo();
  const { toast } = useToast();
  const reduce = useReducedMotion();
  const s = data.settings;
  const [values, setValues] = useState({ name: "", email: "", subject: SUBJECTS[0], message: "" });
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (Object.keys(errors).length > 0) {
      const res = validateContact(next);
      setErrors(res.ok ? {} : res.errors);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContact(values);
    if (!res.ok) {
      setErrors(res.errors);
      window.setTimeout(() => {
        document.querySelector<HTMLElement>('[data-contact-form] [aria-invalid="true"]')?.focus();
      }, 30);
      return;
    }
    setErrors({});
    setSent(true);
    toast({
      title: "Message saved locally",
      description: "This is a demo. Nothing was sent to a salon.",
      tone: "success",
    });
  };

  const hoursText = (day: number) => {
    const h = data.availability.salonHours[day];
    if (!h) return "Closed";
    return `${minutesToTime(h.open)} — ${minutesToTime(h.close)}`;
  };

  return (
    <div className="bg-ivory py-16 sm:py-20">
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Details */}
        <section aria-labelledby="contact-details-heading" className="lg:col-span-5">
          <p className="eyebrow text-gold-ink">The atelier</p>
          <h2 id="contact-details-heading" className="mt-3 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-none text-ink">
            Find the house.
          </h2>

          <div className="mt-8 rounded-sm border border-gold/40 bg-champagne/40 p-4 text-sm leading-relaxed text-espresso">
            <strong className="font-semibold">Placeholder details.</strong> The address, telephone number
            and email below are fictional sample values for this portfolio demonstration. They do not
            belong to a real salon and are not monitored. Change them in Dashboard → Settings.
          </div>

          <dl className="mt-8 flex flex-col gap-6 text-sm">
            <div className="flex gap-4">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-ink" />
              <div>
                <dt className="eyebrow text-[9.5px] text-ink-muted">Address (placeholder)</dt>
                <dd className="mt-1.5 not-italic leading-relaxed text-ink">
                  <address>
                    {s.addressLine1}
                    <br />
                    {s.addressLine2}
                    <br />
                    {s.city}, {s.country}
                  </address>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-ink" />
              <div>
                <dt className="eyebrow text-[9.5px] text-ink-muted">Telephone (placeholder)</dt>
                <dd className="mt-1.5 text-ink">{s.phone}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-ink" />
              <div>
                <dt className="eyebrow text-[9.5px] text-ink-muted">Email (placeholder)</dt>
                <dd className="mt-1.5 break-all text-ink">{s.email}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-ink" />
              <div className="flex-1">
                <dt className="eyebrow text-[9.5px] text-ink-muted">Opening hours</dt>
                <dd className="mt-2">
                  <ul className="flex flex-col divide-y divide-line rounded-sm border border-line bg-surface text-sm">
                    {DAYS.map(({ day, label }) => (
                      <li key={day} className="flex items-center justify-between gap-4 px-4 py-2.5">
                        <span className="text-ink-soft">{label}</span>
                        <span className={data.availability.salonHours[day] ? "text-ink" : "text-ink-muted"}>
                          {hydrated ? hoursText(day) : "—"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </div>
          </dl>

          {/* Demo map */}
          <div className="mt-8 overflow-hidden rounded-sm border border-line bg-surface">
            <div className="relative aspect-[16/10]">
              <iframe
                title="Demo map showing a sample location in Paris, France"
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.3422%2C48.8526%2C2.3622%2C48.8606&amp;layer=mapnik&amp;marker=48.8566%2C2.3522"
                className="absolute inset-0 size-full border-0 grayscale-[0.15] contrast-[0.95]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="border-t border-line px-4 py-3 text-xs leading-relaxed text-ink-muted">
              <MapPin aria-hidden="true" className="mr-1.5 inline size-3.5 align-[-2px] text-gold-ink" />
              Demo map only. {s.addressLine1}, {s.city} is a fictional address — no real salon location is shown.
            </p>
          </div>
        </section>

        {/* Form */}
        <section aria-labelledby="contact-form-heading" className="lg:col-span-7">
          <p className="eyebrow text-gold-ink">Write to us · demo</p>
          <h2 id="contact-form-heading" className="mt-3 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-none text-ink">
            Send a message.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
            The form validates locally and shows what a real enquiry flow would feel like. Nothing is
            transmitted or stored — close the page and the message is gone.
          </p>

          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 rounded-sm border border-gold/40 bg-champagne/40 p-6"
                role="status"
              >
              <CheckCircle2 aria-hidden="true" className="size-6 text-gold-ink" />
              <h3 className="mt-3 font-display text-2xl font-light text-ink">Thank you, {values.name.split(" ")[0]}.</h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">
                Your message passed validation. In this demonstration it was <strong>not sent</strong> and
                not saved. In a live salon it would reach the front desk at {s.email}.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button variant="secondary" size="sm" onClick={() => { setSent(false); setValues({ name: "", email: "", subject: SUBJECTS[0], message: "" }); }}>
                  Write another message
                </Button>
                <Link href="/booking" className="inline-flex h-10 items-center text-sm text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold">
                  Book an appointment instead
                </Link>
              </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={submit}
                noValidate
                data-contact-form
                className="mt-8 grid gap-5 rounded-sm border border-line bg-surface p-5 sm:grid-cols-2 sm:p-7"
              >
              <Field id="ct-name" label="Your name" error={errors.name}>
                <Input
                  id="ct-name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy("ct-name", errors.name)}
                  onChange={(e) => update("name", e.target.value)}
                />
              </Field>
              <Field id="ct-email" label="Email" error={errors.email}>
                <Input
                  id="ct-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy("ct-email", errors.email)}
                  onChange={(e) => update("email", e.target.value)}
                />
              </Field>
              <Field id="ct-subject" label="Subject" error={errors.subject} className="sm:col-span-2">
                <Select
                  id="ct-subject"
                  name="subject"
                  value={values.subject}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={describedBy("ct-subject", errors.subject)}
                  onChange={(e) => update("subject", e.target.value)}
                >
                  {SUBJECTS.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field id="ct-message" label="Message" error={errors.message} className="sm:col-span-2">
                <Textarea
                  id="ct-message"
                  name="message"
                  rows={6}
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={describedBy("ct-message", errors.message)}
                  onChange={(e) => update("message", e.target.value)}
                />
              </Field>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-ink-muted">Demo only · the message is not sent or saved.</p>
                <Button type="submit" iconRight={<Send aria-hidden="true" className="size-3.5" />}>
                  Send message
                </Button>
              </div>
              </motion.form>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
