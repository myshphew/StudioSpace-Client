"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { safeNext, withNext } from "@/lib/safe-next";

/** Moves between Login and Register without forgetting the page the person wanted. */
export function AuthLink({
  page,
  children,
}: {
  page: "/login" | "/register";
  children: React.ReactNode;
}) {
  const next = useSearchParams().get("next");
  return (
    <AuthLinkLook href={next ? withNext(page, safeNext(next)) : page}>{children}</AuthLinkLook>
  );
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
