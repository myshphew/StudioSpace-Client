"use client";

import Link from "next/link";
import useSWR from "swr";
import { useSession } from "@/lib/auth/session";
import { useDemoData } from "@/lib/hooks";
import { pluralize } from "@/lib/format";
import type { StudioList } from "@/lib/types";
import { EmptyState } from "@/components/empty-state";
import { LoadError } from "@/components/load-error";
import { StudioGrid } from "@/components/studio/studio-grid";
import { Button } from "@/components/ui/button";

export function FavoritesGrid() {
  const { user } = useSession();
  const saved = useDemoData().favorites[user?.id ?? ""] ?? [];
  const { data, error, mutate } = useSWR<StudioList>("/studios?limit=48");
  const favorites = data?.studios.filter((studio) => saved.includes(studio.id));

  if (error && !data) return <LoadError error={error} onRetry={() => mutate()} />;

  if (saved.length === 0 || favorites?.length === 0) {
    return (
      <EmptyState
        title="Nothing saved yet."
        description="Tap the heart on any studio and it lands here — handy when you're weighing three options at midnight."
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
