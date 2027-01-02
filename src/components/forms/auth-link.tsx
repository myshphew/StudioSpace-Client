"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { withNext } from "@/lib/safe-next";

/** Moves between Login and Register without forgetting the page the person wanted. */
export function AuthLink({
  page,
  children,
}: {
  page: "/login" | "/register";
  children: React.ReactNode;
}) {
  // Passed on as it is. GuestOnly checks it when it's time to open the page.
  const next = useSearchParams().get("next");
  return <AuthLinkLook href={withNext(page, next)}>{children}</AuthLinkLook>;
}

/** The same link to an address that is already known, or not known yet. */
export function AuthLinkLook({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="font-semibold text-ink underline underline-offset-4 hover:text-body"
    >
      {children}
    </Link>
  );
}
