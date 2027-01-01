"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Booking, Studio } from "@/lib/types";
import { api, errorMessage } from "@/lib/api";
import { formatRange, formatShortDate } from "@/lib/format";
import { refreshBookings } from "@/lib/refresh";
import { BookingPicker } from "@/components/booking/booking-picker";
import { PriceSummary } from "@/components/booking/price-summary";
import type { BookingChoice } from "@/components/booking/use-booking-choice";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, Textarea } from "@/components/ui/input";

const MAX_MESSAGE = 1000;

/** The last step of a booking: check the time and price, add a message, send. */
export function BookingDialog({
  studio,
  hostName,
  choice,
  open,
  onOpenChange,
  onSent,
}: {
  studio: Studio;
  hostName: string;
  choice: BookingChoice;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSent: (booking: Booking) => void;
}) {
  // Kept here, so closing the dialog by accident doesn't lose the message.
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Book this workspace</DialogTitle>
          <DialogDescription>
            Your request goes to {hostName}, who will confirm or decline it.
          </DialogDescription>
        </DialogHeader>
        <BookingForm
          studio={studio}
          choice={choice}
          message={message}
          onMessage={setMessage}
          busy={busy}
          onBusy={setBusy}
          onCancel={() => onOpenChange(false)}
          onSent={(booking) => {
            onOpenChange(false);
            onSent(booking);
            setMessage("");
            toast.success("Booking request sent.", {
              description: `${hostName} will confirm or decline it.`,
            });
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function BookingForm({
  studio,
  choice,
  message,
  onMessage,
  busy,
  onBusy,
  onCancel,
  onSent,
}: {
  studio: Studio;
  choice: BookingChoice;
  message: string;
  onMessage: (message: string) => void;
  busy: boolean;
  onBusy: (busy: boolean) => void;
  onCancel: () => void;
  onSent: (booking: Booking) => void;
}) {
  const { date, startMin, endMin, hours } = choice;
  const hasTime = date !== null && startMin !== null && endMin !== null;
  // Without a time yet, start with the calendar and keep it open.
  const [isChoosing, setIsChoosing] = useState(!hasTime);
  const [problem, setProblem] = useState("");

  const send = async () => {
    if (!hasTime) return;
    onBusy(true);
    setProblem("");
    try {
      const { booking } = await api<{ booking: Booking }>("/bookings", {
        method: "POST",
        body: { studioId: studio.id, date, startMin, hours, message: message.trim() },
      });
      onSent(booking);
      void refreshBookings();
    } catch (error) {
      setProblem(errorMessage(error));
      // Someone may have just taken this time, so show what's really free.
      await choice.reload().catch(() => undefined);
      setIsChoosing(true);
    }
    onBusy(false);
  };

  return (
    <>
      <div className="flex flex-col gap-5">
        {hasTime && !isChoosing ? (
          <div className="flex items-center justify-between gap-4 rounded-sm border border-neutral-200 bg-neutral-100 p-4">
            <dl className="grid min-w-0 flex-1 gap-3 text-sm sm:grid-cols-2">
              <Detail label="Date">{formatShortDate(date)}</Detail>
              <Detail label="Time">{formatRange({ startMin, endMin })}</Detail>
            </dl>
            <Button size="sm" variant="secondary" onClick={() => setIsChoosing(true)}>
              Change
            </Button>
          </div>
        ) : (
          <BookingPicker studio={studio} choice={choice} />
        )}

        <PriceSummary studio={studio} hours={hours} total={choice.total} />

        <Field
          label="Message to the host (optional)"
          htmlFor="booking-message"
          hint={
            message.length > MAX_MESSAGE - 200
              ? `${message.length} of ${MAX_MESSAGE} characters`
              : undefined
          }
        >
          <Textarea
            id="booking-message"
            value={message}
            maxLength={MAX_MESSAGE}
            onChange={(e) => onMessage(e.target.value)}
            placeholder="Say what you're making, how many people are coming and what you need."
            className="min-h-24"
          />
        </Field>

        {problem ? (
          <p className="rounded-sm bg-error-soft px-4 py-3 text-sm text-error" role="alert">
            {problem}
          </p>
        ) : null}
      </div>

      <DialogFooter>
        <Button variant="ghost" onClick={onCancel} disabled={busy}>
          Not Now
        </Button>
        <Button onClick={send} disabled={busy || !hasTime}>
          {busy ? "Sending..." : "Send Booking Request"}
        </Button>
      </DialogFooter>
    </>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.08em] text-neutral-500">{label}</dt>
      <dd className="font-medium text-neutral-950">{children}</dd>
    </div>
  );
}
