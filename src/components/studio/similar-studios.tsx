"use client";

import Link from "next/link";
import useSWR from "swr";
import type { Studio, StudioList } from "@/lib/types";
import { StudioGrid } from "@/components/studio/studio-grid";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";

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
      <Reveal className="mb-10 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="similar-heading"
          title="A few more spaces to explore."
          description="If this space caught your eye, these might too."
        />
        <Button asChild variant="secondary">
          <Link href="/studios">Explore More Studios</Link>
        </Button>
      </Reveal>
      <StudioGrid studios={similar} />
    </section>
  );
}
