import { Reveal } from "@/components/reveal";
import { StudioCard } from "@/components/studio/studio-card";
import type { StudioSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Studio cards in equal columns, or grey shapes of the same size while they load. */
export function StudioGrid({
  studios,
  placeholders = 3,
  priority = 0,
  className,
}: {
  studios: StudioSummary[] | undefined;
  placeholders?: number;
  /** How many of the first photos to load early. */
  priority?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3", className)}
      aria-busy={!studios}
    >
      {studios
        ? studios.map((studio, i) => (
            <Reveal key={studio.id} delay={(i % 3) * 60}>
              <StudioCard studio={studio} priority={i < priority} />
            </Reveal>
          ))
        : Array.from({ length: placeholders }, (_, i) => <StudioCardSkeleton key={i} />)}
    </div>
  );
}

function StudioCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
      <div className="skeleton aspect-[4/5] w-full rounded-none" />
      <div className="flex flex-col gap-3 p-5">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton mt-2 h-4 w-1/3" />
        <div className="skeleton mt-1 h-10 w-full" />
      </div>
    </div>
  );
}
