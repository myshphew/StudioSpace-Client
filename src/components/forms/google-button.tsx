"use client";

import { useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";
import { api, errorMessage } from "@/lib/api";
import { safeNext, withNext } from "@/lib/safe-next";
import { Button } from "@/components/ui/button";

/** Google login. It switches on by itself once the server has its Google keys. */
export function GoogleButton() {
  const { data: settings } = useSWR<{ googleLogin: boolean }>("/settings");
  const [busy, setBusy] = useState(false);
  const isOff = settings?.googleLogin === false;

  const start = async () => {
    setBusy(true);
    const next = safeNext(new URLSearchParams(window.location.search).get("next"));
    try {
      const { url } = await api<{ url: string }>("/auth/sign-in/social", {
        method: "POST",
        body: {
          provider: "google",
          callbackURL: next,
          errorCallbackURL: withNext("/login", next),
        },
      });
      window.location.assign(url);
    } catch (error) {
      setBusy(false);
      toast.error(errorMessage(error));
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="secondary"
        size="lg"
        onClick={start}
        disabled={busy || !settings?.googleLogin}
        aria-describedby={isOff ? "google-off" : undefined}
      >
        <GoogleGlyph />
        {busy ? "Opening Google..." : "Continue with Google"}
      </Button>
      {isOff ? (
        <p id="google-off" className="text-center text-[13px] text-neutral-600">
          Google login isn&rsquo;t set up on this site yet. Use your email instead.
        </p>
      ) : null}
    </div>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <path
        fill="currentColor"
        d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81"
      />
    </svg>
  );
}
