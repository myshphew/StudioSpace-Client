"use client";

import Link from "next/link";
import useSWR from "swr";
import { ApiError } from "@/lib/api";
import type { StudioPage } from "@/lib/types";
import { LoadError } from "@/components/load-error";
import { Logo } from "@/components/logo";
import { StudioDetailContent } from "@/components/studio/studio-detail-content";
import { Button } from "@/components/ui/button";

/**
 * A studio's page. `first` is what the website's server could already load.
 * The browser asks again with the person's cookies, so owners also see their
 * own drafts. The server decides who may see what.
 */
export function StudioDetails({ id, first }: { id: string; first: StudioPage | null }) {
  const { data, error, mutate } = useSWR<StudioPage>(`/studios/${encodeURIComponent(id)}`, {
    fallbackData: first ?? undefined,
  });

  if (error instanceof ApiError && error.status === 404) return <StudioNotFound />;
  // Keyed by id, so one studio's chosen date never carries over to another.
  if (data) return <StudioDetailContent key={data.studio.id} {...data} />;
  if (error) {
    return (
      <div className="container-page py-24">
        <LoadError error={error} onRetry={() => mutate()} />
      </div>
    );
  }
  return <StudioDetailsSkeleton />;
}

function StudioNotFound() {
  return (
    <div className="container-page flex flex-col items-center pb-32 pt-24 text-center">
      <Logo className="text-4xl sm:text-5xl" />
      <p className="eyebrow mt-10">Lost your way?</p>
      <h1 className="mt-4 max-w-xl font-display text-5xl font-bold leading-[1.02] tracking-[-0.05em] text-neutral-950 sm:text-6xl">
        We can&rsquo;t find this studio.
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-neutral-700">
        The host may have taken it down, or the link may be wrong. If it&rsquo;s your own draft,
        log in to see it.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/studios">Explore Studios</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  );
}

export function StudioDetailsSkeleton() {
  return (
    <div className="container-page pb-24 pt-6" aria-busy="true">
      <div className="skeleton h-4 w-64 max-w-full" />
      <div className="mt-8 flex flex-col gap-4">
        <div className="skeleton h-12 w-full max-w-2xl" />
        <div className="skeleton h-4 w-56" />
      </div>
      <div className="mt-10 grid gap-3 lg:grid-cols-[5fr_4fr]">
        <div className="skeleton aspect-[16/10]" />
        <div className="grid grid-cols-2 gap-3">
          <div className="skeleton aspect-[4/3] lg:aspect-auto" />
          <div className="skeleton aspect-[4/3] lg:aspect-auto" />
          <div className="skeleton aspect-[4/3] lg:aspect-auto" />
          <div className="skeleton aspect-[4/3] lg:aspect-auto" />
        </div>
      </div>
      <div className="mt-16 grid gap-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <div className="flex flex-col gap-8">
          <div className="skeleton h-8 w-72 max-w-full" />
          <div className="skeleton h-24 w-full max-w-2xl" />
          <div className="skeleton h-40 w-full max-w-2xl" />
        </div>
        <div className="skeleton h-[480px] w-full rounded-md" />
      </div>
    </div>
  );
}
