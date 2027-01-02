"use client";

import Link from "next/link";
import useSWR from "swr";
import { ApiError } from "@/lib/api";
import type { StudioPage } from "@/lib/types";
import { LoadError } from "@/components/load-error";
import { DarkRoom } from "@/components/dark-room";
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
    <DarkRoom
      title="We can't find this studio."
      action={
        <>
          <Button asChild>
            <Link href="/studios">Explore Studios</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/">Return to Home</Link>
          </Button>
        </>
      }
    >
      The host may have taken it down, or the link may be wrong. If it&rsquo;s your own draft, log
      in to see it.
    </DarkRoom>
  );
}

export function StudioDetailsSkeleton() {
  return (
    <div className="container-page pb-24 pt-6" aria-busy="true">
      <div className="skeleton h-5 w-64 max-w-full rounded-xs" />
      <div className="skeleton mt-6 h-14 w-full max-w-2xl rounded-sm" />
      <div className="skeleton mt-5 h-5 w-72 max-w-full rounded-xs" />
      <div className="mt-9 grid gap-3 lg:h-[clamp(400px,38vw,560px)] lg:grid-cols-[2fr_1fr]">
        <div className="skeleton aspect-[4/3] rounded-md sm:aspect-[16/10] lg:aspect-auto" />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <div className="skeleton aspect-[4/3] rounded-md lg:aspect-auto" />
          <div className="skeleton aspect-[4/3] rounded-md lg:aspect-auto" />
        </div>
      </div>
      <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-x-20">
        <div className="flex flex-col gap-8">
          <div className="skeleton h-16 w-full max-w-2xl rounded-sm" />
          <div className="skeleton h-28 w-full rounded-sm" />
          <div className="skeleton h-40 w-full max-w-2xl rounded-sm" />
        </div>
        <div className="skeleton hidden h-[560px] w-full rounded-lg lg:block" />
      </div>
    </div>
  );
}
