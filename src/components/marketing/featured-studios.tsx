"use client";

import Link from "next/link";
import useSWR from "swr";
import type { StudioList } from "@/lib/types";
import { LoadError } from "@/components/load-error";
import { StudioGrid } from "@/components/studio/studio-grid";
import { SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

/** The 6 best rated studios. */
export function FeaturedStudios() {
  const { data, error, mutate } = useSWR<StudioList>("/studios?sort=rating&limit=6");

  return (
    <section aria-labelledby="featured-heading" className="container-page">
      <Reveal className="mb-10 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="featured-heading"
          title="Spaces worth discovering."
          description="Six of the best rated places to get your next project moving."
        />
        <Button asChild variant="secondary">
          <Link href="/studios">Explore All Studios</Link>
        </Button>
      </Reveal>

      {error && !data ? (
        <LoadError error={error} onRetry={() => mutate()} />
      ) : (
        <StudioGrid studios={data?.studios} placeholders={6} />
      )}
    </section>
  );
}
