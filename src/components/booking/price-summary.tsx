import type { Studio } from "@/lib/types";
import { formatMoney, pluralize } from "@/lib/format";

/** Hours × price. The deposit is shown, but never added to the total. */
export function PriceSummary({
  studio,
  hours,
  total,
}: {
  studio: Studio;
  hours: number;
  total: number;
}) {
  return (
    <dl className="flex flex-col gap-3 border-y border-neutral-200 py-4 text-sm">
      <Row label={`${pluralize(hours, "hour")} × ${formatMoney(studio.hourlyRate)}`}>
        {formatMoney(total)}
      </Row>
      {studio.securityDeposit > 0 ? (
        <Row label="Security deposit, not in the total">
          <span className="text-neutral-600">{formatMoney(studio.securityDeposit)}</span>
        </Row>
      ) : null}
      <div className="flex items-center justify-between pt-1">
        <dt className="font-display text-base font-bold text-neutral-950">Total</dt>
        <dd className="font-display text-lg font-bold text-neutral-950">{formatMoney(total)}</dd>
      </div>
    </dl>
  );
}

export function Row({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-neutral-600">{label}</dt>
      <dd className="min-w-0 break-words text-right font-medium text-neutral-950">{children}</dd>
    </div>
  );
}
