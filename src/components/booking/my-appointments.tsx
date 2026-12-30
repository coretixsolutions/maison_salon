"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarClock, CalendarX2, CheckCircle2, Clock, Lock, Search, XCircle } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { useCatalog } from "@/lib/store/use-catalog";
import { readStoredEmail } from "@/lib/store/persistence";
import { getAvailableDates, getAvailableSlots } from "@/lib/booking/engine";
import {
  cn,
  formatDuration,
  formatLongDate,
  formatPrice,
  formatShortDate,
  toISODate,
} from "@/lib/utils";
import { useMounted } from "@/hooks/use-safe-motion";
import type { Booking, BookingStatus } from "@/lib/types";

const STATUS_META: Record<BookingStatus, { label: string; tone: BadgeTone }> = {
  pending: { label: "Awaiting confirmation", tone: "neutral" },
  confirmed: { label: "Confirmed", tone: "success" },
  completed: { label: "Completed", tone: "info" },
  cancelled: { label: "Cancelled", tone: "danger" },
};

/**
 * Local customer appointment area. Matches records by the email the visitor
 * used in this browser. This is a demonstration — not account security.
 */
export function MyAppointments() {
  const { data, hydrated, cancelBooking } = useDemo();
  const { services, stylists, addOns } = useCatalog();
  const { toast } = useToast();
  const reduce = useReducedMotion();
  const mounted = useMounted();

  const [input, setInput] = useState("");
  const [inputError, setInputError] = useState("");
  const [activeEmail, setActiveEmail] = useState("");
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const [cancelError, setCancelError] = useState("");
  const [rescheduleTarget, setRescheduleTarget] = useState<Booking | null>(null);

  useEffect(() => {
    if (!mounted) return;
    const timer = window.setTimeout(() => {
      const stored = readStoredEmail();
      if (stored) setActiveEmail(stored);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [mounted]);

  const mine = useMemo(() => {
    const key = activeEmail.trim().toLowerCase();
    if (!key) return [];
    return data.bookings
      .filter((b) => b.customer.email.trim().toLowerCase() === key)
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  }, [data.bookings, activeEmail]);

  const today = mounted ? toISODate(new Date()) : toISODate(new Date(2026, 11, 29));

  const serviceNames = (b: Booking) =>
    b.serviceIds.map((id) => services.find((s) => s.id === id)?.name ?? "Removed service").join(" · ");
  const stylistName = (b: Booking) => stylists.find((s) => s.id === b.stylistId)?.name ?? "Stylist";

  const lookup = (e: React.FormEvent) => {
    e.preventDefault();
    const value = input.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setInputError("Enter the email address you used for the booking.");
      return;
    }
    setInputError("");
    setActiveEmail(value);
  };

  const confirmCancel = () => {
    if (!cancelTarget) return;
    const res = cancelBooking(cancelTarget.id);
    if (!res.ok) {
      setCancelError(res.reason);
      return;
    }
    toast({ title: "Appointment cancelled", description: `${cancelTarget.reference} · the slot is free again.`, tone: "success" });
    setCancelTarget(null);
    setCancelError("");
  };

  return (
    <div className="bg-ivory py-14 sm:py-20">
      <div className="container-editorial max-w-4xl">
        <form onSubmit={lookup} className="rounded-sm border border-line bg-surface p-5 sm:p-6" noValidate>
          <p className="eyebrow text-gold-ink">Find your bookings</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
            Enter the email address you used. Records are stored only in this browser — there is no
            account and no server.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex-1">
              <label htmlFor="my-email" className="sr-only">
                Email address
              </label>
              <Input
                id="my-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={input}
                aria-invalid={Boolean(inputError)}
                aria-describedby={inputError ? "my-email-error" : undefined}
                onChange={(e) => setInput(e.target.value)}
              />
              {inputError && (
                <p id="my-email-error" role="alert" className="mt-2 text-sm text-[#9a3324]">
                  {inputError}
                </p>
              )}
            </div>
            <Button type="submit" iconLeft={<Search aria-hidden="true" className="size-3.5" />}>
              Find bookings
            </Button>
          </div>
        </form>

        {!hydrated || !mounted ? (
          <div className="mt-10 animate-pulse space-y-4" aria-hidden="true">
            <div className="h-28 rounded-sm bg-champagne/70" />
            <div className="h-28 rounded-sm bg-champagne/70" />
          </div>
        ) : !activeEmail ? (
          <EmptyState
            icon={<CalendarClock aria-hidden="true" className="size-6 text-gold-ink" />}
            title="Your appointments will appear here."
            body="After you book in this browser, your email is remembered and your bookings show up automatically."
          />
        ) : mine.length === 0 ? (
          <EmptyState
            icon={<CalendarX2 aria-hidden="true" className="size-6 text-gold-ink" />}
            title={`No bookings found for ${activeEmail}.`}
            body="Check the spelling, or make a new booking. Demo bookings created in another browser or device will not appear here."
            action={<ButtonLink href="/booking" size="sm">Book an appointment</ButtonLink>}
          />
        ) : (
          <ul className="mt-10 flex flex-col gap-5" aria-live="polite">
            <AnimatePresence initial={false}>
              {mine.map((b) => {
                const meta = STATUS_META[b.status];
                const editable = b.status === "pending" || b.status === "confirmed";
                const upcoming = b.date >= today;
                const addOnNames = (b.addOnIds ?? [])
                  .map((id) => addOns.find((a) => a.id === id)?.name)
                  .filter(Boolean);
                return (
                  <motion.li
                    key={b.id}
                    layout={!reduce}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: reduce ? 0.12 : 0.25 }}
                    data-testid="my-booking"
                  >
                    <article
                      className={cn(
                        "rounded-sm border bg-surface p-5 sm:p-6",
                        b.status === "cancelled" ? "border-line opacity-80" : "border-line",
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="eyebrow text-[9.5px] text-gold-ink">Reference {b.reference}</p>
                          <h2 className="mt-1.5 font-display text-[1.7rem] font-light leading-tight text-ink">
                            {serviceNames(b)}
                          </h2>
                        </div>
                        <Badge tone={meta.tone}>{meta.label}</Badge>
                      </div>

                      <dl className="mt-5 grid gap-4 border-t border-line pt-4 text-sm sm:grid-cols-4">
                        <div>
                          <dt className="eyebrow text-[9px] text-ink-muted">Date</dt>
                          <dd className="mt-1 text-ink">{formatShortDate(b.date)}</dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-[9px] text-ink-muted">Time</dt>
                          <dd className="mt-1 text-ink">{b.time}</dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-[9px] text-ink-muted">Stylist</dt>
                          <dd className="mt-1 text-ink">{stylistName(b)}</dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-[9px] text-ink-muted">Duration · sample price</dt>
                          <dd className="mt-1 text-ink">
                            {formatDuration(b.durationMin)} · {formatPrice(b.totalPrice)}
                          </dd>
                        </div>
                      </dl>
                      {(addOnNames.length > 0 || b.notes) && (
                        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                          {addOnNames.length > 0 && <>Add-ons: {addOnNames.join(", ")}. </>}
                          {b.notes && <>Note: {b.notes}</>}
                        </p>
                      )}

                      {editable && upcoming && (
                        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                          <Button
                            size="sm"
                            variant="secondary"
                            iconLeft={<CalendarClock aria-hidden="true" className="size-3.5" />}
                            onClick={() => setRescheduleTarget(b)}
                          >
                            Reschedule
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            iconLeft={<XCircle aria-hidden="true" className="size-3.5" />}
                            onClick={() => {
                              setCancelError("");
                              setCancelTarget(b);
                            }}
                          >
                            Cancel appointment
                          </Button>
                        </div>
                      )}
                      {b.status === "cancelled" && (
                        <p className="mt-4 flex items-center gap-2 border-t border-line pt-4 text-xs text-ink-muted">
                          <Lock aria-hidden="true" className="size-3.5" />
                          This appointment was cancelled. Book a new visit any time.
                        </p>
                      )}
                    </article>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}

        <p className="mt-10 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-gold-ink" />
          Demonstration only: bookings are kept in this browser’s local storage. Anyone with access to
          this browser can see them. This is not a secure customer account.
        </p>
      </div>

      {/* Cancel dialog */}
      <Dialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel this appointment?"
        description={
          cancelTarget
            ? `${serviceNames(cancelTarget)} with ${stylistName(cancelTarget)} on ${formatLongDate(cancelTarget.date)} at ${cancelTarget.time}.`
            : undefined
        }
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCancelTarget(null)}>
              Keep appointment
            </Button>
            <Button onClick={confirmCancel} iconLeft={<XCircle aria-hidden="true" className="size-3.5" />}>
              Cancel appointment
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-ink-soft">
          The time slot is released straight away and can be booked again. The record stays in your
          list with the status “Cancelled”.
        </p>
        {cancelError && (
          <p role="alert" className="mt-3 text-sm text-[#9a3324]">
            {cancelError}
          </p>
        )}
      </Dialog>

      {rescheduleTarget && (
        <RescheduleDialog
          booking={rescheduleTarget}
          onClose={() => setRescheduleTarget(null)}
          onDone={(updated) => {
            toast({
              title: "Appointment moved",
              description: `New time: ${formatShortDate(updated.date)} at ${updated.time}.`,
              tone: "success",
            });
            setRescheduleTarget(null);
          }}
        />
      )}
    </div>
  );
}

function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mt-10 flex flex-col items-center rounded-sm border border-dashed border-line-strong px-6 py-14 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-champagne">{icon}</span>
      <h2 className="mt-4 font-display text-2xl font-light text-ink">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

function RescheduleDialog({
  booking,
  onClose,
  onDone,
}: {
  booking: Booking;
  onClose: () => void;
  onDone: (updated: Booking) => void;
}) {
  const { data, hydrated, rescheduleBooking } = useDemo();
  const { services, stylists } = useCatalog();
  const { toast } = useToast();
  const now = useMemo(() => new Date(), []);
  const today = toISODate(now);
  const { breaks, leave, salonHours: hours } = data.availability;
  const { slotStepMinutes, bufferMinutes, bookingLeadDays } = data.settings;

  const dates = useMemo(() => {
    if (!hydrated) return [];
    const list = getAvailableDates({
      stylistId: booking.stylistId,
      durationMin: booking.durationMin,
      bookings: data.bookings,
      stylists,
      serviceIds: booking.serviceIds,
      services,
      slotStepMinutes,
      bufferMinutes,
      breaks,
      leave,
      hours,
      leadDays: bookingLeadDays,
      fromISO: today,
      now,
      ignoreBookingId: booking.id,
    });
    return list.slice(0, 12);
  }, [hydrated, booking, data.bookings, bookingLeadDays, stylists, services, today, now, slotStepMinutes, bufferMinutes, breaks, leave, hours]);

  const [dateISO, setDateISO] = useState(booking.date);
  const [time, setTime] = useState(booking.time);
  const [error, setError] = useState("");

  const slots = useMemo(() => {
    if (!hydrated || !dateISO) return [];
    return getAvailableSlots({
      dateISO,
      stylistId: booking.stylistId,
      durationMin: booking.durationMin,
      bookings: data.bookings,
      stylists,
      serviceIds: booking.serviceIds,
      services,
      slotStepMinutes,
      bufferMinutes,
      breaks,
      leave,
      hours,
      now,
      ignoreBookingId: booking.id,
    });
  }, [hydrated, dateISO, booking, data.bookings, stylists, services, now, slotStepMinutes, bufferMinutes, breaks, leave, hours]);

  const stylist = stylists.find((s) => s.id === booking.stylistId);

  const submit = () => {
    if (!dateISO || !time) {
      setError("Choose a new date and time.");
      return;
    }
    const res = rescheduleBooking(booking.id, { dateISO, time });
    if (!res.ok) {
      setError(res.reason);
      toast({ title: "Could not reschedule", description: res.reason, tone: "danger" });
      return;
    }
    onDone(res.value);
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title="Reschedule appointment"
      description={`${serviceNamesFor(booking, services)} with ${stylist?.name ?? "your stylist"} · ${formatDuration(booking.durationMin)}`}
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Keep current time
          </Button>
          <Button onClick={submit} disabled={!dateISO || !time} iconLeft={<CheckCircle2 aria-hidden="true" className="size-3.5" />}>
            Confirm new time
          </Button>
        </>
      }
    >
      <Field id="rs-date" label="New date">
        {dates.length === 0 ? (
          <p className="text-sm text-ink-soft">No open dates for this stylist in the booking window.</p>
        ) : (
          <select
            id="rs-date"
            value={dates.includes(dateISO) ? dateISO : ""}
            onChange={(e) => {
              setDateISO(e.target.value);
              setTime("");
              setError("");
            }}
            className="w-full min-h-12 rounded-sm border border-line-strong bg-surface px-4 py-3 text-base text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            <option value="" disabled>
              Choose a date
            </option>
            {dates.map((d) => (
              <option key={d} value={d}>
                {formatLongDate(d)}
              </option>
            ))}
          </select>
        )}
      </Field>

      <div className="mt-5">
        <p className="text-sm font-medium text-ink">New time</p>
        {!dateISO || slots.length === 0 ? (
          <p className="mt-2 rounded-sm border border-dashed border-line-strong px-4 py-5 text-sm text-ink-soft">
            {dateISO ? "No times left on this date. Choose another date." : "Choose a date to see times."}
          </p>
        ) : (
          <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {slots.map((slot) => (
              <li key={slot.time}>
                <button
                  type="button"
                  aria-pressed={time === slot.time}
                  onClick={() => {
                    setTime(slot.time);
                    setError("");
                  }}
                  className={cn(
                    "min-h-11 w-full rounded-sm border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                    time === slot.time
                      ? "border-obsidian bg-obsidian text-ivory"
                      : "border-line-strong bg-surface text-ink hover:border-espresso hover:bg-champagne",
                  )}
                >
                  {slot.time}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-[#9a3324]">
          {error}
        </p>
      )}
      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
        <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-gold-ink" />
        The new slot is checked against opening hours, {stylist?.name.split(" ")[0] ?? "the stylist"}’s
        rota, breaks, leave and other appointments before the change is saved.
      </p>
    </Dialog>
  );
}

function serviceNamesFor(b: Booking, services: ReturnType<typeof useCatalog>["services"]) {
  return b.serviceIds.map((id) => services.find((s) => s.id === id)?.name ?? "Service").join(" · ");
}
