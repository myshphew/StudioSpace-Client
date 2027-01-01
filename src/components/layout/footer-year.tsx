"use client";

import { useToday } from "@/lib/hooks";

/** The current year. Pages are built ahead of time, so the browser fills it in. */
export function FooterYear() {
  return <span>{useToday().slice(0, 4)}</span>;
}
