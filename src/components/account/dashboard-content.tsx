"use client";

import { Fragment } from "react";
import Link from "next/link";
import useSWR from "swr";
import type { Booking, StudioSummary } from "@/lib/types";
import { useSession } from "@/lib/auth/session";
import { bookingHref, bySoonest, useMyBookings, useRequests } from "@/lib/bookings";
import { formatRange } from "@/lib/format";
import { NextBooking } from "@/components/account/next-booking";
import { DateBlock } from "@/components/booking/date-block";
import { WaitingRequests } from "@/components/host/waiting-requests";
import { LoadError } from "@/components/load-error";
import { Room } from "@/components/room";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** How many bookings to list after the next one. The rest are one click away. */
const SHOWN = 4;

export function DashboardContent() {
  const { user } = useSession();
  const mine = useSWR<{ studios: StudioSummary[] }>("/studios/mine");
  const booked = useMyBookings();
  const requests = useRequests();

  if (!mine.data || !booked.data || !requests.data) {
    const broken = [mine, booked, requests].find((answer) => answer.error && !answer.data);
    if (broken) {
      return (
        <div className="mt-8">
          <LoadError error={broken.error} onRetry={() => broken.mutate()} />
        </div>
      );
    }
    return <DashboardSkeleton />;
  }

  const { studios } = mine.data;
  const upcoming = [...booked.data.bookings, ...requests.data.bookings]
    .filter((booking) => booking.status === "confirmed")
    .sort(bySoonest);
  const [next, ...later] = upcoming;
  const isHost = (booking: Booking) => booking.hostId === user?.id;
  const hasRequests = studios.length > 0 || requests.data.bookings.length > 0;

  return (
    <div className="@container">
      <Summary
        studios={studios}
        waiting={requests.data.bookings.filter((b) => b.status === "pending").length}
        upcoming={upcoming.length}
      />

      <div className="mt-8">
        {next ? (
          <NextBooking
            booking={next}
            isHost={isHost(next)}
            ownCategory={studios.find((studio) => studio.id === next.studioId)?.category}
          />
        ) : (
          <NothingComingUp />
        )}
      </div>

      {hasRequests || later.length > 0 ? (
        <div
          className={cn(
            "mt-11 grid gap-x-13 gap-y-10",
            hasRequests && later.length > 0 && "@min-[50rem]:grid-cols-[minmax(0,1fr)_316px]",
          )}
        >
          {hasRequests ? <WaitingRequests bookings={requests.data.bookings} /> : null}
          {later.length > 0 ? (
            <section aria-labelledby="later">
              <h2 id="later" className="type-card text-ink">
                Coming up after that
              </h2>
              <ul className="mt-1.5">
                {later.slice(0, SHOWN).map((booking) => (
                  <LaterRow key={booking.id} booking={booking} isHost={isHost(booking)} />
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** What is going on, in one sentence. Every number leads to its page. */
function Summary({
  studios,
  waiting,
  upcoming,
}: {
  studios: StudioSummary[];
  waiting: number;
  upcoming: number;
}) {
  const active = studios.filter((studio) => studio.status === "active").length;
  const count = (n: number, one: string, many: string) => `${n || "no"} ${n === 1 ? one : many}`;

  const parts = [
    { href: "/my-bookings", text: count(upcoming, "upcoming booking", "upcoming bookings") },
  ];
  if (studios.length > 0 || waiting > 0) {
    parts.unshift(
      { href: "/my-listings", text: count(active, "active studio", "active studios") },
      { href: "/my-listings/requests", text: count(waiting, "request waiting", "requests waiting") },
    );
  } else if (upcoming === 0) {
    return (
      <p className="text-body">
        Your bookings, and the requests for your studios, all in one place.
      </p>
    );
  }

  return (
    <p className="text-body first-letter:uppercase">
      {parts.map((part, i) => (
        <Fragment key={part.href}>
          {i === 0 ? "" : i === parts.length - 1 ? " and " : ", "}
          <Link href={part.href} className="whitespace-nowrap underline underline-offset-4 hover:text-ink">
            {part.text}
          </Link>
        </Fragment>
      ))}
      .
    </p>
  );
}

function LaterRow({ booking, isHost }: { booking: Booking; isHost: boolean }) {
  return (
    <li className="flex items-center gap-4.5 border-b border-line py-4.5">
      <DateBlock date={booking.date} />
      <div className="flex min-w-0 flex-col gap-0.5 text-[15px]">
        <Link
          href={bookingHref(booking, isHost)}
          className="break-words font-display text-lg font-bold leading-snug tracking-[-0.025em] text-ink underline-offset-4 hover:underline"
        >
          {booking.studioName}
        </Link>
        <p className="text-body">{formatRange(booking)}</p>
        <p className="break-words text-muted">
          {isHost ? `Booked by ${booking.creatorName}` : `Your booking in ${booking.studioArea}`}
        </p>
      </div>
    </li>
  );
}

/** The empty room from the 404 page. The lamp is a real switch. */
function NothingComingUp() {
  return (
    <section
      aria-labelledby="nothing"
      className="relative overflow-hidden rounded-lg bg-quiet text-center"
    >
      <Room
        cord={30}
        className="[--color-beam:var(--color-lit)] [--lamp:112px] [--spread:270px]"
      >
        <svg
          viewBox="0 0 400 400"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="size-full"
        >
          <path
            vectorEffect="non-scaling-stroke"
            d="M0 400 54 330V0M400 400 346 330V0M0 330H400"
          />
        </svg>
      </Room>
      <div className="pointer-events-none relative flex flex-col items-center px-6 pb-32 pt-[222px]">
        <h2 id="nothing" className="type-block text-balance text-ink">
          Nothing coming up.
        </h2>
        <p className="mt-2.5 max-w-[420px] text-body">
          Confirmed bookings show up here, both the ones you make and the ones at your studios.
        </p>
        <div className="pointer-events-auto mt-5.5 flex flex-wrap justify-center gap-2.5">
          <Button asChild size="sm">
            <Link href="/studios">Explore Studios</Link>
          </Button>
          <Button asChild size="sm" variant="secondary">
            <Link href="/add-studio">Add New Studio</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function DashboardSkeleton() {
  return (
    <div aria-busy="true">
      <div className="skeleton h-6 w-full max-w-md rounded-sm" />
      <div className="skeleton mt-8 h-96 w-full rounded-lg" />
      <div className="skeleton mt-11 h-48 w-full rounded-md" />
    </div>
  );
}
