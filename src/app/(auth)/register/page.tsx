import { Suspense } from "react";
import { RegisterForm } from "@/components/forms/register-form";
import { AuthLink, AuthLinkLook } from "@/components/forms/auth-link";
import { GuestOnly } from "@/components/gates";

export const metadata = {
  title: "Create an account",
  description: "One account to book creative spaces and list your own — join StudioSpace.",
};

export default function RegisterPage() {
  return (
    <GuestOnly>
      <h1 className="type-section text-ink">Create your account.</h1>
      <p className="mt-2 text-pretty leading-relaxed text-body">
        One account does both: book spaces for your work and list your own.
      </p>
      <div className="mt-6">
        <RegisterForm />
      </div>
      <p className="mt-5 text-center text-body">
        Already with us?{" "}
        <Suspense fallback={<AuthLinkLook href="/login">Log in</AuthLinkLook>}>
          <AuthLink page="/login">Log in</AuthLink>
        </Suspense>
      </p>
    </GuestOnly>
  );
}
