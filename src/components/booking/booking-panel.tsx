"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Info } from "lucide-react";
import type { Booking, Studio } from "@/lib/types";
import { useSession } from "@/lib/auth/session";
import { withNext } from "@/lib/safe-next";
import { formatDate, formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { BookingDialog } from "@/components/booking/booking-dialog";
import { BookingPicker } from "@/components/booking/booking-picker";
import { PriceSummary, Row } from "@/components/booking/price-summary";
import { useBookingChoice } from "@/components/booking/use-booking-choice";
import { BookingStatusBadge } from "@/components/status";
import { Button } from "@/components/ui/button";

export function BookingPanel({
  studio,
  hostName,
  weeklyHours,
}: {
  studio: Studio;
  hostName: string;
  weeklyHours: React.ReactNode;
}) {
  const { user, ready } = useSession();
  const router = useRouter();
  const choice = useBookingChoice(studio);
  const [isOpen, setIsOpen] = useState(false);
  const [sent, setSent] = useState<Booking | null>(null);

  const isOwn = user?.id === studio.ownerId;
  const isActive = studio.status === "active";
  const closed = studio.unavailableDates
    .filter((day) => choice.now && day >= choice.now.date)
    .sort();

  const start = () => {
    if (user) {
      setIsOpen(true);
      return;
    }
    toast("Log in to book this workspace.", {
      description: "You'll come straight back here, with your time still chosen.",
    });
    const query = new URLSearchParams();
    if (choice.date) query.set("date", choice.date);
    if (choice.startMin !== null) {
      query.set("start", String(choice.startMin));
      query.set("hours", String(choice.hours));
    }
    router.push(withNext("/login", `/studios/${studio.id}?${query}`));
  };

  if (sent) {
    return (
      <aside
        className="rounded-lg border border-neutral-200 bg-neutral-50 p-6 shadow-card"
        aria-live="polite"
      >
        <p className="eyebrow w-fit rounded-xs bg-success-soft px-2 py-1 !text-success">
          Request sent
        </p>
        <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-neutral-950">
          Your creative plans are in motion.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">
          {hostName} has your request now. You&rsquo;ll see the answer in My Bookings. Until
          it&rsquo;s confirmed, the time isn&rsquo;t held for you.
        </p>
        <dl className="mt-5 flex flex-col gap-3 border-t border-neutral-200 pt-5 text-sm">
          <Row label="Status">
            <BookingStatusBadge status={sent.status} />
          </Row>
          <Row label="Studio">{sent.studioName}</Row>
          <Row label="Date">{formatShortDate(sent.date)}</Row>
          <Row label="Time">{formatRange(sent)}</Row>
          <Row label="Total">{formatMoney(sent.total)}</Row>
        </dl>
        <div className="mt-6 flex flex-col gap-2.5">
          <Button asChild className="w-full">
            <Link href="/my-bookings">View My Bookings</Link>
          </Button>
          <Button variant="secondary" className="w-full" onClick={() => setSent(null)}>
            Book Another Time
          </Button>
        </div>
        <p className="mt-4 text-center text-xs text-neutral-500">Reference {sent.reference}</p>
      </aside>
    );
  }

  return (
    <aside className="flex flex-col gap-6 rounded-lg border border-neutral-200 bg-neutral-50 p-5 shadow-card sm:p-7">
      <div className="flex flex-col gap-1">
        <p className="font-display text-xl font-bold tracking-[-0.025em] text-neutral-950">
          {formatMoney(studio.hourlyRate)}{" "}
          <span className="text-sm font-medium text-neutral-600">/ hr</span>
        </p>
        {studio.securityDeposit > 0 ? (
          <p className="text-xs text-neutral-600">
            Plus a {formatMoney(studio.securityDeposit)} security deposit
          </p>
        ) : null}
      </div>

      {isActive ? <BookingPicker studio={studio} choice={choice} /> : null}

      {isActive ? <PriceSummary studio={studio} hours={choice.hours} total={choice.total} /> : null}

      <div className="overflow-hidden rounded-md">
        <dl className="text-xs leading-relaxed text-neutral-600">{weeklyHours}</dl>
        {closed.length > 0 ? (
          <p className="mt-2 text-xs text-neutral-600">
            Closed on{" "}
            {closed
              .slice(0, 3)
              .map((day) => formatDate(day, { month: "short", day: "numeric" }))
              .join(", ")}
            {closed.length > 3 ? " and other dates." : "."}
          </p>
        ) : null}
        <p className="mt-2 text-xs text-neutral-600">All times are Dhaka time.</p>
      </div>

      {isOwn ? (
        <div className="flex flex-col gap-3">
          <p className="rounded-sm bg-neutral-100 p-3 text-sm text-neutral-800">
            This is your studio, so you can&rsquo;t book it.
          </p>
          <Button asChild variant="secondary">
            <Link href={`/studios/edit/${studio.id}`}>Update Studio</Link>
          </Button>
        </div>
      ) : isActive ? (
        <Button size="lg" disabled={!ready} onClick={start}>
          Book Workspace Now
        </Button>
      ) : (
        <p className="rounded-sm bg-neutral-100 p-3 text-sm text-neutral-800">
          This studio isn&rsquo;t taking booking requests right now.
        </p>
      )}

      <div className="flex items-start gap-2 rounded-sm bg-warning-soft p-3 text-xs leading-relaxed text-neutral-800">
        <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
        <p>
          You send a request first. It stays pending until the host confirms it, and only then is
          the time yours.
        </p>
      </div>
      <p className="text-xs leading-relaxed text-neutral-600">
        You pay the host directly. StudioSpace never handles the money.
      </p>

      <BookingDialog
        studio={studio}
        hostName={hostName}
        choice={choice}
        open={isOpen}
        onOpenChange={setIsOpen}
        onSent={setSent}
      />
    </aside>
  );
}
