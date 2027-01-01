"use client";

import { Minus, Plus } from "lucide-react";
import type { Studio } from "@/lib/types";
import { formatMinutes } from "@/lib/format";
import type { BookingChoice } from "@/components/booking/use-booking-choice";
import { MonthCalendar, SelectedMark } from "@/components/booking/month-calendar";
import { LoadError } from "@/components/load-error";
import { cn } from "@/lib/utils";

/** Choose a day, a start time and a length. */
export function BookingPicker({ studio, choice }: { studio: Studio; choice: BookingChoice }) {
  const { now, slots, startMin, durations, hours, date } = choice;

  if (choice.error) return <LoadError error={choice.error} onRetry={choice.reload} />;
  if (!choice.isReady || !now) {
    return <div className="skeleton h-96 w-full rounded-md" aria-busy="true" />;
  }

  const hasFreeTime = slots.some((slot) => !slot.isBooked);
  return (
    <div className="flex flex-col gap-5">
      <MonthCalendar
        studio={studio}
        busy={choice.busy}
        now={now}
        selected={date}
        onSelect={(next) => choice.pick({ date: next })}
      />

      <div className="flex flex-col gap-2.5">
        <p className="text-[15px] font-semibold text-ink">Start time</p>
        {hasFreeTime ? (
          <div className="grid grid-cols-3 gap-2 min-[400px]:grid-cols-4" role="group" aria-label="Start times">
            {slots.map((slot) => {
              const isSelected = startMin === slot.startMin;
              return (
                <button
                  key={slot.startMin}
                  type="button"
                  disabled={slot.isBooked}
                  aria-pressed={isSelected}
                  aria-label={
                    formatMinutes(slot.startMin) + (slot.isBooked ? ", already booked" : "")
                  }
                  onClick={() => choice.pick({ date: date ?? undefined, startMin: slot.startMin })}
                  className={cn(
                    "relative h-11 rounded-sm border text-[15px] transition-colors",
                    slot.isBooked
                      ? "cursor-not-allowed border-line text-faint line-through"
                      : isSelected
                        ? "border-ink bg-strong font-semibold text-on-strong"
                        : "border-field text-ink hover:border-ink hover:bg-quiet",
                  )}
                >
                  {isSelected ? <SelectedMark /> : null}
                  {formatMinutes(slot.startMin)}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-[15px] text-body">
            {date
              ? "No free times on this day. Try another one."
              : "There are no free times right now."}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[15px] font-semibold text-ink">Hours</p>
          {durations.length === 0 ? (
            <p className="text-sm text-muted">Choose a start time first.</p>
          ) : null}
        </div>
        <div className="flex items-center gap-3">
          <HourButton
            label="One hour less"
            disabled={!durations.includes(hours - 1)}
            onClick={() => choice.pick({ hours: hours - 1 })}
          >
            <Minus className="size-[18px]" aria-hidden />
          </HourButton>
          <span aria-live="polite" className="type-card min-w-8 text-center text-ink">
            {hours}
            <span className="sr-only"> {hours === 1 ? "hour" : "hours"}</span>
          </span>
          <HourButton
            label="One hour more"
            disabled={!durations.includes(hours + 1)}
            onClick={() => choice.pick({ hours: hours + 1 })}
          >
            <Plus className="size-[18px]" aria-hidden />
          </HourButton>
        </div>
      </div>
    </div>
  );
}

function HourButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-sm border border-field text-ink transition-colors hover:border-ink hover:bg-quiet disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  );
}
