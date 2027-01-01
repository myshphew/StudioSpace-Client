"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { api, ApiError, errorMessage } from "@/lib/api";
import { useSettings } from "@/lib/hooks";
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

export function LoginForm() {
  const { refresh } = useSession();
  const settings = useSettings();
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
      // GuestOnly moves on to the right page as soon as the session arrives.
      await refresh();
      toast.success("Welcome back.");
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

  const logInToTestAccount = async () => {
    setFormError(null);
    setBusy(true);
    try {
      await api("/test-login", { method: "POST" });
      await refresh();
      toast.success("You're using the test account.");
    } catch (error) {
      setFormError(errorMessage(error));
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6" noValidate>
      {formError ? (
        <p className="rounded-sm bg-error-soft px-4 py-3 text-sm text-error" role="alert">
          {formError}
        </p>
      ) : null}

      <Field label="Email address" htmlFor="login-email" required>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@studio.space"
        />
      </Field>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <Label htmlFor="login-password" required>
            Password
          </Label>
          <button
            type="button"
            onClick={() => setShowResetNote(true)}
            aria-expanded={showResetNote}
            className="-my-2 py-2 text-[13px] font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
          >
            Forgot password?
          </button>
        </div>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
        />
        {showResetNote ? (
          <p
            role="status"
            className="rounded-sm bg-info-soft px-4 py-3 text-[13px] leading-relaxed text-info"
          >
            Password reset isn&rsquo;t available yet. If you can&rsquo;t remember your password,
            create a new account with another email.
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={busy}>
        {busy ? "Logging in..." : "Log In"}
      </Button>

      <OrDivider />
      <GoogleButton />
      {settings?.testLogin ? (
        <p className="text-center text-sm text-neutral-700">
          Just looking around?{" "}
          <button
            type="button"
            onClick={logInToTestAccount}
            disabled={busy}
            className="-my-2 py-2 font-semibold text-neutral-950 underline underline-offset-4 disabled:opacity-50"
          >
            Use the test account
          </button>
        </p>
      ) : null}
    </form>
  );
}

export function OrDivider() {
  return (
    <div className="flex items-center gap-4 py-1">
      <span className="h-px flex-1 bg-neutral-200" aria-hidden />
      <span className="text-xs text-neutral-600">or</span>
      <span className="h-px flex-1 bg-neutral-200" aria-hidden />
    </div>
  );
}
