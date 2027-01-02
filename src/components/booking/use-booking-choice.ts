"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import type { Studio } from "@/lib/types";
import { useNow } from "@/lib/hooks";
import { durationsFrom, nextFreeDay, slotsFor, type BusyTime } from "@/lib/schedule";

interface Picked {
  date?: string;
  startMin?: number;
  hours?: number;
}

/** A choice that came back in the address after logging in. */
function pickedFrom(params: URLSearchParams): Picked {
  const number = (name: string) => {
    const value = params.get(name);
    return value && /^\d{1,4}$/.test(value) ? Number(value) : undefined;
  };
  const date = params.get("date");
  return {
    date: date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined,
    startMin: number("start"),
    hours: number("hours"),
  };
}

/** The studio's page with this choice in its address, to come back to after logging in. */
export function addressWithChoice(studio: Studio, choice: BookingChoice) {
  const query = new URLSearchParams();
  if (choice.date) query.set("date", choice.date);
  if (choice.startMin !== null) {
    query.set("start", String(choice.startMin));
    query.set("hours", String(choice.hours));
  }
  return `/studios/${studio.id}?${query}`;
}

/** The studio's confirmed bookings. Everything on the page shares one request. */
const useBusyTimes = (studio: Studio) =>
  useSWR<{ booked: BusyTime[] }>(`/studios/${studio.id}/availability`);

/** The first day that still has a free time, or null when there is none. */
export function useFreeDay(studio: Studio) {
  const now = useNow();
  const busy = useBusyTimes(studio).data?.booked;
  return {
    isReady: Boolean(now && busy),
    freeDay: now && busy ? nextFreeDay(studio, busy, now) : null,
  };
}

/**
 * The day, start time and length someone is choosing. Everything that can't be
 * booked any more drops out by itself when the busy times change.
 */
export function useBookingChoice(studio: Studio) {
  const now = useNow();
  const params = useSearchParams();
  const [picked, setPicked] = useState<Picked>(() => pickedFrom(params));
  const { data, error, mutate } = useBusyTimes(studio);
  const busy = data?.booked;
  const isReady = Boolean(now && busy);

  const date = picked.date ?? (now && busy ? nextFreeDay(studio, busy, now) : null);
  const slots = now && busy && date ? slotsFor(studio, date, busy, now) : [];
  const startMin =
    slots.find((slot) => slot.startMin === picked.startMin && !slot.isBooked)?.startMin ?? null;
  const durations =
    busy && date && startMin !== null ? durationsFrom(studio, date, startMin, busy) : [];
  // Keeps the chosen length when it fits, or else the longest one that does.
  const hours = Math.min(
    Math.max(picked.hours ?? studio.minHours, studio.minHours),
    durations.at(-1) ?? studio.maxHours,
  );

  return {
    now,
    busy: busy ?? [],
    isReady,
    error: data ? undefined : error,
    reload: () => mutate(),
    date,
    slots,
    startMin,
    durations,
    hours,
    endMin: startMin === null ? null : startMin + hours * 60,
    total: hours * studio.hourlyRate,
    pick: (changes: Picked) => setPicked((old) => ({ ...old, ...changes })),
  };
}

export type BookingChoice = ReturnType<typeof useBookingChoice>;
