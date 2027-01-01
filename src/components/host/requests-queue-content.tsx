"use client";

import Link from "next/link";
import { useRequests } from "@/lib/bookings";
import { ListSkeleton } from "@/components/account/bookings-content";
import { RequestList } from "@/components/host/request-list";
import { LoadError } from "@/components/load-error";
import { Button } from "@/components/ui/button";

export function RequestsQueueContent() {
  const { data, error, mutate } = useRequests();

  if (!data) {
    if (error) return <LoadError error={error} onRetry={() => mutate()} />;
    return <ListSkeleton />;
  }
  return (
    <RequestList
      bookings={data.bookings}
      showStudio
      emptyAction={
        <Button asChild variant="secondary">
          <Link href="/my-listings">My Studio Listings</Link>
        </Button>
      }
    />
  );
}
