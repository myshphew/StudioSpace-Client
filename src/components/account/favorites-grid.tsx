"use client";

import Link from "next/link";
import { useFavorites } from "@/lib/favorites";
import { pluralize } from "@/lib/format";
import { EmptyState } from "@/components/empty-state";
import { LoadError } from "@/components/load-error";
import { StudioGrid } from "@/components/studio/studio-grid";
import { Button } from "@/components/ui/button";

export function FavoritesGrid() {
  const { data, error, mutate } = useFavorites();
  const favorites = data?.studios;

  if (error && !data) return <LoadError error={error} onRetry={() => mutate()} />;

  if (favorites?.length === 0) {
    return (
      <EmptyState
        title="Nothing saved yet."
        description="Tap the heart on any studio and it lands here, ready to compare."
        action={
          <Button asChild>
            <Link href="/studios">Explore Studios</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-neutral-600" aria-live="polite">
        {favorites ? `${pluralize(favorites.length, "space")} saved` : " "}
      </p>
      <StudioGrid studios={favorites} priority={3} />
    </div>
  );
}
