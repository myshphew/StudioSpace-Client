"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ChevronDown } from "lucide-react";
import type { Booking, BookingStatus } from "@/lib/types";
import { changeAddress } from "@/lib/address";
import { api, errorMessage } from "@/lib/api";
import { useMyBookings } from "@/lib/bookings";
import { formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { refreshBookings } from "@/lib/refresh";
import { EmptyState } from "@/components/empty-state";
import { FilterPills } from "@/components/filter-pills";
import { LoadError } from "@/components/load-error";
import { DateBlock } from "@/components/booking/date-block";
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
import { cn } from "@/lib/utils";

const FILTERS: { value: string; label: string; statuses?: BookingStatus[] }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending", statuses: ["pending"] },
  { value: "confirmed", label: "Confirmed", statuses: ["confirmed"] },
  { value: "completed", label: "Completed", statuses: ["completed"] },
  { value: "cancelled", label: "Cancelled", statuses: ["cancelled"] },
  { value: "declined", label: "Not accepted", statuses: ["declined", "expired"] },
];

const isOpen = (booking: Booking) =>
  booking.status === "pending" || booking.status === "confirmed";
const detailsButtonId = (booking: Booking) => `details-of-${booking.id}`;
const cancelButtonId = (booking: Booking) => `cancel-${booking.id}`;

export function BookingsContent() {
  const { data, error, mutate } = useMyBookings();
  // The address holds the chosen part and the booking with its details open,
  // so a link from the Dashboard, a reload and the back button all show the right one.
  const params = useSearchParams();
  const filter = FILTERS.find((f) => f.value === params.get("show")) ?? FILTERS[0];
  const expanded = params.get("booking");
  const setFilter = (value: string) => changeAddress({ show: value === "all" ? null : value });
  const [cancelling, setCancelling] = useState<Booking | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  if (!data) {
    if (error) return <LoadError error={error} onRetry={() => mutate()} />;
    return <ListSkeleton />;
  }

  if (data.bookings.length === 0) {
    return (
      <EmptyState
        title="No bookings yet."
        description="Your next creative session starts with a request. Find a space and pick a time."
        action={
          <Button asChild>
            <Link href="/studios">Explore Studios</Link>
          </Button>
        }
      />
    );
  }

  const inFilter = (statuses?: BookingStatus[]) =>
    statuses ? data.bookings.filter((b) => statuses.includes(b.status)) : data.bookings;
  const visible = inFilter(filter.statuses);
  // The server sends the latest date first. What is still to come reads better the other way.
  const groups = [
    { title: "Coming up", bookings: visible.filter(isOpen).reverse() },
    { title: "Earlier and closed", bookings: visible.filter((booking) => !isOpen(booking)) },
  ].filter((group) => group.bookings.length > 0);

  return (
    <div className="@container">
      <FilterPills
        label="Show bookings"
        options={FILTERS.map((f) => ({ ...f, count: inFilter(f.statuses).length }))}
        value={filter.value}
        onChange={setFilter}
      />

      {groups.length > 0 ? (
        groups.map((group) => (
          <section key={group.title} className="mt-9">
            <h2 className="type-card text-ink">{group.title}</h2>
            <ul className="mt-4 border-b border-line">
              {group.bookings.map((booking) => (
                <BookingRow
                  key={booking.id}
                  booking={booking}
                  isExpanded={expanded === booking.id}
                  onToggle={() =>
                    changeAddress({ booking: expanded === booking.id ? null : booking.id })
                  }
                  onCancel={() => {
                    setCancelling(booking);
                    setIsCancelling(true);
                  }}
                />
              ))}
            </ul>
          </section>
        ))
      ) : (
        <EmptyState
          className="mt-8"
          title="Nothing here right now."
          description="None of your bookings are in this state."
          action={
            <Button variant="secondary" onClick={() => setFilter("all")}>
              Show All
            </Button>
          }
        />
      )}

      {cancelling ? (
        <CancelDialog booking={cancelling} open={isCancelling} onOpenChange={setIsCancelling} />
      ) : null}
    </div>
  );
}

