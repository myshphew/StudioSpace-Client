"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Booking, Studio } from "@/lib/types";
import { formatRange, formatShortDate } from "@/lib/format";
import { BookingPicker } from "@/components/booking/booking-picker";
import { MessageField } from "@/components/booking/message-field";
import { PriceSummary } from "@/components/booking/price-summary";
import type { BookingChoice } from "@/components/booking/use-booking-choice";
import { useBookingRequest, type BookingRequest } from "@/components/booking/use-booking-request";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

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
  const request = useBookingRequest(studio, choice);
  const close = () => {
    request.clearProblem();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && !request.busy && close()}>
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
          request={request}
          onCancel={close}
          onSent={(booking) => {
            close();
            onSent(booking);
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
  request,
  onCancel,
  onSent,
}: {
  studio: Studio;
  choice: BookingChoice;
  request: BookingRequest;
  onCancel: () => void;
  onSent: (booking: Booking) => void;
}) {
  const { date, startMin, endMin } = choice;
  const hasTime = date !== null && startMin !== null && endMin !== null;
  // Without a time yet, start with the calendar and keep it open.
  const [isChoosing, setIsChoosing] = useState(!hasTime);

  const send = async () => {
    const booking = await request.send();
    if (booking) onSent(booking);
    else setIsChoosing(true);
  };

  return (
    <>
      <div className="flex flex-col gap-5">
        {hasTime && !isChoosing ? (
          <div className="flex items-center justify-between gap-4 rounded-sm border border-line bg-quiet p-4">
            <dl className="grid min-w-0 flex-1 gap-3 text-[15px] sm:grid-cols-2">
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

        <PriceSummary studio={studio} choice={choice} />

        <MessageField
          id="booking-message"
          value={request.message}
          onChange={request.setMessage}
        />

        {request.problem ? (
          <p className="rounded-sm bg-error-soft px-4 py-3 text-sm text-error" role="alert">
            {request.problem}
          </p>
        ) : null}
      </div>

      <DialogFooter>
        <Button variant="ghost" onClick={onCancel} disabled={request.busy}>
          Not Now
        </Button>
        <Button onClick={send} disabled={request.busy || !hasTime}>
          {request.busy ? "Sending..." : "Send Booking Request"}
        </Button>
      </DialogFooter>
    </>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="font-medium text-ink">{children}</dd>
    </div>
  );
}
