"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDaysISO, formatDate, weekdayOf } from "@/lib/format";
import { isFreeDay, type BusyTime, type Moment, type Schedule } from "@/lib/schedule";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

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
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <MonthButton
          label="Previous month"
          disabled={month <= now.date.slice(0, 7)}
          onClick={() => setTurnedTo(shiftMonth(month, -1))}
        >
          <ChevronLeft className="size-4" aria-hidden />
        </MonthButton>
        <p className="text-sm font-semibold text-neutral-950" aria-live="polite">
          {label}
        </p>
        <MonthButton
          label="Next month"
          disabled={month >= lastDay.slice(0, 7)}
          onClick={() => setTurnedTo(shiftMonth(month, 1))}
        >
          <ChevronRight className="size-4" aria-hidden />
        </MonthButton>
      </div>

      <div
        className="grid grid-cols-7 gap-1 text-center"
        role="group"
        aria-label={`Days in ${label}`}
      >
        {WEEKDAYS.map((day, i) => (
          <p
            key={i}
            className="pb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500"
            aria-hidden
          >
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
                "flex h-9 items-center justify-center rounded-xs text-sm transition-colors",
                isSelected && "bg-neutral-950 font-semibold text-brand-canvas",
                !isSelected &&
                  isFree &&
                  "border border-neutral-200 text-neutral-950 hover:bg-neutral-100",
                !isSelected && !isFree && "text-neutral-400 line-through decoration-neutral-300",
              )}
            >
              {Number(date.slice(-2))}
            </button>
          );
        })}
      </div>

      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-neutral-500">
        <Legend swatch="bg-neutral-950" label="Selected" />
        <Legend swatch="border border-neutral-300" label="Free" />
        <span>
          <s>12</s> Unavailable
        </span>
      </p>
    </div>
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
      className="flex size-8 items-center justify-center rounded-xs text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn("inline-block size-2.5 rounded-xs", swatch)} aria-hidden />
      {label}
    </span>
  );
}
