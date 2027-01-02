import type { Booking } from "@/lib/types";
import { formatMoney, formatRange, formatShortDate } from "@/lib/format";
import { Row } from "@/components/booking/price-summary";
import { BookingStatusBadge } from "@/components/status";

/** What was sent, and what happens next. */
export function SentDetails({ booking, hostName }: { booking: Booking; hostName: string }) {
  return (
    <>
      <p className="leading-relaxed text-body">
        {hostName} has your request now. You&rsquo;ll see the answer in My Bookings. Until
        it&rsquo;s confirmed, the time isn&rsquo;t held for you.
      </p>
      <dl className="mt-5 flex flex-col gap-3 border-t border-line pt-5 text-[15px]">
        <Row label="Status">
          <BookingStatusBadge status={booking.status} />
        </Row>
        <Row label="Studio">{booking.studioName}</Row>
        <Row label="Date">{formatShortDate(booking.date)}</Row>
        <Row label="Time">{formatRange(booking)}</Row>
        <Row label="Total">{formatMoney(booking.total)}</Row>
        <Row label="Reference">{booking.reference}</Row>
      </dl>
    </>
  );
}
