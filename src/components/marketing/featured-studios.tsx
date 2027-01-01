"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import useSWR from "swr";
import type { StudioList } from "@/lib/types";
import { LoadError } from "@/components/load-error";
import { StudioGrid } from "@/components/studio/studio-grid";
import { Eyebrow } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

/** The 6 best rated studios. */
export function FeaturedStudios() {
  const { data, error, mutate } = useSWR<StudioList>("/studios?sort=rating&limit=6");

  return (
    <section aria-labelledby="featured-heading" className="container-page">
      <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          <Eyebrow>Top rated</Eyebrow>
          <h2
            id="featured-heading"
            className="max-w-xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-neutral-950 sm:text-5xl"
          >
            Spaces worth discovering.
          </h2>
          <p className="max-w-md text-base text-neutral-700">
            A few inspiring places to get your next project moving.
          </p>
        </div>
        <Button asChild variant="secondary" className="self-start sm:self-auto">
          <Link href="/studios">
            Explore All Studios
            <ArrowRight className="size-4" aria-hidden />
          </Link>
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
