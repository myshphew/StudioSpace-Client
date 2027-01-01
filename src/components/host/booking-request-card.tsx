"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import type { Booking } from "@/lib/types";
import { api, errorMessage } from "@/lib/api";
import { formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { refreshBookings } from "@/lib/refresh";
import { Avatar } from "@/components/avatar";
import { InvoiceButton } from "@/components/booking/invoice-button";
import { BookingStatusBadge } from "@/components/status";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Answer = "confirm" | "decline";

/** One booking as the studio's host sees it. */
export function BookingRequestCard({
  booking,
  showStudio,
  taken,
}: {
  booking: Booking;
  showStudio: boolean;
  /** Another booking was already confirmed for this time. */
  taken: boolean;
}) {
  const [asking, setAsking] = useState<Answer | null>(null);

  return (
    <li className="flex flex-col gap-5 rounded-md border border-line bg-surface p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6">
      <Avatar name={booking.creatorName} className="size-11" />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <p className="min-w-0 break-words font-display text-base font-bold tracking-[-0.02em] text-ink">
            {booking.creatorName}
          </p>
          <BookingStatusBadge status={booking.status} />
        </div>
        <p className="min-w-0 break-words text-sm text-muted">
          <a href={`mailto:${booking.creatorEmail}`} className="underline underline-offset-4">
            {booking.creatorEmail}
          </a>
        </p>
        {showStudio ? (
          <p className="text-[15px] text-body">
            for{" "}
            <Link
              href={`/studios/${booking.studioId}`}
              className="font-medium text-ink underline-offset-4 hover:underline"
            >
              {booking.studioName}
            </Link>
          </p>
        ) : null}
        <p className="text-[15px] font-medium text-ink">
          {formatShortDate(booking.date)} · {formatRange(booking)}
        </p>
        {booking.message ? (
          <blockquote className="max-w-xl whitespace-pre-line break-words rounded-sm bg-quiet px-3.5 py-2.5 text-[15px] leading-relaxed text-body">
            “{booking.message}”
          </blockquote>
        ) : null}
        {booking.closedReason ? (
          <p className="text-[15px] text-body">{booking.closedReason}</p>
        ) : null}
        {taken ? (
          <p className="text-[15px] text-warning">
            You already confirmed another booking for this time, so only one of them can go ahead.
          </p>
        ) : null}
        <p className="text-sm text-muted">
          {booking.reference} · {formatMoney(booking.total)}
          {booking.securityDeposit > 0 ? ` · deposit ${formatMoney(booking.securityDeposit)}` : ""},
          paid directly to you
        </p>
      </div>

      {booking.status === "pending" ? (
        <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-col sm:items-stretch">
          <Button variant="dark" size="sm" disabled={taken} onClick={() => setAsking("confirm")}>
            Confirm
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setAsking("decline")}>
            Decline
          </Button>
        </div>
      ) : (
        <div className="shrink-0 empty:hidden">
          <InvoiceButton booking={booking} label={`Download invoice for ${booking.creatorName}`} />
        </div>
      )}

      <AnswerDialog booking={booking} answer={asking} onClose={() => setAsking(null)} />
    </li>
  );
}

const WORDS = {
  confirm: {
    title: "Confirm this booking?",
    text: "This holds the time for them. They'll see your address and email, and pay you directly.",
    button: "Confirm Booking",
    done: "Booking confirmed.",
  },
  decline: {
    title: "Decline this request?",
    text: "They'll see that it was declined. This can't be undone.",
    button: "Decline Request",
    done: "Request declined.",
  },
};

function AnswerDialog({
  booking,
  answer,
  onClose,
}: {
  booking: Booking;
  answer: Answer | null;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const words = WORDS[answer ?? "confirm"];

  const send = async () => {
    setBusy(true);
    setProblem("");
    try {
      await api(`/bookings/${booking.id}/${answer}`, { method: "PATCH" });
      onClose();
      toast.success(words.done, {
        description: `${booking.creatorName}, ${formatShortDate(booking.date)}.`,
      });
      await refreshBookings();
    } catch (error) {
      setProblem(errorMessage(error));
    }
    setBusy(false);
  };

  return (
    <Dialog
      open={answer !== null}
      onOpenChange={() => {
        if (busy) return;
        setProblem("");
        onClose();
        // After a refused answer, show what the request looks like now.
        if (problem) void refreshBookings();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{words.title}</DialogTitle>
          <DialogDescription>
            <strong className="font-semibold text-ink">{booking.creatorName}</strong>,{" "}
            {booking.studioName}, {formatShortDate(booking.date)}, {formatRange(booking)}.{" "}
            {words.text}
          </DialogDescription>
        </DialogHeader>
        {problem ? (
          <p className="rounded-sm bg-error-soft px-4 py-3 text-[15px] text-error" role="alert">
            {problem}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            variant="ghost"
            disabled={busy}
            onClick={() => {
              setProblem("");
              onClose();
              if (problem) void refreshBookings();
            }}
          >
            Not Now
          </Button>
          <Button variant="dark" disabled={busy} onClick={send}>
            {busy ? "Saving..." : words.button}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
