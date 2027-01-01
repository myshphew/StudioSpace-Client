"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import type { StudioSummary } from "@/lib/types";
import { useRequests } from "@/lib/bookings";
import { formatMoney } from "@/lib/format";
import { ListSkeleton } from "@/components/account/bookings-content";
import { RequestList } from "@/components/host/request-list";
import { LoadError } from "@/components/load-error";
import { ListingStatusBadge } from "@/components/status";
import { Button } from "@/components/ui/button";

export function StudioBookingsContent() {
  const { id } = useParams<{ id: string }>();
  const mine = useSWR<{ studios: StudioSummary[] }>("/studios/mine");
  const requests = useRequests();

  if (!mine.data || !requests.data) {
    const broken = [mine, requests].find((answer) => answer.error && !answer.data);
    if (broken) return <LoadError error={broken.error} onRetry={() => broken.mutate()} />;
    return <ListSkeleton />;
  }

  const studio = mine.data.studios.find((s) => s.id === id);
  if (!studio) return <NoPermission />;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-neutral-200 bg-neutral-50 px-5 py-4">
        <div className="flex min-w-0 flex-wrap items-center gap-4">
          <p className="min-w-0 break-words font-display text-lg font-bold tracking-[-0.025em] text-neutral-950">
            {studio.name}
          </p>
          <ListingStatusBadge status={studio.status} />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm text-neutral-600">{formatMoney(studio.hourlyRate)} / hr</span>
          <Button asChild variant="ghost" size="sm">
            <Link href={`/studios/edit/${studio.id}`}>Update Studio</Link>
          </Button>
        </div>
      </div>

      <RequestList
        bookings={requests.data.bookings.filter((b) => b.studioId === id)}
        showStudio={false}
        emptyAction={
          <Button asChild variant="secondary">
            <Link href={`/studios/${studio.id}`}>View Studio Page</Link>
          </Button>
        }
      />
    </div>
  );
}

function NoPermission() {
  return (
    <div className="flex flex-col items-start gap-5 rounded-md border border-dashed border-neutral-300 bg-neutral-100/60 px-8 py-14">
      <div>
        <p className="font-display text-2xl font-bold tracking-[-0.03em] text-neutral-950">
          You can&rsquo;t see this studio&rsquo;s bookings.
        </p>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-600">
          Only its host can, and only while the studio exists. If it&rsquo;s yours, log in
          with the account that added it.
        </p>
      </div>
      <Button asChild variant="secondary">
        <Link href="/my-listings">Back to My Studio Listings</Link>
      </Button>
    </div>
  );
}
