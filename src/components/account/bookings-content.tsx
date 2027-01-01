"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Mail, MapPin } from "lucide-react";
import type { Booking, BookingStatus } from "@/lib/types";
import { api, errorMessage } from "@/lib/api";
import { useMyBookings } from "@/lib/bookings";
import { formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { refreshBookings } from "@/lib/refresh";
import { EmptyState } from "@/components/empty-state";
import { LoadError } from "@/components/load-error";
import { InvoiceButton } from "@/components/booking/invoice-button";
import { BookingStatusBadge } from "@/components/status";
import { StudioImage } from "@/components/studio/studio-image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TABS: { value: string; label: string; statuses?: BookingStatus[] }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending", statuses: ["pending"] },
  { value: "confirmed", label: "Confirmed", statuses: ["confirmed"] },
  { value: "completed", label: "Completed", statuses: ["completed"] },
  { value: "cancelled", label: "Cancelled", statuses: ["cancelled"] },
  { value: "declined", label: "Not accepted", statuses: ["declined", "expired"] },
];

export function BookingsContent() {
  const { data, error, mutate } = useMyBookings();
  const [tab, setTab] = useState("all");

  if (!data) {
    if (error) return <LoadError error={error} onRetry={() => mutate()} />;
    return <ListSkeleton />;
  }

  const inTab = (statuses?: BookingStatus[]) =>
    statuses ? data.bookings.filter((b) => statuses.includes(b.status)) : data.bookings;
  const visible = inTab(TABS.find((t) => t.value === tab)?.statuses);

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
        {visible.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {visible.map((booking) => (
              <BookingRow key={booking.id} booking={booking} />
            ))}
          </ul>
        ) : data.bookings.length === 0 ? (
          <EmptyState
            title="No bookings yet."
            description="Your next creative session starts with a request. Find a space and pick a time."
            action={
              <Button asChild>
                <Link href="/studios">Explore Studios</Link>
              </Button>
            }
          />
        ) : (
          <EmptyState
            title="Nothing here right now."
            description="None of your bookings are in this state."
            action={
              <Button variant="secondary" onClick={() => setTab("all")}>
                Show All
              </Button>
            }
          />
        )}
      </TabsContent>
    </Tabs>
  );
}

function BookingRow({ booking }: { booking: Booking }) {
  const [isCancelling, setIsCancelling] = useState(false);
  const canCancel = booking.status === "pending" || booking.status === "confirmed";

  return (
    <li className="flex flex-col gap-5 rounded-md border border-line bg-surface p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
      <Link
        href={`/studios/${booking.studioId}`}
        tabIndex={-1}
        aria-hidden
        className="relative aspect-[4/3] overflow-hidden rounded-sm bg-quiet sm:aspect-auto sm:size-24 sm:shrink-0"
      >
        <StudioImage
          src={booking.studioImage}
          alt=""
          sizes="(min-width: 640px) 120px, 92vw"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/studios/${booking.studioId}`}
            className="min-w-0 break-words font-display text-lg font-bold tracking-[-0.025em] text-ink underline-offset-4 hover:underline"
          >
            {booking.studioName}
          </Link>
          <BookingStatusBadge status={booking.status} />
        </div>
        <p className="text-[15px] text-body">
          {formatShortDate(booking.date)} · {formatRange(booking)}
        </p>
        {booking.hostName ? (
          <p className="flex items-start gap-2 text-[15px] text-body">
            <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
            {booking.address || booking.studioArea}
          </p>
        ) : null}
        {booking.hostEmail ? (
          <p className="flex items-start gap-2 text-[15px] text-body">
            <Mail className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
            <span className="min-w-0 break-words">
              {booking.hostName},{" "}
              <a href={`mailto:${booking.hostEmail}`} className="underline underline-offset-4">
                {booking.hostEmail}
              </a>
            </span>
          </p>
        ) : null}
        {booking.closedReason ? (
          <p className="text-[15px] text-body">{booking.closedReason}</p>
        ) : null}
        {booking.message ? (
          <p className="max-w-xl truncate text-[15px] text-muted" title={booking.message}>
            “{booking.message}”
          </p>
        ) : null}
        <p className="text-sm text-muted">
          {booking.reference} · {formatMoney(booking.total)}
          {booking.securityDeposit > 0 ? ` · deposit ${formatMoney(booking.securityDeposit)}` : ""},
          paid directly to the host
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap gap-2.5 empty:hidden sm:flex-col sm:items-stretch">
        <InvoiceButton booking={booking} label={`Download invoice for ${booking.studioName}`} />
        {canCancel ? (
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Cancel booking at ${booking.studioName}`}
            onClick={() => setIsCancelling(true)}
          >
            Cancel Booking
          </Button>
        ) : null}
      </div>

      <CancelDialog booking={booking} open={isCancelling} onOpenChange={setIsCancelling} />
    </li>
  );
}

function CancelDialog({
  booking,
  open,
  onOpenChange,
}: {
  booking: Booking;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const cancel = async () => {
    setBusy(true);
    setProblem("");
    try {
      await api(`/bookings/${booking.id}/cancel`, { method: "PATCH" });
      await refreshBookings();
      onOpenChange(false);
      toast.success("Booking cancelled.", {
        description: `${booking.studioName}, ${formatShortDate(booking.date)}.`,
      });
    } catch (error) {
      setProblem(errorMessage(error));
    }
    setBusy(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy) return;
        setProblem("");
        onOpenChange(next);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancel this booking?</DialogTitle>
          <DialogDescription>
            <strong className="font-semibold text-ink">{booking.studioName}</strong>,{" "}
            {formatShortDate(booking.date)}, {formatRange(booking)}.{" "}
            {booking.status === "pending"
              ? "The host hasn't answered yet, so this only takes your request back."
              : "The host is counting on you, so tell them too. Their cancellation policy applies, and the time opens up for others."}
          </DialogDescription>
        </DialogHeader>
        {problem ? (
          <p className="rounded-sm bg-error-soft px-4 py-3 text-[15px] text-error" role="alert">
            {problem}
          </p>
        ) : null}
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={busy}>
            Keep Booking
          </Button>
          <Button variant="dark" onClick={cancel} disabled={busy}>
            {busy ? "Cancelling..." : "Cancel Booking"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ListSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      <div className="skeleton mb-4 h-10 w-full max-w-md" />
      <div className="skeleton h-32 w-full rounded-md" />
      <div className="skeleton h-32 w-full rounded-md" />
    </div>
  );
}
