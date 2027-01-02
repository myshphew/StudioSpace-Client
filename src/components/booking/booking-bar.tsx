"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Booking, Studio } from "@/lib/types";
import { useSession } from "@/lib/auth/session";
import { formatDate, formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { useMedia } from "@/lib/hooks";
import { withNext } from "@/lib/safe-next";
import { BookingPicker } from "@/components/booking/booking-picker";
import { MessageField } from "@/components/booking/message-field";
import { SentDetails } from "@/components/booking/sent-details";
import {
  addressWithChoice,
  useBookingChoice,
  useFreeDay,
  type BookingChoice,
} from "@/components/booking/use-booking-choice";
import { useBookingRequest, type BookingRequest } from "@/components/booking/use-booking-request";
import { AuthLinkLook } from "@/components/forms/auth-link";
import { LoginForm } from "@/components/forms/login-form";
import { StudioImage } from "@/components/studio/studio-image";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

/**
 * Booking on phones and tablets. The price stays at the bottom of the screen
 * and opens a sheet: pick a time, log in if needed, send. Larger screens have
 * BookingPanel beside the page instead.
 */
export function BookingBar({ studio, hostName }: { studio: Studio; hostName: string }) {
  const { user, ready, refresh } = useSession();
  const isSmall = useMedia("(width < 64rem)");
  const choice = useBookingChoice(studio);
  const request = useBookingRequest(studio, choice);
  const { isReady, freeDay } = useFreeDay(studio);
  const [isOpen, setIsOpen] = useState(false);
  const [isLastStep, setIsLastStep] = useState(false);
  const [sent, setSent] = useState<Booking | null>(null);
  // Going back or closing while the login is on its way means: don't send it.
  const mayStillSend = useRef(false);

  const isOwn = user?.id === studio.ownerId;
  const { date, startMin, endMin } = choice;
  const time = date && startMin !== null && endMin !== null ? { date, startMin, endMin } : null;

  // Back from Google or from making an account, with the time in the address.
  const cameBack = useSearchParams().has("start") && Boolean(user) && !isOwn;
  const wantsToSend = isLastStep || cameBack;
  const isSending = wantsToSend && Boolean(time);
  const problem =
    request.problem ||
    (wantsToSend && choice.isReady && !time
      ? "That time was just taken. Please choose another one."
      : "");

  // Makes room under the footer, which the bar would cover.
  useEffect(() => {
    const page = document.documentElement;
    page.dataset.bottomBar = "";
    return () => {
      delete page.dataset.bottomBar;
    };
  }, []);

  const close = () => {
    mayStillSend.current = false;
    if (cameBack) window.history.replaceState(null, "", window.location.pathname);
    setIsOpen(false);
  };

  const showTimes = () => {
    close();
    setIsLastStep(false);
    request.clearProblem();
    setIsOpen(true);
  };

  const showLastStep = () => {
    mayStillSend.current = true;
    request.clearProblem();
    setIsLastStep(true);
  };

  const send = async () => setSent(await request.send());

  const sendAfterLogin = async () => {
    if (mayStillSend.current) await send();
    await refresh();
  };

  return (
    <section
      aria-label="Book this studio"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface lg:hidden"
    >
      <div className="container-page flex items-center justify-between gap-4 py-3 max-[359px]:gap-2">
        <div className="min-w-0">
          <p className="text-muted">
            <span className="font-display text-2xl font-bold leading-none tracking-[-0.03em] text-ink">
              {formatMoney(studio.hourlyRate)}
            </span>{" "}
            / hr
          </p>
          <p className="truncate text-sm text-body max-[359px]:text-[13px]">
            {studio.status !== "active" ? (
              "Not taking requests now"
            ) : !isReady ? (
              "\u00a0"
            ) : freeDay ? (
              <>
                Next free {/* Beside the button, small phones have no room for the weekday. */}
                <span className="max-[409px]:hidden">
                  {formatDate(freeDay, { weekday: "short" })},{" "}
                </span>
                {formatDate(freeDay, { month: "short", day: "numeric" })}
              </>
            ) : (
              "No free days now"
            )}
          </p>
        </div>
        {isOwn ? (
          <Button asChild variant="secondary">
            <Link href={`/studios/edit/${studio.id}`}>Update Studio</Link>
          </Button>
        ) : studio.status === "active" ? (
          <Button
            className="max-[374px]:px-4 max-[359px]:px-3 max-[359px]:text-sm"
            onClick={() => {
              setSent(null);
              showTimes();
            }}
            disabled={isReady && !freeDay}
          >
            Book Workspace Now
          </Button>
        ) : null}
      </div>

      <Sheet
        open={isSmall && (isOpen || cameBack)}
        onOpenChange={(open) => !open && !request.busy && close()}
        title={sent ? "Request sent" : isSending ? "Last step" : "Pick your time"}
        onBack={isSending && !sent && !request.busy ? showTimes : undefined}
        footer={
          sent ? (
            <Button asChild className="flex-1">
              <Link href="/my-bookings" onClick={close}>
                View My Bookings
              </Link>
            </Button>
          ) : !isSending ? (
            <>
              <ChosenPrice studio={studio} choice={choice} />
              <Button className="flex-1" disabled={!time || !ready} onClick={showLastStep}>
                Continue
              </Button>
            </>
          ) : user && !isOwn ? (
            <Button className="flex-1" disabled={request.busy} onClick={send}>
              {request.busy ? "Sending..." : "Send Booking Request"}
            </Button>
          ) : undefined
        }
      >
        {sent ? (
          <SentDetails booking={sent} hostName={hostName} />
        ) : (
          <div className="flex flex-col gap-5">
            {problem ? (
              <p className="rounded-sm bg-error-soft px-4 py-3 text-[15px] text-error" role="alert">
                {problem}
              </p>
            ) : null}
            {isSending && time ? (
              <>
                <ChosenTime studio={studio} time={time} total={choice.total} hostName={hostName} />
                {isOwn ? null : user ? (
                  <MessageField
                    id="sheet-message"
                    value={request.message}
                    onChange={request.setMessage}
                  />
                ) : (
                  <GuestStep
                    hostName={hostName}
                    request={request}
                    next={addressWithChoice(studio, choice)}
                    onLoggedIn={sendAfterLogin}
                    onLeave={close}
                  />
                )}
              </>
            ) : (
              <BookingPicker
                studio={studio}
                choice={{
                  ...choice,
                  pick: (changes) => {
                    if (problem) showTimes();
                    choice.pick(changes);
                  },
                }}
              />
            )}
          </div>
        )}
      </Sheet>
    </section>
  );
}

/** The total so far, beside the Continue button. */
function ChosenPrice({ studio, choice }: { studio: Studio; choice: BookingChoice }) {
  const { startMin, endMin, total } = choice;
  const hasTime = startMin !== null && endMin !== null;
  return (
    <div className="min-w-0 shrink-0 basis-[42%]" aria-live="polite">
      <p className="text-muted">
        <span className="font-display text-2xl font-bold leading-none tracking-[-0.03em] text-ink">
          {formatMoney(hasTime ? total : studio.hourlyRate)}
        </span>
        {hasTime ? null : " / hr"}
      </p>
      <p className="text-sm text-body">
        {hasTime ? formatRange({ startMin, endMin }) : "Choose a start time"}
      </p>
    </div>
  );
}

/** The studio, time and total that are about to be sent. */
function ChosenTime({
  studio,
  time,
  total,
  hostName,
}: {
  studio: Studio;
  time: { date: string; startMin: number; endMin: number };
  total: number;
  hostName: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3.5 rounded-md bg-quiet p-3">
        <span className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-line">
          <StudioImage src={studio.images[0]} alt="" sizes="56px" className="object-cover" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-ink">
            {studio.name}
          </p>
          <p className="mt-0.5 text-sm text-body">
            {formatShortDate(time.date)}, {formatRange(time)}
          </p>
        </div>
        <p className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
          {formatMoney(total)}
        </p>
      </div>
      <p className="text-[15px] leading-relaxed text-body">
        {studio.securityDeposit > 0
          ? `Plus a ${formatMoney(studio.securityDeposit)} security deposit. `
          : ""}
        The time is yours once {hostName} confirms it, and you pay them directly.
      </p>
    </div>
  );
}

/** Logging in and sending in one go, without leaving the studio. */
function GuestStep({
  hostName,
  request,
  next,
  onLoggedIn,
  onLeave,
}: {
  hostName: string;
  request: BookingRequest;
  next: string;
  onLoggedIn: () => Promise<void>;
  onLeave: () => void;
}) {
  const [hasMessage, setHasMessage] = useState(Boolean(request.message));
  return (
    <>
      {hasMessage ? (
        <MessageField
          id="sheet-message"
          value={request.message}
          onChange={request.setMessage}
        />
      ) : (
        <button
          type="button"
          onClick={() => setHasMessage(true)}
          className="-my-2 self-start py-2 text-[15px] text-body underline underline-offset-4 hover:text-ink"
        >
          Add a message to the host
        </button>
      )}
      <div className="flex flex-col gap-4 border-t border-line pt-5">
        <p className="font-semibold text-ink">Log in to send your request to {hostName}.</p>
        <LoginForm
          id="booking-login"
          submitLabel="Log In and Send"
          busyLabel="Sending..."
          next={next}
          onLoggedIn={onLoggedIn}
        />
        <p className="text-center text-body">
          New here?{" "}
          <AuthLinkLook href={withNext("/register", next)} onClick={onLeave}>
            Create an account
          </AuthLinkLook>
        </p>
      </div>
    </>
  );
}
