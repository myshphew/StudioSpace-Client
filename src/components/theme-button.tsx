"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { chooseTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Switches between light and dark. CSS picks the icon, so it is right from the first moment. */
export function ThemeButton({ className }: { className?: string }) {
  const isDark = useTheme() === "dark";
  return (
    <button
      type="button"
      aria-label="Dark theme"
      aria-pressed={isDark}
      title={isDark ? "Use the light theme" : "Use the dark theme"}
      onClick={() => chooseTheme(isDark ? "light" : "dark")}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-sm text-body transition-colors hover:bg-quiet hover:text-ink focus-visible:outline-2 focus-visible:outline-ink",
        className,
      )}
    >
      <Moon className="size-[18px] dark:hidden" aria-hidden />
      <Sun className="hidden size-[18px] dark:block" aria-hidden />
    </button>
  );
}

const watchPage = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

const useTheme = (): Theme =>
  useSyncExternalStore(
    watchPage,
    () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"),
    () => "light",
  );
