import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

/** A date as on a tear-off calendar: weekday, day and month under each other. */
export function DateBlock({ date, className }: { date: string; className?: string }) {
  return (
    <time
      dateTime={date}
      className={cn("flex w-11 shrink-0 flex-col items-center text-[13px] leading-tight text-muted", className)}
    >
      <span>{formatDate(date, { weekday: "short" })} </span>
      <span className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.04em] text-ink">
        {formatDate(date, { day: "numeric" })}{" "}
      </span>
      <span>{formatDate(date, { month: "short" })}</span>
    </time>
  );
}
