"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { api, ApiError, errorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth/session";
import { GoogleButton } from "@/components/forms/google-button";
import { Button } from "@/components/ui/button";
import { Field, Input, Label } from "@/components/ui/input";

/** Google sends people back here with one of these when something went wrong. */
function googleProblem(code: string | null) {
  if (!code) return null;
  if (code === "account_not_linked")
    return "This email already has a StudioSpace account. Log in with your password instead.";
  if (code === "access_denied") return "Google login was cancelled.";
  return "Google login didn't work. Try again, or use your email.";
}

export function LoginForm({
  id = "login",
  submitLabel = "Log In",
  busyLabel = "Logging in...",
  next,
  onLoggedIn,
}: {
  /** Names the fields. Next.js keeps pages in memory, so two forms can't share names. */
  id?: string;
  submitLabel?: string;
  busyLabel?: string;
  /** Where Google brings people back to. Taken from the address when left out. */
  next?: string;
  /** Runs once the person is logged in, in place of moving on to another page. */
  onLoggedIn?: () => Promise<void>;
}) {
  const { refresh } = useSession();
  const googleError = googleProblem(useSearchParams().get("error"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(googleError);
  const [busy, setBusy] = useState(false);
  const [showResetNote, setShowResetNote] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!email.trim() || !password) {
      setFormError("Enter your email and password to log in.");
      return;
    }
    setBusy(true);
    try {
      await api("/auth/sign-in/email", {
        method: "POST",
        body: { email: email.trim(), password },
      });
      if (onLoggedIn) {
        await onLoggedIn();
      } else {
        // GuestOnly moves on to the right page as soon as the session arrives.
        await refresh();
        toast.success("Welcome back.");
      }
      setPassword("");
    } catch (error) {
      const isWrong = error instanceof ApiError && [400, 401].includes(error.status);
      setFormError(
        isWrong
          ? "That email and password don't match. Try again, or create an account."
          : errorMessage(error),
      );
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
      {formError ? (
        <p className="rounded-sm bg-error-soft px-4 py-3 text-[15px] text-error" role="alert">
          {formError}
        </p>
      ) : null}

      <Field label="Email address" htmlFor={`${id}-email`} required>
        <Input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@studio.space"
        />
      </Field>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <Label htmlFor={`${id}-password`} required>
            Password
          </Label>
          <button
            type="button"
            onClick={() => setShowResetNote(true)}
            aria-expanded={showResetNote}
            className="-my-2 py-2 text-[15px] text-body underline underline-offset-4 hover:text-ink"
          >
            Forgot password?
          </button>
        </div>
        <Input
          id={`${id}-password`}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
        />
        {showResetNote ? (
          <p
            role="status"
            className="rounded-sm bg-info-soft px-4 py-3 text-[15px] leading-relaxed text-info"
          >
            Password reset isn&rsquo;t available yet. If you can&rsquo;t remember your password,
            create a new account with another email.
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={busy}>
        {busy ? busyLabel : submitLabel}
      </Button>

      <OrDivider />
      <GoogleButton next={next} />
    </form>
  );
}

export function OrDivider() {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px flex-1 bg-line" aria-hidden />
      <span className="text-sm text-muted">or</span>
      <span className="h-px flex-1 bg-line" aria-hidden />
    </div>
  );
}
