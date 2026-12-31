"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Lock,
  Plus,
  Sparkles,
  User,
} from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, describedBy } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StylistPortrait } from "@/components/stylists/stylist-portrait";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import {
  getAvailableDates,
  getAvailableSlots,
  getEligibleStylists,
  totalDuration,
  totalPrice,
} from "@/lib/booking/engine";
import { validateCustomer } from "@/lib/booking/validation";
import { addDays, cn, formatDuration, formatLongDate, formatPrice, formatShortDate, parseISODate, toISODate } from "@/lib/utils";
import { useMounted } from "@/hooks/use-safe-motion";
import type { Booking } from "@/lib/types";

const STEPS = [
  { id: "service", label: "Service" },
  { id: "stylist", label: "Stylist" },
  { id: "time", label: "Date & time" },
  { id: "details", label: "Your details" },
  { id: "review", label: "Review" },
  { id: "confirm", label: "Confirmed" },
] as const;

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEK_HEAD = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

interface CustomerForm {
  name: string;
  email: string;
  phone: string;
  notes: string;
}

/** Six-step booking journey. All rules come from the central booking engine. */
export function BookingWizard() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data, hydrated, createBooking, role } = useDemo();
  const { services, stylists, addOns } = useCatalog();
  const { toast } = useToast();
  const reduce = useReducedMotion();
  const mounted = useMounted();

  const [step, setStep] = useState(0);
  const [serviceIds, setServiceIds] = useState<string[]>([]);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [stylistChoice, setStylistChoice] = useState<string>("any");
  const [dateISO, setDateISO] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [resolvedStylistId, setResolvedStylistId] = useState<string>("");
  const [customer, setCustomer] = useState<CustomerForm>({ name: "", email: "", phone: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerForm, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof CustomerForm, boolean>>>({});
  const [formError, setFormError] = useState("");
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const [monthOffset, setMonthOffset] = useState(0);
  const [preselectNote, setPreselectNote] = useState("");
  const submitting = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const now = useMemo(() => (mounted ? new Date() : new Date(2026, 11, 29, 12, 0, 0)), [mounted]);
  const today = toISODate(now);
  const { slotStepMinutes, bufferMinutes, bookingLeadDays: leadDays } = data.settings;
  const { breaks, leave, salonHours: hours } = data.availability;

  /* ----------------------- Preselection from URL ----------------------- */
  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
    const notes: string[] = [];
    const s = searchParams.get("service");
    const st = searchParams.get("stylist");
    let nextService = "";
    let nextStylist = "any";
    if (s) {
      const found = services.find((x) => x.slug === s);
      if (found) nextService = found.id;
      else notes.push("The service in your link is not available. Choose another below.");
    }
    if (st) {
      const found = stylists.find((x) => x.slug === st);
      if (found) nextStylist = found.id;
      else notes.push("The stylist in your link is not available.");
    }
    if (nextService && nextStylist !== "any") {
      const svc = services.find((x) => x.id === nextService);
      if (svc && !svc.stylistIds.includes(nextStylist)) {
        notes.push("That stylist does not offer the selected service. Choose a stylist who does.");
        nextStylist = "any";
      }
    }
    if (nextService) setServiceIds([nextService]);
    if (nextStylist !== "any") setStylistChoice(nextStylist);
    if (notes.length > 0) setPreselectNote(notes.join(" "));
    }, 0);
    return () => window.clearTimeout(timer);
    // Preselection runs once, when stored data is ready.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const selectedServices = useMemo(() => services.filter((s) => serviceIds.includes(s.id)), [serviceIds, services]);
  const hasService = selectedServices.length > 0;
  const compatibleAddOns = useMemo(
    () =>
      hasService
        ? addOns.filter(
            (a) =>
              a.appliesTo === "all" ||
              (a.appliesTo as string[]).some((id) => serviceIds.includes(id)),
          )
        : [],
    [hasService, addOns, serviceIds],
  );
  const eligibleStylists = useMemo(
    () => (hasService ? getEligibleStylists(serviceIds, stylists, services) : []),
    [hasService, serviceIds, stylists, services],
  );
  const durationMin = hasService ? totalDuration(serviceIds, services, addOnIds, addOns) : 0;
  const price = hasService ? totalPrice(serviceIds, services, addOnIds, addOns) : 0;

  const stylistForSlots = useMemo(() => {
    if (stylistChoice !== "any") return stylistChoice;
    return "any" as const;
  }, [stylistChoice]);

  /* --------------------------- Available dates -------------------------- */
  const availableDates = useMemo(() => {
    if (!hasService || !hydrated) return new Set<string>();
    const list = getAvailableDates({
      stylistId: stylistForSlots,
      durationMin,
      bookings: data.bookings,
      stylists,
      serviceIds,
      services,
      slotStepMinutes,
      bufferMinutes,
      breaks,
      leave,
      hours,
      leadDays,
      fromISO: today,
      now,
    });
    return new Set(list);
  }, [hasService, hydrated, stylistForSlots, durationMin, data.bookings, stylists, services, slotStepMinutes, bufferMinutes, breaks, leave, hours, leadDays, today, now, serviceIds]);

  const slots = useMemo(() => {
    if (!hasService || !dateISO || !hydrated) return [];
    return getAvailableSlots({
      dateISO,
      stylistId: stylistForSlots,
      durationMin,
      bookings: data.bookings,
      stylists,
      serviceIds,
      services,
      slotStepMinutes,
      bufferMinutes,
      breaks,
      leave,
      hours,
      now,
    });
  }, [hasService, dateISO, stylistForSlots, durationMin, data.bookings, stylists, services, slotStepMinutes, bufferMinutes, breaks, leave, hours, hydrated, now, serviceIds]);

  /* Move focus to the step heading on step change (after first render). */
  const previousStep = useRef(step);
  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      headingRef.current?.focus({ preventScroll: false });
    }
  }, [step]);

  /* ------------------------------ Actions ------------------------------ */

  const toggleService = (id: string) => {
    setServiceIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      // Prune add-ons that are no longer compatible with any selected service.
      setAddOnIds((prevAddOns) =>
        prevAddOns.filter((aid) => {
          const a = addOns.find((x) => x.id === aid);
          if (!a) return false;
          if (a.appliesTo === "all") return true;
          return (a.appliesTo as string[]).some((sid) => next.includes(sid));
        }),
      );
      // Reset stylist if they cannot perform all selected services.
      if (stylistChoice !== "any") {
        const eligible = getEligibleStylists(next, stylists, services);
        if (!eligible.some((s) => s.id === stylistChoice)) {
          setStylistChoice("any");
        }
      }
      return next;
    });
    setTime("");
    setResolvedStylistId("");
  };

  const selectStylist = (id: string) => {
    setStylistChoice(id);
    setTime("");
    setResolvedStylistId("");
  };

  const toggleAddOn = (id: string) => {
    setAddOnIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setTime("");
    setResolvedStylistId("");
  };

  const selectSlot = (slotTime: string, suggestedStylistId: string) => {
    setTime(slotTime);
    setResolvedStylistId(suggestedStylistId);
    setFormError("");
  };

  const validateDetails = useCallback(
    (values: CustomerForm) => {
      const result = validateCustomer(values);
      if (!result.ok) {
        setErrors(result.errors);
        return false;
      }
      setErrors({});
      return true;
    },
    [],
  );

  const goNext = () => {
    setFormError("");
    if (step === 0) {
      if (!hasService) return setFormError("Choose at least one service to continue.");
    }
    if (step === 1) {
      if (stylistChoice !== "any" && !eligibleStylists.some((s) => s.id === stylistChoice)) {
        setStylistChoice("any");
      }
    }
    if (step === 2) {
      if (!dateISO || !time) return setFormError("Choose a date and an available time.");
    }
    if (step === 3) {
      if (!validateDetails(customer)) {
        focusFirstError();
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const goBack = () => {
    setFormError("");
    setStep((s) => Math.max(0, s - 1));
  };

  const focusFirstError = () => {
    window.setTimeout(() => {
      const first = document.querySelector<HTMLElement>('[data-booking-form] [aria-invalid="true"]');
      first?.focus();
    }, 30);
  };

  const confirm = () => {
    if (submitting.current || !hasService || confirmed) return;
    if (!validateDetails(customer)) {
      setStep(3);
      focusFirstError();
      return;
    }
    if (!dateISO || !time) {
      setStep(2);
      setFormError("Choose a date and an available time.");
      return;
    }
    submitting.current = true;
    // Re-check every rule right before saving (stale selections, overlaps, hours, leave, breaks).
    const result = createBooking({
      customer: { name: customer.name, email: customer.email, phone: customer.phone },
      serviceIds,
      addOnIds,
      stylistId: resolvedStylistId || stylistChoice,
      dateISO,
      time,
      notes: customer.notes,
    });
    submitting.current = false;
    if (!result.ok) {
      const msg = result.reason;
      if (/service/i.test(msg)) {
        setFormError(msg);
        setStep(0);
      } else if (/stylist/i.test(msg)) {
        setFormError(msg);
        setStep(1);
      } else {
        setFormError(msg);
        setStep(2);
        // Re-read availability: the slot may have just been taken.
        setTime("");
        setResolvedStylistId("");
      }
      toast({ title: "Booking not confirmed", description: msg, tone: "danger" });
      return;
    }
    setConfirmed(result.value);
    setStep(5);
    toast({ title: "Appointment reserved", description: `Reference ${result.value.reference}`, tone: "success" });
  };

  const restart = () => {
    setConfirmed(null);
    setStep(0);
    setServiceIds([]);
    setAddOnIds([]);
    setStylistChoice("any");
    setDateISO("");
    setTime("");
    setResolvedStylistId("");
    setCustomer({ name: "", email: "", phone: "", notes: "" });
    setErrors({});
    setTouched({});
    setPreselectNote("");
    setMonthOffset(0);
    router.replace("/booking", { scroll: false });
  };

  /* ------------------------------ Calendar ----------------------------- */
  const calendar = useMemo(() => {
    const base = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const year = base.getFullYear();
    const month = base.getMonth();
    const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ iso: string; day: number } | null> = [];
    for (let i = 0; i < firstDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      cells.push({ iso, day: d });
    }
    return { label: `${MONTHS[month]} ${year}`, cells, canPrev: monthOffset > 0, canNext: monthOffset < 2 };
  }, [now, monthOffset]);

  const chosenStylist =
    stylists.find((s) => s.id === (resolvedStylistId || stylistChoice)) ?? null;
  const chosenAddOns = addOns.filter((a) => addOnIds.includes(a.id));
  const stepErrorId = "booking-step-error";

  return (
    <div className="container-editorial py-10 sm:py-14">
      {/* Progress */}
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-line pb-6" aria-label="Booking progress">
        {STEPS.map((s, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={s.id} className="flex items-center gap-2">
              <span
                aria-current={current ? "step" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-pill px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors",
                  current && "bg-obsidian text-ivory",
                  done && "text-espresso",
                  !current && !done && "text-ink-muted",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-5 items-center justify-center rounded-full text-[10px]",
                    current ? "bg-ivory/20 text-ivory" : done ? "bg-gold/25 text-gold-ink" : "border border-line-strong",
                  )}
                >
                  {done ? <Check className="size-3" /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sr-only sm:hidden">
                  {done ? "completed" : current ? "current step" : "upcoming"}
                </span>
              </span>
              {i < STEPS.length - 1 && <span aria-hidden="true" className="hidden h-px w-4 bg-line-strong sm:block" />}
            </li>
          );
        })}
      </ol>

      {!mounted || !hydrated ? (
        <div className="mt-10 animate-pulse space-y-4" aria-hidden="true">
          <div className="h-10 w-2/3 rounded-sm bg-champagne" />
          <div className="h-48 rounded-sm bg-champagne/70" />
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <section className="lg:col-span-8" aria-live="polite">
            {preselectNote && step < 5 && (
              <p className="mb-6 flex items-start gap-2 rounded-sm border border-gold/40 bg-champagne/40 px-4 py-3 text-sm text-espresso">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-ink" />
                {preselectNote}
              </p>
            )}

            {formError && step !== 3 && step !== 5 && (
              <p
                id={stepErrorId}
                role="alert"
                className="mb-6 rounded-sm border border-[#9a3324]/40 bg-[#9a3324]/8 px-4 py-3 text-sm text-[#7d281c]"
              >
                {formError}
              </p>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -12 }}
                transition={{ duration: reduce ? 0.12 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* STEP 1 — SERVICE */}
                {step === 0 && (
                  <div>
                    <p className="eyebrow text-gold-ink">Step 1 of 5</p>
                    <h2 ref={headingRef} tabIndex={-1} className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-none text-ink outline-none">
                      Choose your service.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                      Sample prices and durations. Changing the service updates the time needed and
                      the total below.
                    </p>

                    <fieldset className="mt-8">
                      <legend className="sr-only">Service</legend>
                      <div className="flex flex-col gap-3">
                        {services.map((s) => {
                          const active = serviceIds.includes(s.id);
                          return (
                            <label
                              key={s.id}
                              className={cn(
                                "flex cursor-pointer items-start gap-4 rounded-sm border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold sm:items-center",
                                active ? "border-obsidian bg-surface shadow-[var(--shadow-soft)]" : "border-line bg-surface/60 hover:border-line-strong",
                              )}
                            >
                              <input
                                type="checkbox"
                                name="service"
                                value={s.id}
                                checked={active}
                                onChange={() => toggleService(s.id)}
                                className="mt-1.5 size-4 accent-[#211c19] sm:mt-0"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="eyebrow block text-[9.5px] text-gold-ink">{s.category}</span>
                                <span className="mt-1 block font-display text-xl leading-tight text-ink">{s.name}</span>
                                <span className="mt-1 block text-sm text-ink-soft">{s.description}</span>
                              </span>
                              <span className="shrink-0 text-right text-sm">
                                <span className="block font-display text-2xl leading-none text-ink">{formatPrice(s.priceFrom)}</span>
                                <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-ink-muted">
                                  <Clock aria-hidden="true" className="size-3" />
                                  {formatDuration(s.durationMin)}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {hasService && compatibleAddOns.length > 0 && (
                      <fieldset className="mt-8">
                        <legend className="font-display text-2xl font-light text-ink">
                          Optional add-ons
                        </legend>
                        <p className="mt-1 text-sm text-ink-soft">Only extras compatible with the selected services are shown.</p>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          {compatibleAddOns.map((a) => {
                            const active = addOnIds.includes(a.id);
                            return (
                              <label
                                key={a.id}
                                className={cn(
                                  "flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold",
                                  active ? "border-obsidian bg-surface" : "border-line bg-surface/60 hover:border-line-strong",
                                )}
                              >
                                <input
                                  type="checkbox"
                                  checked={active}
                                  onChange={() => toggleAddOn(a.id)}
                                  className="mt-1 size-4 accent-[#211c19]"
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="flex items-center gap-1.5 text-sm font-medium text-ink">
                                    <Plus aria-hidden="true" className="size-3.5 text-gold-ink" />
                                    {a.name}
                                  </span>
                                  <span className="mt-1 block text-xs leading-relaxed text-ink-muted">{a.description}</span>
                                </span>
                                <span className="shrink-0 text-right text-xs text-espresso">
                                  +{formatPrice(a.price)}
                                  <span className="block text-ink-muted">+{formatDuration(a.durationMin)}</span>
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                    )}
                  </div>
                )}

                {/* STEP 2 — STYLIST */}
                {step === 1 && hasService && (
                  <div>
                    <p className="eyebrow text-gold-ink">Step 2 of 5</p>
                    <h2 ref={headingRef} tabIndex={-1} className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-none text-ink outline-none">
                      Choose a stylist.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                      Only artists who offer every selected service are shown.
                    </p>

                    <fieldset className="mt-8">
                      <legend className="sr-only">Stylist</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold",
                            stylistChoice === "any" ? "border-obsidian bg-surface shadow-[var(--shadow-soft)]" : "border-line bg-surface/60 hover:border-line-strong",
                          )}
                        >
                          <input
                            type="radio"
                            name="stylist"
                            value="any"
                            checked={stylistChoice === "any"}
                            onChange={() => selectStylist("any")}
                            className="mt-1.5 size-4 accent-[#211c19]"
                          />
                          <span>
                            <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                              <Sparkles aria-hidden="true" className="size-4 text-gold-ink" />
                              First available
                            </span>
                            <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                              More times to choose from. We suggest the right stylist for the slot.
                            </span>
                          </span>
                        </label>

                        {eligibleStylists.map((st) => {
                          const active = stylistChoice === st.id;
                          return (
                            <label
                              key={st.id}
                              className={cn(
                                "flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold",
                                active ? "border-obsidian bg-surface shadow-[var(--shadow-soft)]" : "border-line bg-surface/60 hover:border-line-strong",
                              )}
                            >
                              <input
                                type="radio"
                                name="stylist"
                                value={st.id}
                                checked={active}
                                onChange={() => selectStylist(st.id)}
                                className="mt-1.5 size-4 accent-[#211c19]"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="flex items-start gap-3">
                                  <span className="block w-12 shrink-0">
                                    <StylistPortrait stylist={st} aspect="portrait" sizes="48px" className="!rounded-sm" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block font-display text-xl leading-tight text-ink">{st.name}</span>
                                    <span className="eyebrow block text-[9px] text-gold-ink">{st.role}</span>
                                    <span className="mt-1 block text-xs leading-relaxed text-ink-soft">
                                      {st.specialties.join(" · ")}
                                    </span>
                                  </span>
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </div>
                )}

                {/* STEP 3 — DATE & TIME */}
                {step === 2 && hasService && (
                  <div>
                    <p className="eyebrow text-gold-ink">Step 3 of 5</p>
                    <h2 ref={headingRef} tabIndex={-1} className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-none text-ink outline-none">
                      Choose a date and time.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                      {formatDuration(durationMin)} needed. Open days, stylist rota, breaks, leave and
                      existing appointments are already applied.
                    </p>

                    <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                      <div>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setMonthOffset((m) => Math.max(0, m - 1))}
                            disabled={!calendar.canPrev}
                            aria-label="Previous month"
                            className="inline-flex size-11 items-center justify-center rounded-pill border border-line-strong text-ink transition-colors hover:bg-champagne disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            <ChevronLeft aria-hidden="true" className="size-4" />
                          </button>
                          <p aria-live="polite" className="font-display text-2xl text-ink">
                            {calendar.label}
                          </p>
                          <button
                            type="button"
                            onClick={() => setMonthOffset((m) => Math.min(2, m + 1))}
                            disabled={!calendar.canNext}
                            aria-label="Next month"
                            className="inline-flex size-11 items-center justify-center rounded-pill border border-line-strong text-ink transition-colors hover:bg-champagne disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            <ChevronRight aria-hidden="true" className="size-4" />
                          </button>
                        </div>
                        <div className="mt-4 grid grid-cols-7 gap-1 text-center" role="group" aria-label={`Calendar for ${calendar.label}`}>
                          {WEEK_HEAD.map((d) => (
                            <span key={d} aria-hidden="true" className="pb-1 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                              {d}
                            </span>
                          ))}
                          {calendar.cells.map((cell, i) => {
                            if (!cell) return <span key={`empty-${i}`} aria-hidden="true" />;
                            const available = availableDates.has(cell.iso);
                            const selected = dateISO === cell.iso;
                            const isToday = cell.iso === today;
                            return (
                              <button
                                key={cell.iso}
                                type="button"
                                disabled={!available}
                                aria-pressed={selected}
                                aria-label={`${formatLongDate(cell.iso)}${isToday ? " (today)" : ""}${available ? ", available" : ", not available"}`}
                                onClick={() => {
                                  setDateISO(cell.iso);
                                  setTime("");
                                  setResolvedStylistId("");
                                  setFormError("");
                                }}
                                className={cn(
                                  "relative flex min-h-11 items-center justify-center rounded-sm text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-12",
                                  selected
                                    ? "bg-obsidian font-semibold text-ivory"
                                    : available
                                      ? "bg-surface text-ink hover:bg-champagne"
                                      : "cursor-not-allowed text-ink-muted/45 line-through",
                                  isToday && !selected && "ring-1 ring-inset ring-gold",
                                )}
                              >
                                {cell.day}
                              </button>
                            );
                          })}
                        </div>
                        <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink-muted">
                          <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="size-2.5 rounded-sm bg-surface ring-1 ring-line-strong" /> Available</span>
                          <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="size-2.5 rounded-sm bg-obsidian" /> Selected</span>
                          <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="size-2.5 rounded-sm ring-1 ring-gold" /> Today</span>
                        </p>
                      </div>

                      <div aria-live="polite">
                        <h3 className="font-display text-2xl font-light text-ink">
                          {dateISO ? formatLongDate(dateISO) : "Select a date"}
                        </h3>
                        {!dateISO ? (
                          <div className="mt-4 flex flex-col items-center justify-center rounded-sm border border-dashed border-line-strong px-6 py-12 text-center">
                            <CalendarDays aria-hidden="true" className="size-6 text-gold-ink" />
                            <p className="mt-3 text-sm text-ink-soft">
                              Available times will appear here after you choose a date.
                            </p>
                          </div>
                        ) : slots.length === 0 ? (
                          <div className="mt-4 rounded-sm border border-dashed border-line-strong px-6 py-10 text-center">
                            <p className="text-sm text-ink-soft">
                              No times left on this date for {stylistChoice === "any" ? "any eligible stylist" : chosenStylist?.name}.
                            </p>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="mt-3"
                              onClick={() => setMonthOffset((m) => Math.min(2, m + 1))}
                            >
                              Look at next month
                            </Button>
                          </div>
                        ) : (
                          <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-3">
                            {slots.map((slot) => {
                              const active = time === slot.time;
                              return (
                                <li key={slot.time}>
                                  <button
                                    type="button"
                                    aria-pressed={active}
                                    aria-label={`${slot.time}${stylistChoice === "any" ? ` with ${stylists.find((s) => s.id === slot.stylistId)?.name ?? "a stylist"}` : ""}`}
                                    onClick={() => selectSlot(slot.time, slot.stylistId)}
                                    className={cn(
                                      "min-h-11 w-full rounded-sm border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                                      active
                                        ? "border-obsidian bg-obsidian text-ivory"
                                        : "border-line-strong bg-surface text-ink hover:border-espresso hover:bg-champagne",
                                    )}
                                  >
                                    {slot.time}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4 — CUSTOMER INFO */}
                {step === 3 && (
                  <div data-booking-form>
                    <p className="eyebrow text-gold-ink">Step 4 of 5</p>
                    <h2 ref={headingRef} tabIndex={-1} className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-none text-ink outline-none">
                      Your details.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                      Stored only in this browser for this demonstration. No real email or SMS is sent.
                    </p>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                      <Field id="bk-name" label="Full name" error={errors.name} className="sm:col-span-2">
                        <Input
                          id="bk-name"
                          name="name"
                          autoComplete="name"
                          value={customer.name}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={describedBy("bk-name", errors.name)}
                          onChange={(e) => {
                            const next = { ...customer, name: e.target.value };
                            setCustomer(next);
                            if (touched.name) validateDetails(next);
                          }}
                          onBlur={() => {
                            setTouched((t) => ({ ...t, name: true }));
                            validateDetails(customer);
                          }}
                        />
                      </Field>
                      <Field id="bk-email" label="Email" error={errors.email}>
                        <Input
                          id="bk-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          value={customer.email}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={describedBy("bk-email", errors.email)}
                          onChange={(e) => {
                            const next = { ...customer, email: e.target.value };
                            setCustomer(next);
                            if (touched.email) validateDetails(next);
                          }}
                          onBlur={() => {
                            setTouched((t) => ({ ...t, email: true }));
                            validateDetails(customer);
                          }}
                        />
                      </Field>
                      <Field id="bk-phone" label="Telephone" error={errors.phone}>
                        <Input
                          id="bk-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+33 6 12 34 56 78"
                          value={customer.phone}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={describedBy("bk-phone", errors.phone)}
                          onChange={(e) => {
                            const next = { ...customer, phone: e.target.value };
                            setCustomer(next);
                            if (touched.phone) validateDetails(next);
                          }}
                          onBlur={() => {
                            setTouched((t) => ({ ...t, phone: true }));
                            validateDetails(customer);
                          }}
                        />
                      </Field>
                      <Field id="bk-notes" label="Notes for the salon" optional error={errors.notes} className="sm:col-span-2">
                        <Textarea
                          id="bk-notes"
                          name="notes"
                          placeholder="Hair history, allergies, or anything we should know."
                          value={customer.notes}
                          aria-invalid={Boolean(errors.notes)}
                          aria-describedby={describedBy("bk-notes", errors.notes)}
                          onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                        />
                      </Field>
                    </div>
                    <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                      <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-gold-ink" />
                      This is a portfolio demonstration, not a secure booking service. Your details stay in
                      this browser and can be removed with “Reset demo data” on the Privacy page.
                    </p>
                  </div>
                )}

                {/* STEP 5 — REVIEW */}
                {step === 4 && hasService && (
                  <div>
                    <p className="eyebrow text-gold-ink">Step 5 of 5</p>
                    <h2 ref={headingRef} tabIndex={-1} className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-none text-ink outline-none">
                      Review your appointment.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                      Check the details below. You can go back to change any step.
                    </p>

                    <dl className="mt-8 divide-y divide-line rounded-sm border border-line bg-surface">
                      <ReviewRow label="Service" onEdit={() => setStep(0)}>
                        <span className="font-medium text-ink">{selectedServices.map((s) => s.name).join(", ")}</span>
                        <span className="block text-sm text-ink-soft">
                          {selectedServices.map((s) => s.category).join(", ")} · {formatDuration(durationMin)}
                        </span>
                        {chosenAddOns.length > 0 && (
                          <span className="mt-1 block text-sm text-ink-soft">
                            Add-ons: {chosenAddOns.map((a) => a.name).join(", ")}
                          </span>
                        )}
                      </ReviewRow>
                      <ReviewRow label="Stylist" onEdit={() => setStep(1)}>
                        {chosenStylist ? (
                          <>
                            <span className="font-medium text-ink">{chosenStylist.name}</span>
                            <span className="block text-sm text-ink-soft">{chosenStylist.role}</span>
                          </>
                        ) : (
                          <span className="text-ink-soft">First available (suggested by the salon)</span>
                        )}
                      </ReviewRow>
                      <ReviewRow label="Date & time" onEdit={() => setStep(2)}>
                        <span className="font-medium text-ink">
                          {dateISO ? formatLongDate(dateISO) : "—"} at {time || "—"}
                        </span>
                        <span className="block text-sm text-ink-soft">
                          Ends around {time ? endLabel(time, durationMin) : "—"}
                        </span>
                      </ReviewRow>
                      <ReviewRow label="Your details" onEdit={() => setStep(3)}>
                        <span className="font-medium text-ink">{customer.name}</span>
                        <span className="block text-sm text-ink-soft">{customer.email}</span>
                        <span className="block text-sm text-ink-soft">{customer.phone}</span>
                        {customer.notes.trim() && (
                          <span className="mt-1 block text-sm italic text-ink-soft">“{customer.notes.trim()}”</span>
                        )}
                      </ReviewRow>
                      <div className="flex items-baseline justify-between gap-4 px-4 py-5 sm:px-6">
                        <dt className="eyebrow text-[10px] text-gold-ink">Sample total</dt>
                        <dd className="font-display text-4xl leading-none text-ink">{formatPrice(price)}</dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                      Sample price only. No payment is taken. The slot is checked again when you confirm.
                    </p>
                  </div>
                )}

                {/* STEP 6 — CONFIRMATION */}
                {step === 5 && confirmed && (
                  <div data-testid="booking-confirmation">
                    <motion.span
                      initial={reduce ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="inline-flex size-14 items-center justify-center rounded-full bg-gold/20 text-gold-ink"
                    >
                      <Check aria-hidden="true" className="size-6" />
                    </motion.span>
                    <p className="eyebrow mt-6 text-gold-ink">Appointment reserved · demo</p>
                    <h2 ref={headingRef} tabIndex={-1} className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] font-light leading-[0.98] text-ink outline-none">
                      Thank you, {confirmed.customer.name.split(" ")[0]}.
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
                      Your booking is saved in this browser only. Keep the reference below. The salon
                      team is not notified because this is a portfolio demonstration.
                    </p>

                    <div className="mt-8 rounded-sm border border-line bg-surface p-6">
                      <p className="eyebrow text-[10px] text-gold-ink">Confirmation reference</p>
                      <p data-testid="booking-reference" className="mt-2 font-display text-4xl tracking-wide text-ink">
                        {confirmed.reference}
                      </p>
                      <dl className="mt-6 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="eyebrow text-[9.5px] text-ink-muted">Service</dt>
                          <dd className="mt-1 text-ink">
                            {confirmed.serviceIds
                              .map((id) => services.find((s) => s.id === id)?.name ?? "Service")
                              .join(", ")}
                          </dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-[9.5px] text-ink-muted">Stylist</dt>
                          <dd className="mt-1 text-ink">
                            {stylists.find((s) => s.id === confirmed.stylistId)?.name ?? "Stylist"}
                          </dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-[9.5px] text-ink-muted">Date & time</dt>
                          <dd className="mt-1 text-ink">
                            {formatLongDate(confirmed.date)} at {confirmed.time}
                          </dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-[9.5px] text-ink-muted">Duration & sample price</dt>
                          <dd className="mt-1 text-ink">
                            {formatDuration(confirmed.durationMin)} · {formatPrice(confirmed.totalPrice)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 rounded-sm border border-gold/40 bg-champagne/40 p-5">
                      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <Info aria-hidden="true" className="size-4 text-gold-ink" />
                        No real email or SMS was sent
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        This demonstration does not send messages. Manage this booking any time in “My
                        appointments” on this browser.
                      </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <ButtonLink href="/my-appointments" iconRight={<ArrowRight aria-hidden="true" className="size-4" />}>
                        Manage my appointments
                      </ButtonLink>
                      <Button variant="secondary" onClick={restart}>
                        Book another visit
                      </Button>
                      <ButtonLink href="/services" variant="ghost">
                        Back to services
                      </ButtonLink>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            {step < 5 && (
              <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                {step > 0 ? (
                  <Button variant="ghost" onClick={goBack} iconLeft={<ArrowLeft aria-hidden="true" className="size-4" />}>
                    Back
                  </Button>
                ) : (
                  <Link href="/services" className="text-sm text-ink underline decoration-gold/70 underline-offset-[6px] hover:decoration-gold">
                    Browse services
                  </Link>
                )}
                {step < 4 ? (
                  <Button
                    onClick={goNext}
                    iconRight={<ArrowRight aria-hidden="true" className="size-4" />}
                    disabled={step === 0 && !hasService}
                  >
                    Continue
                  </Button>
                ) : (
                  <Button
                    onClick={confirm}
                    size="lg"
                    iconLeft={<Lock aria-hidden="true" className="size-3.5" />}
                    data-testid="confirm-booking"
                  >
                    Confirm booking
                  </Button>
                )}
              </div>
            )}
          </section>

          {/* Live summary */}
          {step < 5 && (
            <aside aria-label="Booking summary" className="lg:col-span-4">
              <div className="sticky top-24 rounded-sm border border-line bg-surface p-6 shadow-[var(--shadow-soft)]">
                <p className="eyebrow text-[10px] text-gold-ink">Your visit</p>
                {hasService ? (
                  <>
                    <h3 className="mt-2 font-display text-[1.8rem] font-light leading-tight text-ink">{selectedServices.map((s) => s.name).join(", ")}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{selectedServices.map((s) => s.category).join(", ")}</p>
                  </>
                ) : (
                  <p className="mt-2 text-sm italic text-ink-muted">No service chosen yet.</p>
                )}
                <dl className="mt-5 flex flex-col gap-3 border-t border-line pt-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-1.5 text-ink-muted"><Clock aria-hidden="true" className="size-3.5" /> Duration</dt>
                    <dd className="text-ink">{durationMin > 0 ? formatDuration(durationMin) : "—"}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-1.5 text-ink-muted"><User aria-hidden="true" className="size-3.5" /> Stylist</dt>
                    <dd className="text-right text-ink">
                      {chosenStylist ? chosenStylist.name : stylistChoice === "any" && hasService ? "First available" : "—"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-1.5 text-ink-muted"><CalendarDays aria-hidden="true" className="size-3.5" /> When</dt>
                    <dd className="text-right text-ink">
                      {dateISO ? `${formatShortDate(dateISO)}${time ? `, ${time}` : ""}` : "—"}
                    </dd>
                  </div>
                  {chosenAddOns.length > 0 && (
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-ink-muted">Add-ons</dt>
                      <dd className="text-right text-ink">{chosenAddOns.map((a) => a.name).join(", ")}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-line pt-4">
                  <span className="eyebrow text-[10px] text-gold-ink">Sample total</span>
                  <span className="font-display text-3xl leading-none text-ink">{price > 0 ? formatPrice(price) : "—"}</span>
                </div>
                {role && (
                  <p className="mt-4 text-xs text-ink-muted">Signed in as staff ({role}). Viewing the public booking flow.</p>
                )}
              </div>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}

function ReviewRow({
  label,
  onEdit,
  children,
}: {
  label: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 px-4 py-4 sm:px-6">
      <div className="min-w-0">
        <dt className="eyebrow text-[9.5px] text-ink-muted">{label}</dt>
        <dd className="mt-1.5">{children}</dd>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 rounded-pill border border-line-strong px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-espresso transition-colors hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        Edit<span className="sr-only"> {label}</span>
      </button>
    </div>
  );
}

function endLabel(time: string, durationMin: number) {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + durationMin;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

void parseISODate;
void addDays;
