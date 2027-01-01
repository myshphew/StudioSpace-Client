"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { ACCOUNT_LINKS, type AccountLink } from "@/lib/account-links";
import { useWaitingCount } from "@/lib/bookings";
import { cn } from "@/lib/utils";

/** The menu of the account pages. It never leaves the page, so the others are always one click away. */
export function AccountNav() {
  const pathname = usePathname();
  const waiting = useWaitingCount();
  const hasWaiting = waiting > 0;
  const current = currentLink(pathname);
  const nav = useRef<HTMLElement>(null);

  // On phones the row can be wider than the screen, so bring the current page into view.
  // The count comes a moment later and makes the row wider.
  useEffect(() => {
    const row = nav.current;
    const link = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && link) row.scrollLeft = link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2;
  }, [pathname, hasWaiting]);

  return (
    <nav
      ref={nav}
      aria-label="Your account"
      className="relative -mx-5 mb-6 overflow-x-auto px-5 pb-2.5 [scrollbar-width:none] md:-mx-8 md:px-8 xl:m-0 xl:overflow-visible xl:p-0"
    >
      <ul className="flex w-max gap-6 xl:w-auto xl:flex-col xl:gap-0.5">
        {ACCOUNT_LINKS.map((link) => {
          const isCurrent = link === current;
          const Icon = link.icon;
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                aria-current={isCurrent ? (pathname === link.href ? "page" : true) : undefined}
                className={cn(
                  "relative flex h-11 items-center gap-2 whitespace-nowrap rounded-sm text-[15px] text-body transition-colors hover:text-ink focus-visible:-outline-offset-2 xl:gap-3 xl:px-3.5",
                  isCurrent &&
                    "font-semibold text-ink max-xl:glow-mark xl:glow-mark-side xl:bg-quiet",
                )}
              >
                <Icon className="hidden size-[18px] shrink-0 text-muted xl:block" aria-hidden />
                <span>
                  {link.prefix ? <span className="max-lg:hidden">{link.prefix} </span> : null}
                  {link.short ?? link.label}
                </span>
                {link.href === "/my-listings/requests" && hasWaiting ? (
                  <span className="font-semibold tabular-nums text-ink xl:ml-auto">
                    {waiting}
                    <span className="sr-only"> waiting</span>
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
        <li className="mt-3.5 hidden xl:block">
          <Link
            href="/add-studio"
            className="flex h-11 items-center gap-3 rounded-sm border border-field px-3.5 text-[15px] text-body transition-colors hover:border-ink hover:text-ink"
          >
            <Plus className="size-[18px] shrink-0 text-muted" aria-hidden />
            Add New Studio
          </Link>
        </li>
      </ul>
    </nav>
  );
}

/** A studio's own bookings count as My Studio Listings, and the longest match wins. */
function currentLink(pathname: string): AccountLink | undefined {
  return ACCOUNT_LINKS.filter(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  ).sort((a, b) => b.href.length - a.href.length)[0];
}
