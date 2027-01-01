"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LoadError } from "@/components/load-error";
import { useSession } from "@/lib/auth/session";
import { safeNext, withNext } from "@/lib/safe-next";

/**
 * Keeps private pages for signed-in people. This is only for convenience: the
 * server checks every private request itself.
 */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, ready, error, refresh } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  // Only go to Login when the server has said that nobody is signed in.
  const signedOut = ready && !user;

  useEffect(() => {
    if (signedOut) router.replace(withNext("/login", pathname + window.location.search));
  }, [signedOut, router, pathname]);

  if (user) return <>{children}</>;
  if (error) return <LoadError error={error} onRetry={refresh} />;
  return <AuthGateSkeleton />;
}

/**
 * For Login and Register. Anyone signed in goes on to the page they wanted, or
 * Home. Logging in ends up here too, so there is one redirect, not two.
 */
export function GuestOnly({ children }: { children: React.ReactNode }) {
  const { user } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace(safeNext(new URLSearchParams(window.location.search).get("next")));
  }, [user, router]);

  if (user) return <div className="skeleton h-96 w-full rounded-sm" aria-busy="true" />;
  return <>{children}</>;
}

function AuthGateSkeleton() {
  return (
    <div className="container-page" aria-busy="true">
      <div className="flex flex-col gap-6 py-20">
        <div className="skeleton h-6 w-40" />
        <div className="skeleton h-24 w-full max-w-xl" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="skeleton h-64" />
          <div className="skeleton h-64" />
          <div className="skeleton h-64" />
        </div>
      </div>
    </div>
  );
}
