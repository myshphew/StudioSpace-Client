"use client";

/**
 * Bookings and favorites still live in this browser. They move to the server
 * next, and then this file goes away.
 */
import type { Booking, CreateBookingInput, Studio, User } from "@/lib/types";
import { minutesOf, todayISO } from "@/lib/format";
import { hasOverlap } from "@/lib/schedule";

const STORAGE_KEY = "studiospace.demo.v4";
/** Earlier versions. The first one kept readable passwords, so clear them. */
const OLD_KEYS = [
  "studiospace.demo.v1",
  "studiospace.demo.v2",
  "studiospace.demo.v3",
  "studiospace.demo.session.v1",
];

export interface DemoData {
  bookings: Booking[];
  favorites: Record<string, string[]>;
  bookingSeq: number;
}

export const EMPTY_DATA: DemoData = { bookings: [], favorites: {}, bookingSeq: 0 };

let data: DemoData = EMPTY_DATA;
let loaded = false;
const listeners = new Set<() => void>();

export function getSnapshot(): DemoData {
  if (loaded || typeof window === "undefined") return data;
  loaded = true;
  try {
    for (const key of OLD_KEYS) window.localStorage.removeItem(key);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) data = { ...EMPTY_DATA, ...(JSON.parse(raw) as DemoData) };
  } catch {
    data = EMPTY_DATA;
  }
  return data;
}

function save(next: Partial<DemoData>) {
  data = { ...getSnapshot(), ...next };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage is blocked. Everything still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/* bookings */

type Result = { ok: true } | { ok: false; error: string };
export type BookingResult = { ok: true; booking: Booking } | { ok: false; error: string };

const GONE = "This time slot is no longer available.";

const setStatus = (id: string, status: Booking["status"]) =>
  save({ bookings: getSnapshot().bookings.map((b) => (b.id === id ? { ...b, status } : b)) });

export function createBooking(
  input: CreateBookingInput,
  studio: Studio,
  user: User,
): BookingResult {
  const { bookings, bookingSeq } = getSnapshot();
  if (hasOverlap(studio.id, input.date, input.start, input.hours, bookings)) {
    return { ok: false, error: GONE };
  }
  const booking: Booking = {
    id: crypto.randomUUID(),
    reference: `SS-${todayISO().slice(0, 4)}-${String(bookingSeq + 1).padStart(4, "0")}`,
    studioId: studio.id,
    studioName: studio.name,
    studioImage: studio.images[0] ?? null,
    creatorId: user.id,
    creatorName: user.name,
    creatorEmail: user.email,
    hostId: studio.ownerId,
    ...input,
    hourlyRate: studio.hourlyRate,
    securityDeposit: studio.securityDeposit,
    total: input.hours * studio.hourlyRate,
    status: "pending",
    createdAt: Date.now(),
  };
  save({ bookings: [...bookings, booking], bookingSeq: bookingSeq + 1 });
  return { ok: true, booking };
}

export function acceptBooking(id: string): Result {
  const { bookings } = getSnapshot();
  const booking = bookings.find((b) => b.id === id);
  if (!booking || booking.status !== "pending") return { ok: false, error: GONE };
  // Pending requests may overlap. Confirmed ones never do.
  const start = minutesOf(booking.start);
  const taken = bookings.some(
    (b) =>
      b.id !== id &&
      b.studioId === booking.studioId &&
      b.date === booking.date &&
      b.status === "confirmed" &&
      start < minutesOf(b.start) + b.hours * 60 &&
      start + booking.hours * 60 > minutesOf(b.start),
  );
  if (taken) return { ok: false, error: GONE };
  setStatus(id, "confirmed");
  return { ok: true };
}

export function declineBooking(id: string): Result {
  if (getSnapshot().bookings.find((b) => b.id === id)?.status !== "pending") {
    return { ok: false, error: "This request was already answered." };
  }
  setStatus(id, "declined");
  return { ok: true };
}

export function cancelBooking(id: string, userId: string): Result {
  const booking = getSnapshot().bookings.find((b) => b.id === id && b.creatorId === userId);
  if (booking?.status !== "pending" && booking?.status !== "confirmed") {
    return { ok: false, error: "This booking can't be cancelled." };
  }
  setStatus(id, "cancelled");
  return { ok: true };
}

/** Display status: completed bookings in the past, expired pending requests. */
export type DisplayStatus = Booking["status"] | "completed" | "expired";

export function displayStatus(b: Booking): DisplayStatus {
  const isPast = b.date < todayISO();
  if (b.status === "pending" && isPast) return "expired";
  if (b.status === "confirmed" && isPast) return "completed";
  return b.status;
}

/* favorites */

export function isFavorite(studioId: string, userId: string) {
  return (getSnapshot().favorites[userId] ?? []).includes(studioId);
}

export function toggleFavorite(studioId: string, userId: string): "added" | "removed" {
  const { favorites } = getSnapshot();
  const current = favorites[userId] ?? [];
  const isSaved = current.includes(studioId);
  save({
    favorites: {
      ...favorites,
      [userId]: isSaved ? current.filter((id) => id !== studioId) : [...current, studioId],
    },
  });
  return isSaved ? "removed" : "added";
}
