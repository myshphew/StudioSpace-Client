import type { Studio } from "@/lib/types";
import type { BookingChoice } from "@/components/booking/use-booking-choice";
import { formatMoney, formatRange, formatShortDate, pluralize } from "@/lib/format";

/** Hours × price. The deposit is shown, but never added to the total. */
export function PriceSummary({ studio, choice }: { studio: Studio; choice: BookingChoice }) {
  const { date, startMin, endMin, hours, total } = choice;
  return (
    <div className="flex flex-col gap-1 border-t border-line pt-5" aria-live="polite">
      <p className="flex items-baseline justify-between gap-4">
        <span className="font-semibold text-ink">Total</span>
        <span className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
          {formatMoney(total)}
        </span>
      </p>
      <p className="text-[15px] text-muted">
        {pluralize(hours, "hour")} × {formatMoney(studio.hourlyRate)}
        {date && startMin !== null && endMin !== null
          ? `, ${formatShortDate(date)}, ${formatRange({ startMin, endMin })}`
          : ""}
      </p>
      {studio.securityDeposit > 0 ? (
        <p className="text-[15px] text-muted">
          Plus a {formatMoney(studio.securityDeposit)} security deposit
        </p>
      ) : null}
    </div>
  );
}

export function Row({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 break-words text-right font-medium text-ink">{children}</dd>
    </div>
  );
}
