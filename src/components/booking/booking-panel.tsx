"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { Booking, Studio } from "@/lib/types";
import { useSession } from "@/lib/auth/session";
import { withNext } from "@/lib/safe-next";
import { formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { BookingDialog } from "@/components/booking/booking-dialog";
import { BookingPicker } from "@/components/booking/booking-picker";
import { PriceSummary, Row } from "@/components/booking/price-summary";
import { useBookingChoice } from "@/components/booking/use-booking-choice";
import { Lamp } from "@/components/lamp";
import { BookingStatusBadge } from "@/components/status";
import { Button } from "@/components/ui/button";

export function BookingPanel({ studio, hostName }: { studio: Studio; hostName: string }) {
  const { user, ready } = useSession();
  const router = useRouter();
  const choice = useBookingChoice(studio);
  const [isOpen, setIsOpen] = useState(false);
  const [sent, setSent] = useState<Booking | null>(null);

  const isOwn = user?.id === studio.ownerId;
  const isActive = studio.status === "active";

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
        className="rounded-lg border border-line bg-surface px-6 pb-7 shadow-card sm:px-7"
        aria-live="polite"
      >
        <Lamp cord={10} className="w-20" />
        <h2 className="type-block mt-6 text-ink">Request sent.</h2>
        <p className="mt-3 leading-relaxed text-body">
          {hostName} has your request now. You&rsquo;ll see the answer in My Bookings. Until
          it&rsquo;s confirmed, the time isn&rsquo;t held for you.
        </p>
        <dl className="mt-5 flex flex-col gap-3 border-t border-line pt-5 text-[15px]">
          <Row label="Status">
            <BookingStatusBadge status={sent.status} />
          </Row>
          <Row label="Studio">{sent.studioName}</Row>
          <Row label="Date">{formatShortDate(sent.date)}</Row>
          <Row label="Time">{formatRange(sent)}</Row>
          <Row label="Total">{formatMoney(sent.total)}</Row>
          <Row label="Reference">{sent.reference}</Row>
        </dl>
        <div className="mt-6 flex flex-col gap-2.5">
          <Button asChild className="w-full">
            <Link href="/my-bookings">View My Bookings</Link>
          </Button>
          <Button variant="secondary" className="w-full" onClick={() => setSent(null)}>
            Book Another Time
          </Button>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Book this studio"
      className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 shadow-card sm:p-7"
    >
      <p className="text-muted">
        <span className="font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-ink">
          {formatMoney(studio.hourlyRate)}
        </span>{" "}
        / hr
      </p>

      {isActive ? (
        <>
          <BookingPicker studio={studio} choice={choice} />
          <PriceSummary studio={studio} choice={choice} />
        </>
      ) : null}

      {isOwn ? (
        <div className="flex flex-col gap-3">
          <p className="text-[15px] leading-relaxed text-body">
            This is your studio, so you can&rsquo;t book it.
          </p>
          <Button asChild variant="secondary">
            <Link href={`/studios/edit/${studio.id}`}>Update Studio</Link>
          </Button>
        </div>
      ) : isActive ? (
        <>
          <Button size="lg" disabled={!ready} onClick={start}>
            Book Workspace Now
          </Button>
          <div className="flex items-start gap-3.5">
            <Lamp className="w-7" />
            <p className="text-[15px] leading-relaxed text-body">
              This sends a request. The time is yours once {hostName} confirms it, and you pay them
              directly.
            </p>
          </div>
        </>
      ) : (
        <div className="flex items-start gap-3.5">
          <Lamp className="w-7" />
          <p className="text-[15px] leading-relaxed text-body">
            This studio isn&rsquo;t taking booking requests right now.
          </p>
        </div>
      )}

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
