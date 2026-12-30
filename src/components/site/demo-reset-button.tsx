"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";

/** Clears the local demo store and restores the fictional seed data. */
export function DemoResetButton() {
  const { resetDemo } = useDemo();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" iconLeft={<RotateCcw aria-hidden="true" className="size-3.5" />} onClick={() => setOpen(true)}>
        Reset demo data
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Reset all demo data?"
        description="This clears the bookings, customers, reviews, services, stylists, gallery and settings stored in this browser and restores the original sample data."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Keep my data
            </Button>
            <Button
              onClick={() => {
                resetDemo();
                setOpen(false);
                toast({ title: "Demo data reset", description: "The original sample records are back.", tone: "success" });
              }}
            >
              Reset demo data
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-ink-soft">
          This cannot be undone. Any booking you made in this browser will be removed.
        </p>
      </Dialog>
    </>
  );
}
