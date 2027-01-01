"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDaysISO, formatDate, weekdayOf } from "@/lib/format";
import { isFreeDay, type BusyTime, type Moment, type Schedule } from "@/lib/schedule";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/** `2026-12` and 1 → `2027-01`. */
function shiftMonth(month: string, by: number) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + by, 1)).toISOString().slice(0, 7);
}

function daysOf(month: string) {
  const days: string[] = [];
  for (let day = `${month}-01`; day.startsWith(month); day = addDaysISO(day, 1)) days.push(day);
  return days;
}

/** One month of days. Days without a free time can't be chosen. */
export function MonthCalendar({
  studio,
  busy,
  now,
  selected,
  onSelect,
}: {
  studio: Schedule;
  busy: BusyTime[];
  now: Moment;
  selected: string | null;
  onSelect: (date: string) => void;
}) {
  const [turnedTo, setTurnedTo] = useState<string | null>(null);
  const month = turnedTo ?? (selected ?? now.date).slice(0, 7);
  const days = daysOf(month);
  const label = formatDate(days[0], { month: "long", year: "numeric" });
  const lastDay = addDaysISO(now.date, studio.advanceWindowDays);

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold text-ink" aria-live="polite">
          {label}
        </p>
        <div className="flex gap-2">
          <MonthButton
            label="Previous month"
            disabled={month <= now.date.slice(0, 7)}
            onClick={() => setTurnedTo(shiftMonth(month, -1))}
          >
            <ChevronLeft className="size-[18px]" aria-hidden />
          </MonthButton>
          <MonthButton
            label="Next month"
            disabled={month >= lastDay.slice(0, 7)}
            onClick={() => setTurnedTo(shiftMonth(month, 1))}
          >
            <ChevronRight className="size-[18px]" aria-hidden />
          </MonthButton>
        </div>
      </div>

      <div
        className="grid grid-cols-7 gap-1 text-center"
        role="group"
        aria-label={`Days in ${label}`}
      >
        {WEEKDAYS.map((day) => (
          <p key={day} className="text-[13px] text-muted" aria-hidden>
            {day}
          </p>
        ))}
        {days.map((date, i) => {
          const isFree = isFreeDay(studio, date, busy, now);
          const isSelected = selected === date;
          const name = formatDate(date, { weekday: "long", month: "long", day: "numeric" });
          return (
            <button
              key={date}
              type="button"
              disabled={!isFree}
              onClick={() => onSelect(date)}
              aria-pressed={isSelected}
              aria-label={isFree ? name : `${name}, unavailable`}
              style={i === 0 ? { gridColumnStart: weekdayOf(date) + 1 } : undefined}
              className={cn(
                "relative flex h-10 items-center justify-center rounded-sm text-[15px] transition-colors",
                isSelected && "bg-strong font-semibold text-on-strong",
                !isSelected && isFree && "text-ink hover:bg-quiet",
                !isSelected && !isFree && "text-faint line-through",
              )}
            >
              {isSelected ? <SelectedMark /> : null}
              {Number(date.slice(-2))}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** The lamp's glow at the top of the chosen day or time. */
export function SelectedMark() {
  return (
    <span
      aria-hidden
      className="absolute left-1/2 top-0 h-1.5 w-3 -translate-x-1/2 rounded-b-full bg-brand-orange"
    />
  );
}

function MonthButton({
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
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-11 items-center justify-center rounded-sm border border-field text-ink transition-colors hover:border-ink hover:bg-quiet disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  );
}
