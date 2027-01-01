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

/** The same link for while the address is still unknown. */
export function AuthLinkLook({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold text-neutral-950 underline underline-offset-4 hover:text-brand-orange"
    >
      {children}
    </Link>
  );
}
