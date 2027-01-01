import { Suspense } from "react";
import { LoginForm } from "@/components/forms/login-form";
import { AuthLink, AuthLinkLook } from "@/components/forms/auth-link";
import { GuestOnly } from "@/components/gates";

export const metadata = {
  title: "Log in",
  description: "Log in to book creative spaces, manage your listings and reply to requests.",
};

export default function LoginPage() {
  return (
    <GuestOnly>
      <h1 className="type-section text-ink">Log in.</h1>
      <p className="mt-2 text-pretty leading-relaxed text-body">
        Your next session, your listings and your requests are waiting.
      </p>
      <div className="mt-6">
        <Suspense fallback={<FormSkeleton />}>
          <LoginForm />
        </Suspense>
      </div>
      <p className="mt-5 text-center text-body">
        New here?{" "}
        <Suspense fallback={<AuthLinkLook href="/register">Create an account</AuthLinkLook>}>
          <AuthLink page="/register">Create an account</AuthLink>
        </Suspense>
      </p>
    </GuestOnly>
  );
}

function FormSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="skeleton h-12 w-full" />
      <div className="skeleton h-12 w-full" />
      <div className="skeleton h-12 w-full" />
    </div>
  );
}
