"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";

export function StyleguideDemos() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <Button onClick={() => setOpen(true)}>Open dialog</Button>
        <Button
          variant="secondary"
          onClick={() => toast({ title: "Appointment saved", description: "Your place is held for ten minutes." })}
        >
          Neutral toast
        </Button>
        <Button
          variant="secondary"
          onClick={() => toast({ title: "Booking confirmed", description: "A reference has been sent to your email.", tone: "success" })}
        >
          Success toast
        </Button>
        <Button
          variant="secondary"
          onClick={() => toast({ title: "This time is taken", description: "Choose another slot to continue.", tone: "danger" })}
        >
          Danger toast
        </Button>
      </div>
      <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
        The dialog closes on Escape or backdrop click, traps Tab focus, locks page scroll and
        returns focus to the button that opened it. Toasts announce with a polite live region,
        except danger toasts, which use an alert role.
      </p>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm your appointment"
        description="This is the shared dialog foundation used by the booking flow and the dashboard."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button
              onClick={() => {
                setOpen(false);
                toast({ title: "Appointment confirmed", tone: "success" });
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-ink-soft">
          Signature Cut & Styling with Élise Marchand, Tuesday at 10:00. Duration 1 h 15 min.
        </p>
      </Dialog>
    </div>
  );
}
