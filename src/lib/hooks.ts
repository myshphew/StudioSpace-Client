"use client";

import { useSyncExternalStore } from "react";
import useSWR from "swr";
import { dhakaClock, minutesOf, todayISO } from "@/lib/format";
import type { Moment } from "@/lib/schedule";

/**
 * Today in Dhaka as `yyyy-mm-dd`, or "" until the page runs in the browser.
 * Pages are built ahead of time, when "today" would soon be the wrong day.
 */
export function useToday() {
  return useSyncExternalStore(watchDay, todayISO, () => "");
}

/** The time in Dhaka, or null until the page runs in the browser. */
export function useNow(): Moment | null {
  const clock = useSyncExternalStore(watchDay, dhakaClock, () => "");
  if (!clock) return null;
  return { date: clock.slice(0, 10), minutes: minutesOf(clock.slice(11)) };
}

/** Looks at the clock every minute, for pages left open for a long time. */
function watchDay(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/** The optional parts the server has switched on. Undefined while loading. */
export function useSettings() {
  return useSWR<{ googleLogin: boolean; testLogin: boolean; photoUpload: boolean }>("/settings")
    .data;
}
