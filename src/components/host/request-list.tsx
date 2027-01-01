"use client";

import { useState } from "react";
import type { Booking, BookingStatus } from "@/lib/types";
import { isTaken } from "@/lib/bookings";
import { EmptyState } from "@/components/empty-state";
import { BookingRequestCard } from "@/components/host/booking-request-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TABS: { value: string; label: string; statuses: BookingStatus[]; empty: string }[] = [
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

/** A host's bookings in three tabs. What needs an answer or comes soonest is on top. */
export function RequestList({
  bookings,
  showStudio,
  emptyAction,
}: {
  bookings: Booking[];
  showStudio: boolean;
  emptyAction: React.ReactNode;
}) {
  const [tab, setTab] = useState("pending");
  const inTab = (statuses: BookingStatus[]) => bookings.filter((b) => statuses.includes(b.status));
  const current = TABS.find((t) => t.value === tab) ?? TABS[0];
  const visible = inTab(current.statuses);
  // The server sends the latest date first.
  if (current.value !== "history") visible.reverse();

  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
        {TABS.map((t) => (
          <TabsTrigger key={t.value} value={t.value}>
            {t.label}
            <span className="ml-1.5 font-sans text-sm font-medium tracking-normal text-muted">{inTab(t.statuses).length}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value={tab} forceMount>
        {bookings.length === 0 ? (
          <EmptyState
            title="No requests yet."
            description="When someone wants your space, their request lands here, ready for your answer."
            action={emptyAction}
          />
        ) : visible.length === 0 ? (
          <EmptyState title="Nothing here right now." description={current.empty} />
        ) : (
          <ul className="flex flex-col gap-4">
            {visible.map((booking) => (
              <BookingRequestCard
                key={booking.id}
                booking={booking}
                showStudio={showStudio}
                taken={isTaken(booking, bookings)}
              />
            ))}
          </ul>
        )}
      </TabsContent>
    </Tabs>
  );
}
