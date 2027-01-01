/**
 * When a studio can be booked. The server has the same rules in its own
 * src/schedule.ts and checks every request again. All times are Dhaka time.
 */
import type { Studio } from "@/lib/types";
import { addDaysISO, minutesOf, weekdayOf } from "@/lib/format";

export interface Moment {
  date: string;
  minutes: number;
}

export interface TimeRange {
  startMin: number;
  endMin: number;
}

/** A confirmed booking of this studio. */
export interface BusyTime extends TimeRange {
  date: string;
}

export type Schedule = Pick<
  Studio,
  "weeklyHours" | "unavailableDates" | "advanceWindowDays" | "minHours" | "maxHours"
>;

export const overlaps = (a: TimeRange, b: TimeRange) =>
  a.startMin < b.endMin && a.endMin > b.startMin;

function openingHours(studio: Schedule, date: string): TimeRange | null {
  if (studio.unavailableDates.includes(date)) return null;
  const day = studio.weeklyHours[weekdayOf(date)];
  return day ? { startMin: minutesOf(day.open), endMin: minutesOf(day.close) } : null;
}

/** From today up to the studio's book-ahead limit. */
export const isBookableDate = (studio: Schedule, date: string, now: Moment) =>
  date >= now.date && date <= addDaysISO(now.date, studio.advanceWindowDays);

export interface Slot {
  startMin: number;
  isBooked: boolean;
}

/** Every start time still to come that leaves room for the shortest booking. */
export function slotsFor(studio: Schedule, date: string, busy: BusyTime[], now: Moment): Slot[] {
  const open = openingHours(studio, date);
  if (!open || !isBookableDate(studio, date, now)) return [];
  const slots: Slot[] = [];
  for (
    let startMin = open.startMin;
    startMin + studio.minHours * 60 <= open.endMin;
    startMin += 60
  ) {
    const time = { startMin, endMin: startMin + studio.minHours * 60 };
    if (date === now.date && startMin <= now.minutes) continue;
    const isBooked = busy.some((other) => other.date === date && overlaps(time, other));
    slots.push({ startMin, isBooked });
  }
  return slots;
}

/** How many hours can be booked from this start: up to closing time or the next booking. */
export function durationsFrom(
  studio: Schedule,
  date: string,
  startMin: number,
  busy: BusyTime[],
): number[] {
  const open = openingHours(studio, date);
  if (!open) return [];
  const next = busy
    .filter((other) => other.date === date && other.startMin >= startMin)
    .map((other) => other.startMin);
  const room = Math.floor((Math.min(open.endMin, ...next) - startMin) / 60);
  const options: number[] = [];
  for (let h = studio.minHours; h <= Math.min(room, studio.maxHours); h++) options.push(h);
  return options;
}

export const isFreeDay = (studio: Schedule, date: string, busy: BusyTime[], now: Moment) =>
  slotsFor(studio, date, busy, now).some((slot) => !slot.isBooked);

/** The first day with a free time, or null. */
export function nextFreeDay(studio: Schedule, busy: BusyTime[], now: Moment) {
  for (let i = 0; i <= studio.advanceWindowDays; i++) {
    const date = addDaysISO(now.date, i);
    if (isFreeDay(studio, date, busy, now)) return date;
  }
  return null;
}
