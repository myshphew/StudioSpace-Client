"use client";

import { useEffect, useLayoutEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { DataProvider } from "@/components/data-provider";
import { SessionProvider } from "@/lib/auth/session";
import { watchTheme } from "@/lib/theme";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
    return () => lenis.destroy();
  }, []);

  useEffect(clearOldDemoData, []);
  useLayoutEffect(watchTheme, []);

  return (
    <DataProvider>
      <SessionProvider>
        {children}
        <Toaster
          position="bottom-right"
          // Above the booking bar of a studio page.
          mobileOffset={{ bottom: "calc(var(--bottom-bar, 0px) + 1rem)" }}
          toastOptions={{ classNames: toastClasses }}
        />
      </SessionProvider>
    </DataProvider>
  );
}

/**
 * The first version of this site kept accounts, with readable passwords, and
 * bookings in the browser. Clears what it left behind.
 */
function clearOldDemoData() {
  try {
    for (const key of Object.keys(window.localStorage))
      if (key.startsWith("studiospace.demo.")) window.localStorage.removeItem(key);
  } catch {
    // Storage is blocked, so nothing was left behind either.
  }
}

const toastClasses = {
  toast:
    "!bg-surface !border !border-line !rounded-md !text-ink !shadow-dropdown !font-sans !text-sm",
  description: "!text-muted",
  actionButton: "!bg-strong !text-on-strong",
  success: "[&_svg]:text-success",
  error: "[&_svg]:text-error",
};
