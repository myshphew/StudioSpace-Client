"use client";

import Link from "next/link";
import type { Booking } from "@/lib/types";
import { bySoonest, clashOf } from "@/lib/bookings";
import { formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { Avatar } from "@/components/avatar";
import {
  AnswerButtons,
  AnswerNote,
  ClashWarning,
  useAnswered,
} from "@/components/host/request-answer";

/** How many requests to show. The rest are one click away. */
const SHOWN = 2;

/** The soonest requests on the Dashboard, to answer right there. */
export function WaitingRequests({ bookings }: { bookings: Booking[] }) {
  const [answered, setAnswered] = useAnswered();
  const waiting = bookings.filter((booking) => booking.status === "pending").length;
  // Answered ones stay in place, and the next one moves up behind them.
  const visible = bookings
    .filter((booking) => booking.status === "pending" || answered.includes(booking.id))
    .sort(bySoonest)
    .slice(0, SHOWN + answered.length);

  return (
    <section aria-labelledby="waiting">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="waiting" className="type-card text-ink">
          Waiting for your answer
        </h2>
        {waiting > 0 ? (
          <Link
            href="/my-listings/requests"
            className="-my-2 whitespace-nowrap py-2 text-[15px] font-semibold text-ink underline underline-offset-4"
          >
            All {waiting}
            <span className="sr-only"> waiting requests</span>
          </Link>
        ) : null}
      </div>
      {visible.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-3">
          {visible.map((booking) => (
            <WaitingCard
              key={booking.id}
              booking={booking}
              clash={clashOf(booking, bookings)}
              onAnswered={() => setAnswered((ids) => [...ids, booking.id])}
            />
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-body">You&rsquo;ve answered everything. New requests show up here.</p>
      )}
    </section>
  );
}

function WaitingCard({
  booking,
  clash,
  onAnswered,
}: {
  booking: Booking;
  clash: Booking | undefined;
  onAnswered: () => void;
}) {
  return (
    <li className="rounded-md border border-line bg-surface p-5">
      {booking.status === "pending" ? (
        <div className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-3.5 gap-y-4">
          <Avatar name={booking.creatorName} className="size-11" />
          <div className="flex flex-col gap-1">
            <p className="break-words font-display text-lg font-bold leading-tight tracking-[-0.025em] text-ink">
              {booking.creatorName}
            </p>
            <p className="text-[15px] font-medium text-ink">
              {formatShortDate(booking.date)}, {formatRange(booking)}
            </p>
            <p className="break-words text-[15px] text-body">
              {booking.studioName}, {formatMoney(booking.total)}
            </p>
            {booking.message ? (
              <p className="mt-1 line-clamp-3 break-words text-[15px] text-body">
                “{booking.message}”
              </p>
            ) : null}
          </div>
          {clash ? (
            <div className="col-span-full sm:col-start-2">
              <ClashWarning clash={clash} />
            </div>
          ) : null}
          <div className="col-span-full sm:col-start-2 sm:justify-self-start">
            <AnswerButtons booking={booking} taken={Boolean(clash)} onAnswered={onAnswered} />
          </div>
        </div>
      ) : (
        <AnswerNote booking={booking} />
      )}
    </li>
  );
}
