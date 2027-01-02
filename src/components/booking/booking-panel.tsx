"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { Booking, Studio } from "@/lib/types";
import { useSession } from "@/lib/auth/session";
import { withNext } from "@/lib/safe-next";
import { formatMoney } from "@/lib/format";
import { BookingDialog } from "@/components/booking/booking-dialog";
import { BookingPicker } from "@/components/booking/booking-picker";
import { PriceSummary } from "@/components/booking/price-summary";
import { SentDetails } from "@/components/booking/sent-details";
import { addressWithChoice, useBookingChoice } from "@/components/booking/use-booking-choice";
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
    router.push(withNext("/login", addressWithChoice(studio, choice)));
  };

  if (sent) {
    return (
      <aside
        className="rounded-lg border border-line bg-surface p-6 shadow-card sm:p-7"
        aria-live="polite"
      >
        <h2 className="type-block text-ink">Request sent.</h2>
        <div className="mt-3">
          <SentDetails booking={sent} hostName={hostName} />
        </div>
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
          <p className="text-[15px] leading-relaxed text-body">
            This sends a request. The time is yours once {hostName} confirms it, and you pay them
            directly.
          </p>
        </>
      ) : (
        <p className="text-[15px] leading-relaxed text-body">
          This studio isn&rsquo;t taking booking requests right now.
        </p>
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
