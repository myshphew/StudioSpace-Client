"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CircleCheck, CircleX } from "lucide-react";
import type { Booking } from "@/lib/types";
import { api, errorMessage } from "@/lib/api";
import { formatRange, formatShortDate } from "@/lib/format";
import { refreshBookings } from "@/lib/refresh";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type Answer = "confirm" | "decline";

/**
 * The requests answered just now. They stay in place, so the list doesn't jump, until the
 * host leaves the page. Next keeps that page alive, so they are cleared when it is hidden.
 */
export function useAnswered() {
  const [answered, setAnswered] = useState<string[]>([]);
  useLayoutEffect(() => () => setAnswered([]), []);
  return [answered, setAnswered] as const;
}

/** The host's two answers. Each one is asked again in a dialog, because it can't be undone. */
export function AnswerButtons({
  booking,
  taken,
  onAnswered,
}: {
  booking: Booking;
  /** Another booking was already confirmed for this time. */
  taken: boolean;
  /** Called once the server has saved the answer, before the lists load again. */
  onAnswered: () => void;
}) {
  const [asking, setAsking] = useState<Answer | null>(null);
  const [busy, setBusy] = useState(false);
  const pressed = useRef<HTMLButtonElement>(null);

  const ask = (answer: Answer, button: HTMLButtonElement) => {
    pressed.current = button;
    setAsking(answer);
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="dark"
        size="sm"
        disabled={taken || busy}
        onClick={(event) => ask("confirm", event.currentTarget)}
        aria-label={`Confirm ${booking.creatorName}`}
        className="flex-1"
      >
        Confirm
      </Button>
      <Button
        variant="secondary"
        size="sm"
        disabled={busy}
        onClick={(event) => ask("decline", event.currentTarget)}
        aria-label={`Decline ${booking.creatorName}`}
        className="flex-1"
      >
        Decline
      </Button>
      <AnswerDialog
        booking={booking}
        answer={asking}
        onClose={() => setAsking(null)}
        onAnswered={onAnswered}
        onClosed={() => pressed.current?.focus()}
        busy={busy}
        setBusy={setBusy}
      />
    </div>
  );
}

/** Never changes, so React only calls it when the note appears. */
const takeFocus = (note: HTMLElement | null) => note?.focus({ preventScroll: true });

/** Takes the place of the buttons, and of their focus, once a request is answered. */
export function AnswerNote({ booking }: { booking: Booking }) {
  const isConfirmed = booking.status === "confirmed";
  const Icon = isConfirmed ? CircleCheck : CircleX;
  const firstName = booking.creatorName.split(" ")[0];

  return (
    <p
      ref={takeFocus}
      tabIndex={-1}
      className="flex items-center gap-3 rounded-sm text-[15px] text-body outline-offset-4"
    >
      <Icon
        className={cn("size-6 shrink-0", isConfirmed ? "text-success" : "text-muted")}
        aria-hidden
      />
      <span>
        <strong className="font-semibold text-ink">
          {isConfirmed ? "Booking confirmed." : "Request declined."}
        </strong>{" "}
        {isConfirmed
          ? `${firstName} can now see your address and email.`
          : `${firstName} will see that it was declined.`}
      </span>
    </p>
  );
}

/** Says which confirmed booking is in the way. */
export function ClashWarning({ clash }: { clash: Booking }) {
  return (
    <p className="max-w-xl rounded-sm bg-warning-soft px-3.5 py-2.5 text-[15px] text-warning">
      You already confirmed {clash.creatorName} for {formatRange(clash)}, so only one of them can go
      ahead.
    </p>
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
  onAnswered,
  onClosed,
  busy,
  setBusy,
}: {
  booking: Booking;
  answer: Answer | null;
  onClose: () => void;
  onAnswered: () => void;
  /** Called when the dialog has left the screen, to put the focus back. */
  onClosed: () => void;
  busy: boolean;
  setBusy: (busy: boolean) => void;
}) {
  const [problem, setProblem] = useState("");
  const words = WORDS[answer ?? "confirm"];

  const send = async () => {
    setBusy(true);
    setProblem("");
    try {
      await api(`/bookings/${booking.id}/${answer}`, { method: "PATCH" });
      onAnswered();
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
      <DialogContent
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onClosed();
        }}
      >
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
