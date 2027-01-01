"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import useSWR from "swr";
import type { Booking, StudioSummary } from "@/lib/types";
import { useSession } from "@/lib/auth/session";
import { useMyBookings, useRequests } from "@/lib/bookings";
import { formatRange, formatShortDate, pluralize } from "@/lib/format";
import { EmptyState } from "@/components/empty-state";
import { LoadError } from "@/components/load-error";
import { StudioImage } from "@/components/studio/studio-image";
import { Button } from "@/components/ui/button";

/** How many upcoming bookings to list. The rest are one click away. */
const SHOWN = 5;

export function DashboardContent() {
  const { user } = useSession();
  const mine = useSWR<{ studios: StudioSummary[] }>("/studios/mine");
  const booked = useMyBookings();
  const requests = useRequests();

  if (!mine.data || !booked.data || !requests.data) {
    const broken = [mine, booked, requests].find((answer) => answer.error && !answer.data);
    if (broken) return <LoadError error={broken.error} onRetry={() => broken.mutate()} />;
    return <DashboardSkeleton />;
  }

  const studios = mine.data.studios;
  const active = studios.filter((studio) => studio.status === "active").length;
  const waiting = requests.data.bookings.filter((b) => b.status === "pending").length;
  const byYou = booked.data.bookings.filter((b) => b.status === "confirmed");
  const atYours = requests.data.bookings.filter((b) => b.status === "confirmed");
  const upcoming = [...byYou, ...atYours].sort(
    (a, b) => a.date.localeCompare(b.date) || a.startMin - b.startMin,
  );

  return (
    <div className="flex flex-col gap-16">
      <ul className="grid gap-4 md:grid-cols-3">
        <NumberBox
          value={active}
          label={active === 1 ? "Active studio" : "Active studios"}
          note={
            studios.length === 0
              ? "You haven't added a studio yet."
              : `${pluralize(studios.length, "studio")} in total`
          }
          href="/my-listings"
          link="My Studio Listings"
        />
        <NumberBox
          value={waiting}
          label={waiting === 1 ? "Request waiting" : "Requests waiting"}
          note={
            waiting > 0 ? "Creators are waiting for your answer." : "You've answered everything."
          }
          href="/my-listings/requests"
          link="Booking Requests"
        />
        <NumberBox
          value={upcoming.length}
          label={upcoming.length === 1 ? "Upcoming booking" : "Upcoming bookings"}
          note={`${byYou.length} booked by you, ${atYours.length} at your studios`}
          href="/my-bookings"
          link="My Bookings"
        />
      </ul>

      <section aria-labelledby="coming-up" className="flex flex-col gap-6">
        <h2
          id="coming-up"
          className="font-display text-3xl font-bold tracking-[-0.035em] text-neutral-950"
        >
          Coming up
        </h2>
        {upcoming.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {upcoming.slice(0, SHOWN).map((booking) => (
              <UpcomingRow
                key={booking.id}
                booking={booking}
                isHost={booking.hostId === user?.id}
              />
            ))}
          </ul>
        ) : (
          <EmptyState
            title="Nothing coming up."
            description="Confirmed bookings show up here, both the ones you make and the ones at your studios."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <Link href="/studios">Explore Studios</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/add-studio">Add New Studio</Link>
                </Button>
              </div>
            }
          />
        )}
      </section>
    </div>
  );
}

function NumberBox({
  value,
  label,
  note,
  href,
  link,
}: {
  value: number;
  label: string;
  note: string;
  href: string;
  link: string;
}) {
  return (
    <li className="group relative flex flex-col rounded-md border border-neutral-200 bg-neutral-50 p-6 transition-colors hover:border-neutral-950">
      <p className="font-display text-5xl font-bold leading-none tracking-[-0.05em] text-neutral-950">
        {value}
      </p>
      <p className="mt-3 text-sm font-semibold text-neutral-950">{label}</p>
      <p className="mt-1 text-sm text-neutral-600">{note}</p>
      <Link
        href={href}
        className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-neutral-950 underline underline-offset-4 after:absolute after:inset-0 after:rounded-md group-hover:no-underline"
      >
        {link}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </li>
  );
}

function UpcomingRow({ booking, isHost }: { booking: Booking; isHost: boolean }) {
  return (
    <li className="group relative flex items-center gap-4 rounded-md border border-neutral-200 bg-neutral-50 p-4 transition-colors hover:border-neutral-950 sm:gap-6">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-sm bg-neutral-100 sm:size-20">
        <StudioImage src={booking.studioImage} alt="" sizes="80px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-sm font-medium text-neutral-950">
          {formatShortDate(booking.date)} · {formatRange(booking)}
        </p>
        <Link
          href={isHost ? `/my-listings/${booking.studioId}/bookings` : "/my-bookings"}
          className="break-words font-display text-lg font-bold leading-tight tracking-[-0.025em] text-neutral-950 after:absolute after:inset-0 after:rounded-md"
        >
          {booking.studioName}
        </Link>
        <p className="min-w-0 break-words text-sm text-neutral-600">
          {isHost ? `Booked by ${booking.creatorName}` : `Your booking in ${booking.studioArea}`}
        </p>
      </div>
    </li>
  );
}

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-16" aria-busy="true">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="skeleton h-48 rounded-md" />
        <div className="skeleton h-48 rounded-md" />
        <div className="skeleton h-48 rounded-md" />
      </div>
      <div className="skeleton h-28 w-full rounded-md" />
    </div>
  );
}
