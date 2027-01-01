"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import useSWR from "swr";
import type { Studio, StudioList } from "@/lib/types";
import { StudioGrid } from "@/components/studio/studio-grid";
import { Reveal } from "@/components/reveal";

/** Three other studios, from the same category when there are enough. */
export function SimilarStudios({ studio }: { studio: Studio }) {
  const same = useSWR<StudioList>(`/studios?category=${studio.category}&limit=4`);
  const inCategory = same.data?.studios.filter((s) => s.id !== studio.id);
  const needsMore = inCategory !== undefined && inCategory.length < 3;
  const any = useSWR<StudioList>(needsMore ? "/studios?limit=7" : null);

  const others = any.data?.studios.filter(
    (s) => s.id !== studio.id && s.category !== studio.category,
  );
  const ready = inCategory && (!needsMore || others);
  const similar = ready ? [...inCategory, ...(others ?? [])].slice(0, 3) : undefined;

  // An extra, so it simply stays away when there is nothing to show.
  if (same.error || any.error || similar?.length === 0) return null;

  return (
    <section aria-labelledby="similar-heading" className="container-page">
      <Reveal className="mb-8 flex flex-col gap-3">
        <h2
          id="similar-heading"
          className="font-display text-3xl font-bold leading-tight tracking-[-0.04em] text-neutral-950 sm:text-4xl"
        >
          A few more spaces to explore.
        </h2>
        <p className="max-w-md text-neutral-700">
          If this space caught your eye, these might too.
        </p>
      </Reveal>
      <StudioGrid studios={similar} />
      <div className="mt-8 flex justify-center">
        <Link
          href="/studios"
          className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 hover:underline"
        >
          Explore More Studios
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
