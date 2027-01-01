"use client";

import { useSyncExternalStore } from "react";
import useSWR from "swr";
import * as store from "@/lib/demo/store";
import type { DemoData } from "@/lib/demo/store";
import { todayISO } from "@/lib/format";

/**
 * Read the demo data store with SSR-safe semantics: prerender/first paint see
 * the empty snapshot, and real persisted values replace it after hydration.
 */
export function useDemoData(): DemoData {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, () => store.EMPTY_DATA);
}

/**
 * Today in Dhaka as `yyyy-mm-dd`, or "" until the page runs in the browser.
 * Pages are built ahead of time, when "today" would soon be the wrong day.
 */
export function useToday() {
  return useSyncExternalStore(watchDay, todayISO, () => "");
}

/** Looks at the clock every minute, for pages left open past midnight. */
function watchDay(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/** The optional parts the server has switched on. Undefined while loading. */
export function useSettings() {
  return useSWR<{ googleLogin: boolean; testLogin: boolean; photoUpload: boolean }>("/settings")
    .data;
}
