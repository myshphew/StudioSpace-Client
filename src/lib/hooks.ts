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

/** Whether the screen fits a media query. False until the page runs in the browser. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** The optional parts the server has switched on. Undefined while loading. */
export function useSettings() {
  return useSWR<{ googleLogin: boolean; photoUpload: boolean }>("/settings").data;
}
