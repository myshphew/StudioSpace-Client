"use client";

import { useState } from "react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { looksLikeEmail } from "@/lib/messages";
import { Button } from "@/components/ui/button";

/** The one-line newsletter box in the footer, which is always dark. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!looksLikeEmail(email)) {
      setProblem("Enter a valid email address.");
      return;
    }
    setBusy(true);
    setProblem("");
    try {
      await api("/newsletter", { method: "POST", body: { email } });
      toast.success("You're on the list.", { description: "We'll write when there's news." });
      setEmail("");
    } catch (error) {
      setProblem(errorMessage(error));
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} noValidate className="flex w-full max-w-md flex-col gap-2">
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-brand-canvas">
        New studios and ideas, by email
      </label>
      <div className="flex flex-col gap-2 min-[400px]:flex-row">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setProblem("");
          }}
          placeholder="you@example.com"
          aria-invalid={Boolean(problem)}
          aria-describedby={problem ? "newsletter-problem" : undefined}
          className="h-12 min-w-0 shrink-0 rounded-sm border border-neutral-600 bg-transparent px-4 text-base text-brand-canvas outline-none transition-colors placeholder:text-neutral-400 focus:border-brand-canvas aria-[invalid=true]:border-brand-orange min-[400px]:flex-1 min-[400px]:shrink sm:text-sm"
        />
        <Button type="submit" disabled={busy}>
          {busy ? "Saving..." : "Subscribe"}
        </Button>
      </div>
      {problem ? (
        <p id="newsletter-problem" role="alert" className="text-sm text-brand-orange">
          {problem}
        </p>
      ) : null}
    </form>
  );
}
