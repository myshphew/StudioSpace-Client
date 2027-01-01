import Link from "next/link";
import type { Booking } from "@/lib/types";
import { formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { Avatar } from "@/components/avatar";
import { DateBlock } from "@/components/booking/date-block";
import { InvoiceButton } from "@/components/booking/invoice-button";
import { AnswerButtons, AnswerNote, ClashWarning } from "@/components/host/request-answer";
import { Lamp } from "@/components/lamp";
import { BookingStatusBadge } from "@/components/status";

/** One booking as the studio's host sees it. */
export function RequestRow({
  booking,
  showStudio,
  clash,
  sameDay,
  wasJustAnswered,
  onAnswered,
}: {
  booking: Booking;
  showStudio: boolean;
  /** Another booking that was already confirmed for this time. */
  clash: Booking | undefined;
  /** What else the host has confirmed for this day. */
  sameDay: Booking[];
  wasJustAnswered: boolean;
  onAnswered: () => void;
}) {
  const deposit =
    booking.securityDeposit > 0 ? ` and a ${formatMoney(booking.securityDeposit)} deposit` : "";

  return (
    <li className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-x-3.5 gap-y-4 border-t border-line py-6 @2xl:grid-cols-[48px_minmax(0,1fr)_minmax(0,280px)] @2xl:gap-x-7">
      <DateBlock date={booking.date} className="hidden @2xl:flex" />
      <Avatar name={booking.creatorName} className="size-11 @2xl:hidden" />

      <div className="min-w-0 text-[15px] text-body">
        <div className="flex items-center gap-3.5">
          <Avatar name={booking.creatorName} className="size-11 @max-2xl:hidden" />
          <div className="min-w-0">
            <p className="break-words font-display text-lg font-bold leading-tight tracking-[-0.025em] text-ink">
              {booking.creatorName}
            </p>
            <p className="mt-0.5 text-sm text-muted [overflow-wrap:anywhere]">
              <a href={`mailto:${booking.creatorEmail}`} className="underline underline-offset-4">
                {booking.creatorEmail}
              </a>
            </p>
          </div>
        </div>
        <p className="mt-3.5 break-words text-base font-medium text-ink">
          <span className="@2xl:hidden">{formatShortDate(booking.date)}, </span>
          {formatRange(booking)}
          {showStudio ? (
            <>
              {" "}
              at{" "}
              <Link
                href={`/studios/${booking.studioId}`}
                className="underline underline-offset-4"
              >
                {booking.studioName}
              </Link>
            </>
          ) : null}
        </p>
        {booking.message ? (
          <p className="mt-1.5 max-w-xl whitespace-pre-line break-words">“{booking.message}”</p>
        ) : null}
        {booking.closedReason ? <p className="mt-1.5">{booking.closedReason}</p> : null}
        <p className="mt-1.5 text-sm text-muted">
          {booking.reference},{" "}
          {booking.status === "pending" ? "" : `${formatMoney(booking.total)}${deposit}, `}
          paid directly to you
        </p>
        {clash ? (
          <div className="mt-3">
            <ClashWarning clash={clash} />
          </div>
        ) : sameDay.length > 0 ? (
          <p className="mt-2.5 flex items-start gap-2.5">
            <Lamp lit className="mt-0.5 w-4" />
            {sameDay.length === 1
              ? `You also host ${sameDay[0].creatorName} that day, ${formatRange(sameDay[0])}.`
              : `You also host ${sameDay.length} other bookings that day.`}
          </p>
        ) : null}
      </div>

      <div className="col-span-full flex flex-col gap-3.5 @2xl:col-span-1 @2xl:items-end">
        {booking.status === "pending" ? (
          <>
            <p className="text-sm text-muted">
              <span className="font-display text-xl font-bold tracking-[-0.03em] text-ink">
                {formatMoney(booking.total)}
              </span>
              {deposit}
            </p>
            <div className="w-full @2xl:w-auto">
              <AnswerButtons booking={booking} taken={Boolean(clash)} onAnswered={onAnswered} />
            </div>
          </>
        ) : wasJustAnswered ? (
          <AnswerNote booking={booking} />
        ) : (
          <div className="flex flex-wrap items-center gap-3.5 @2xl:flex-col @2xl:items-end">
            <BookingStatusBadge status={booking.status} />
            <InvoiceButton
              booking={booking}
              label={`Download invoice for ${booking.creatorName}`}
            />
          </div>
        )}
      </div>
    </li>
  );
}
