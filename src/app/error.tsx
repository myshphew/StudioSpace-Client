"use client";

import { useEffect } from "react";
import Link from "next/link";
import { DarkRoom } from "@/components/dark-room";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="min-h-dvh">
      <DarkRoom
        title="Something went wrong."
        action={
          <>
            <Button onClick={reset}>Try again</Button>
            <Button asChild variant="secondary">
              <Link href="/">Return to Home</Link>
            </Button>
          </>
        }
      >
        An unexpected error interrupted the page. Trying again usually helps, and everything you
        saved is still there.
      </DarkRoom>
    </main>
  );
}
