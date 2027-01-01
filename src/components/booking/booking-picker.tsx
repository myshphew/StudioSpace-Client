"use client";

import { CalendarDays, Clock8, Hourglass, type LucideIcon } from "lucide-react";
import type { Studio } from "@/lib/types";
import { formatMinutes, pluralize } from "@/lib/format";
import type { BookingChoice } from "@/components/booking/use-booking-choice";
import { MonthCalendar } from "@/components/booking/month-calendar";
import { LoadError } from "@/components/load-error";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { cn } from "@/lib/utils";

/** Choose a day, a start time and a length. */
export function BookingPicker({ studio, choice }: { studio: Studio; choice: BookingChoice }) {
  const { now, slots, startMin, durations, hours, date } = choice;

  if (choice.error) return <LoadError error={choice.error} onRetry={choice.reload} />;
  if (!choice.isReady || !now) {
    return <div className="skeleton h-96 w-full rounded-md" aria-busy="true" />;
  }

  const free = slots.filter((slot) => !slot.isBooked);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label icon={CalendarDays}>Select date</Label>
        <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3">
          <MonthCalendar
            studio={studio}
            busy={choice.busy}
            now={now}
            selected={date}
            onSelect={(next) => choice.pick({ date: next })}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label icon={Clock8}>Start time</Label>
        {free.length === 0 ? (
          <p className="text-sm text-neutral-700">
            {date
              ? "No free times on this day. Try another one."
              : "There are no free times right now."}
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Start times">
            {slots.map((slot) => (
              <button
                key={slot.startMin}
                type="button"
                disabled={slot.isBooked}
                aria-pressed={startMin === slot.startMin}
                aria-label={
                  formatMinutes(slot.startMin) + (slot.isBooked ? ", already booked" : "")
                }
                onClick={() => choice.pick({ date: date ?? undefined, startMin: slot.startMin })}
                className={cn(
                  "h-10 rounded-sm border text-sm transition-colors",
                  slot.isBooked
                    ? "cursor-not-allowed border-dashed border-neutral-200 bg-transparent text-neutral-400 line-through"
                    : startMin === slot.startMin
                      ? "border-neutral-950 bg-neutral-950 font-semibold text-brand-canvas"
                      : "border-neutral-300 bg-transparent text-neutral-950 hover:border-neutral-500",
                )}
              >
                {formatMinutes(slot.startMin)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label icon={Hourglass}>Duration</Label>
        {durations.length > 0 ? (
          <Select value={String(hours)} onValueChange={(v) => choice.pick({ hours: Number(v) })}>
            <SelectTrigger aria-label="Duration">{pluralize(hours, "hour")}</SelectTrigger>
            <SelectContent>
              {durations.map((h) => (
                <SelectItem key={h} value={String(h)}>
                  {pluralize(h, "hour")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <p className="text-sm text-neutral-600">
            Choose a start time first. The shortest booking is {pluralize(studio.minHours, "hour")}.
          </p>
        )}
      </div>
    </div>
  );
}

function Label({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
      <Icon className="size-3.5" aria-hidden />
      {children}
    </p>
  );
}