function BookingRow({
  booking,
  isExpanded,
  onToggle,
  onCancel,
}: {
  booking: Booking;
  isExpanded: boolean;
  onToggle: () => void;
  onCancel: () => void;
}) {
  const detailsId = `booking-${booking.id}`;

  return (
    <li className="grid grid-cols-[64px_minmax(0,1fr)_30px] items-start gap-x-3.5 gap-y-4 border-t border-line py-5 @2xl:grid-cols-[48px_92px_minmax(0,1fr)_auto] @2xl:items-center @2xl:gap-x-5.5 @min-[54rem]:grid-cols-[48px_92px_minmax(0,1fr)_auto_auto]">
      <DateBlock date={booking.date} className="hidden @2xl:flex" />
      <Link
        href={`/studios/${booking.studioId}`}
        tabIndex={-1}
        aria-hidden
        className="relative size-16 overflow-hidden rounded-sm bg-quiet @2xl:h-[70px] @2xl:w-[92px]"
      >
        <StudioImage src={booking.studioImage} alt="" sizes="92px" className="object-cover" />
      </Link>

      <div className="min-w-0 text-[15px] text-body">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link
            href={`/studios/${booking.studioId}`}
            className="min-w-0 break-words font-display text-lg font-bold leading-snug tracking-[-0.025em] text-ink underline-offset-4 hover:underline"
          >
            {booking.studioName}
          </Link>
          <BookingStatusBadge status={booking.status} />
        </div>
        <p className="mt-1 font-medium text-ink">
          <span className="@2xl:hidden">{formatShortDate(booking.date)}, </span>
          {formatRange(booking)}
        </p>
        <p className="mt-0.5 break-words">
          {booking.address || booking.studioArea}
          {booking.status === "pending" ? ". You get the address once the host confirms." : ""}
        </p>
        {booking.closedReason ? <p className="mt-0.5">{booking.closedReason}</p> : null}
      </div>

      <div className="col-span-full row-start-2 flex gap-2 empty:hidden @2xl:col-start-3 @min-[54rem]:col-end-5 @min-[54rem]:col-start-4 @min-[54rem]:row-start-1">
        <InvoiceButton
          booking={booking}
          label={`Download invoice for ${booking.studioName}`}
          className="px-3 @max-2xl:flex-1"
        />
        {isOpen(booking) ? (
          <Button
            id={cancelButtonId(booking)}
            variant="secondary"
            size="sm"
            aria-label={`Cancel booking at ${booking.studioName}`}
            onClick={onCancel}
            className="px-3 @max-2xl:flex-1"
          >
            Cancel Booking
          </Button>
        ) : null}
      </div>

      {/* On phones only the arrow, in the corner. */}
      <Button
        id={detailsButtonId(booking)}
        variant="ghost"
        size="sm"
        aria-expanded={isExpanded}
        aria-controls={isExpanded ? detailsId : undefined}
        aria-label={`Details of ${booking.studioName}, ${formatShortDate(booking.date)}`}
        onClick={onToggle}
        className="col-start-3 row-start-1 -my-2 w-11 px-0 font-medium text-body @2xl:col-start-4 @2xl:my-0 @2xl:w-auto @2xl:px-3 @min-[54rem]:-ml-3.5 @min-[54rem]:col-start-5"
      >
        <span className="hidden @2xl:inline">Details</span>
        <ChevronDown
          className={cn("size-4 transition-transform duration-200", isExpanded && "rotate-180")}
          aria-hidden
        />
      </Button>

      {isExpanded ? <BookingFacts id={detailsId} booking={booking} /> : null}
    </li>
  );
}

function BookingFacts({ id, booking }: { id: string; booking: Booking }) {
  return (
    <dl
      id={id}
      className="col-span-full grid gap-x-7 gap-y-4 rounded-md bg-quiet px-5 py-4.5 text-[15px] text-ink @md:grid-cols-2 @2xl:col-start-2 @min-[54rem]:grid-cols-3"
    >
      {booking.hostName ? (
        <Fact name="Host">
          {booking.hostName}
          {booking.hostEmail ? (
            <>
              ,{" "}
              <a href={`mailto:${booking.hostEmail}`} className="underline underline-offset-4">
                {booking.hostEmail}
              </a>
            </>
          ) : null}
        </Fact>
      ) : null}
      <Fact name="Price">{formatMoney(booking.total)}, paid directly to the host</Fact>
      {booking.securityDeposit > 0 ? (
        <Fact name="Deposit">{formatMoney(booking.securityDeposit)}</Fact>
      ) : null}
      {booking.message ? (
        <Fact name="Your message">
          <span className="whitespace-pre-line">“{booking.message}”</span>
        </Fact>
      ) : null}
      <Fact name="Reference">{booking.reference}</Fact>
    </dl>
  );
}

function Fact({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted">{name}</dt>
      <dd className="mt-0.5 [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

/** One dialog for the whole list, because a cancelled booking moves to another part of it. */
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
      <DialogContent
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          // The button that opened this is gone once the booking is cancelled.
          const button =
            document.getElementById(cancelButtonId(booking)) ??
            document.getElementById(detailsButtonId(booking));
          button?.focus();
        }}
      >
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

/** Also used by the lists of booking requests. */
export function ListSkeleton() {
  return (
    <div aria-busy="true">
      <div className="skeleton mb-9 h-11 w-full max-w-lg rounded-sm" />
      {[1, 2, 3].map((row) => (
        <div key={row} className="flex gap-5 border-t border-line py-5">
          <div className="skeleton size-16 shrink-0 rounded-sm" />
          <div className="flex w-full flex-col gap-2.5 pt-1">
            <div className="skeleton h-5 w-full max-w-60 rounded-xs" />
            <div className="skeleton h-4 w-full max-w-96 rounded-xs" />
          </div>
        </div>
      ))}
    </div>
  );
}
