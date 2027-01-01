import type { Studio } from "@/lib/types";
import { addDaysISO, minutesOf, todayISO, weekdayOf } from "@/lib/format";

export interface TimeSlot {
  start: string; // "14:00"
  minutes: number; // minutes from midnight
  available: boolean;
}

/** The parts of a studio that decide when it can be booked. */
type Schedule = Pick<
  Studio,
  "id" | "weeklyHours" | "unavailableDates" | "advanceWindowDays" | "minHours" | "maxHours"
>;

interface Booked {
  studioId: string;
  date: string;
  start: string;
  hours: number;
  status: string;
}

const covers = (startMin: number, endMin: number, otherStart: number, otherEnd: number) =>
  startMin < otherEnd && endMin > otherStart;

/** Opening window for a studio on a specific ISO date, or null when closed. */
export function hoursForDate(studio: Schedule, iso: string) {
  if (studio.unavailableDates.includes(iso)) return null;
  return studio.weeklyHours[weekdayOf(iso)] ?? null;
}

function busyFor(bookings: Booked[], studioId: string, iso: string) {
  return bookings
    .filter(
      (b) =>
        b.studioId === studioId &&
        b.date === iso &&
        (b.status === "pending" || b.status === "confirmed"),
    )
    .map((b) => ({ start: minutesOf(b.start), end: minutesOf(b.start) + b.hours * 60 }));
}

/**
 * Bookable hourly start times for a date, given weekly hours, the desired
 * duration, unavailable dates and recorded bookings.
 */
export function getSlotsForDate(
  studio: Schedule,
  iso: string,
  hours: number,
  bookings: Booked[],
): TimeSlot[] {
  const open = hoursForDate(studio, iso);
  if (!open) return [];
  const openMin = minutesOf(open.open);
  const closeMin = minutesOf(open.close);
  const busy = busyFor(bookings, studio.id, iso);
  const need = Math.max(studio.minHours, Math.min(hours, studio.maxHours));

  const slots: TimeSlot[] = [];
  for (let t = openMin; t < closeMin; t += 60) {
    const end = t + need * 60;
    const clash = end > closeMin || busy.some((b) => covers(t, end, b.start, b.end));
    slots.push({ start: minutesToLabel(t), minutes: t, available: !clash });
  }
  return slots;
}

export function minutesToLabel(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Within the advance booking window, not in the past. */
export function isWithinWindow(studio: Schedule, iso: string) {
  const today = todayISO();
  return iso >= today && iso <= addDaysISO(today, studio.advanceWindowDays);
}

/** True when a booking of `hours` starting at `start` overlaps recorded bookings. */
export function hasOverlap(
  studioId: string,
  iso: string,
  start: string,
  hours: number,
  bookings: Booked[],
) {
  const startMin = minutesOf(start);
  const endMin = startMin + hours * 60;
  return busyFor(bookings, studioId, iso).some((b) => covers(startMin, endMin, b.start, b.end));
}

/** The next day the studio is open. */
export function nextOpenDay(studio: Schedule) {
  const today = todayISO();
  for (let i = 1; i <= 14; i++) {
    const iso = addDaysISO(today, i);
    if (hoursForDate(studio, iso)) return iso;
  }
  return null;
}
