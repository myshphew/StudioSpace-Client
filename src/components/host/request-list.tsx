"use client";

import { useSearchParams } from "next/navigation";
import type { Booking, BookingStatus } from "@/lib/types";
import { changeAddress } from "@/lib/address";
import { clashOf, sameDay } from "@/lib/bookings";
import { EmptyState } from "@/components/empty-state";
import { FilterPills } from "@/components/filter-pills";
import { useAnswered } from "@/components/host/request-answer";
import { RequestRow } from "@/components/host/request-row";

const FILTERS: { value: string; label: string; statuses: BookingStatus[]; empty: string }[] = [
  {
    value: "pending",
    label: "Pending",
    statuses: ["pending"],
    empty: "You've answered everything. New requests show up here first.",
  },
  {
    value: "confirmed",
    label: "Confirmed",
    statuses: ["confirmed"],
    empty: "Requests you confirm move here until the booked time is over.",
  },
  {
    value: "history",
    label: "History",
    statuses: ["completed", "cancelled", "declined", "expired"],
    empty: "Finished, cancelled and declined bookings are kept here.",
  },
];

/** A host's bookings in three parts. What needs an answer or comes soonest is on top. */
export function RequestList({
  bookings,
  showStudio,
  emptyAction,
}: {
  bookings: Booking[];
  showStudio: boolean;
  emptyAction: React.ReactNode;
}) {
  const wanted = useSearchParams().get("show");
  const [answered, setAnswered] = useAnswered();

  if (bookings.length === 0) {
    return (
      <EmptyState
        title="No requests yet."
        description="When someone wants your space, their request lands here, ready for your answer."
        action={emptyAction}
      />
    );
  }

  const inFilter = (statuses: BookingStatus[]) =>
    bookings.filter((b) => statuses.includes(b.status));
  const current = FILTERS.find((f) => f.value === wanted) ?? FILTERS[0];
  const isPending = current.value === "pending";
  const visible = isPending
    ? bookings.filter((b) => b.status === "pending" || answered.includes(b.id))
    : inFilter(current.statuses);
  // The server sends the latest date first.
  if (current.value !== "history") visible.reverse();

  return (
    <div className="@container">
      <FilterPills
        label="Show requests"
        options={FILTERS.map((f) => ({ ...f, count: inFilter(f.statuses).length }))}
        value={current.value}
        onChange={(value) => {
          changeAddress({ show: value === "pending" ? null : value });
          setAnswered([]);
        }}
      />

      {visible.length === 0 ? (
        <EmptyState className="mt-8" title="Nothing here right now." description={current.empty} />
      ) : (
        <ul className="mt-8 border-b border-line">
          {visible.map((booking) => (
            <RequestRow
              key={booking.id}
              booking={booking}
              showStudio={showStudio}
              clash={clashOf(booking, bookings)}
              sameDay={sameDay(booking, bookings)}
              wasJustAnswered={isPending && booking.status !== "pending"}
              onAnswered={() => setAnswered((ids) => [...ids, booking.id])}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
