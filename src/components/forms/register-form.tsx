"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Check, Circle } from "lucide-react";
import { api, errorMessage } from "@/lib/api";
import { IMAGE_HOST_HINT, isAllowedImage } from "@/lib/images";
import { safeNext, withNext } from "@/lib/safe-next";
import { GoogleButton } from "@/components/forms/google-button";
import { OrDivider } from "@/components/forms/login-form";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/** The server checks the same rules, and has the final say. */
const PASSWORD_RULES = [
  { label: "At least 6 characters", test: (p: string) => p.length >= 6 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One lowercase letter", test: (p: string) => /[a-z]/.test(p) },
];

const EMPTY_FORM = { name: "", email: "", image: "", password: "" };

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const patch = (p: Partial<typeof form>) => {
    setForm((f) => ({ ...f, ...p }));
    // A problem goes away as soon as its field is being corrected.
    setFieldErrors((old) =>
      Object.fromEntries(Object.entries(old).filter(([field]) => !(field in p))),
    );
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    const email = form.email.trim();
    const image = form.image.trim();
    if (form.name.trim().length < 2) errors.name = "Enter your name, at least 2 characters.";
    if (!email) errors.email = "We need an email to reach you.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "That email doesn't look right yet.";
    if (image && !isAllowedImage(image)) errors.image = IMAGE_HOST_HINT;
    const missed = PASSWORD_RULES.filter((rule) => !rule.test(form.password));
    if (!form.password) errors.password = "Choose a password.";
    else if (missed.length > 0)
      errors.password = `Your password still needs: ${missed
        .map((rule) => rule.label.toLowerCase())
        .join(", ")}.`;
    return errors;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setBusy(true);
    try {
      await api("/auth/sign-up/email", {
        method: "POST",
        body: {
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          ...(form.image.trim() ? { image: form.image.trim() } : {}),
        },
      });
      // The server gives the same answer for a used email, so that strangers
      // can't find out who has an account. The message has to fit both.
      toast.success("If this email is new, your account is ready.", {
        description: "Please log in to continue.",
      });
      const next = safeNext(new URLSearchParams(window.location.search).get("next"));
      router.replace(withNext("/login", next));
      // Next.js keeps this page in memory, so don't leave the answers in it.
      setForm(EMPTY_FORM);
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

      <Field label="Full name" htmlFor="register-name" required error={fieldErrors.name}>
        <Input
          id="register-name"
          autoComplete="name"
          maxLength={100}
          value={form.name}
          onChange={(e) => patch({ name: e.target.value })}
          placeholder="Amara Hossain"
          aria-invalid={Boolean(fieldErrors.name)}
        />
      </Field>

      <Field label="Email address" htmlFor="register-email" required error={fieldErrors.email}>
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => patch({ email: e.target.value })}
          placeholder="you@studio.space"
          aria-invalid={Boolean(fieldErrors.email)}
        />
      </Field>

      <Field
        label="Photo URL (optional)"
        htmlFor="register-image"
        error={fieldErrors.image}
        hint={IMAGE_HOST_HINT}
      >
        <Input
          id="register-image"
          type="url"
          inputMode="url"
          value={form.image}
          onChange={(e) => patch({ image: e.target.value })}
          placeholder="https://i.ibb.co/..."
          aria-invalid={Boolean(fieldErrors.image)}
        />
      </Field>

      <div className="flex flex-col gap-3">
        <Field
          label="Password"
          htmlFor="register-password"
          required
          error={fieldErrors.password}
        >
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            maxLength={128}
            value={form.password}
            onChange={(e) => patch({ password: e.target.value })}
            placeholder="Create a password"
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby="password-rules"
          />
        </Field>
        <ul id="password-rules" className="flex flex-col gap-1.5 text-[13px]">
          {PASSWORD_RULES.map((rule) => {
            const met = rule.test(form.password);
            const Icon = met ? Check : Circle;
            return (
              <li
                key={rule.label}
                className={cn("flex items-center gap-2", met ? "text-success" : "text-neutral-600")}
              >
                <Icon className="size-3.5 shrink-0" aria-hidden />
                {rule.label}
                <span className="sr-only">{met ? " (done)" : " (still needed)"}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <Button type="submit" size="lg" disabled={busy}>
        {busy ? "Creating account..." : "Create Account"}
      </Button>

      <OrDivider />
      <GoogleButton />

      <p className="text-xs leading-relaxed text-neutral-600">
        By creating an account you agree to our{" "}
        <a href="/terms" className="underline underline-offset-2 hover:text-neutral-950">
          Terms
        </a>{" "}
        and{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-neutral-950">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
