import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Availability, StudioSummary } from "@/lib/types";
import { useLists } from "@/lib/lists";
import { formatMoney } from "@/lib/format";
import { Lamp } from "@/components/lamp";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/status";
import { FavoriteButton } from "@/components/studio/favorite-button";
import { StudioImage } from "@/components/studio/studio-image";

const AVAILABILITY: Record<Availability, { label: string; isLit: boolean }> = {
  available: { label: "Available", isLit: true },
  limited: { label: "Limited availability", isLit: true },
  full: { label: "Full this week", isLit: false },
};

export function StudioCard({
  studio,
  priority = false,
  className,
}: {
  studio: StudioSummary;
  priority?: boolean;
  className?: string;
}) {
  const category = useLists().labelOf(studio.category);
  const availability = studio.availability && AVAILABILITY[studio.availability];

  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-quiet">
        <StudioImage
          src={studio.image}
          alt={`${studio.name}: ${category.toLowerCase() || "studio"} in ${studio.area}, ${studio.city}`}
          priority={priority}
          className="object-cover transition-transform duration-500 ease-[var(--ease-standard)] group-hover:scale-[1.03]"
        />
      </div>
      {/* Above the link that covers the card, so it can be pressed. */}
      <FavoriteButton
        studioId={studio.id}
        studioName={studio.name}
        className="absolute right-3 top-3 z-10"
      />

      <div className="flex flex-1 flex-col gap-1 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="type-card min-w-0 break-words text-ink">
            <Link
              href={`/studios/${studio.id}`}
              className="rounded-xs underline-offset-4 outline-offset-4 before:absolute before:inset-0 focus-visible:outline-2 group-hover:underline"
            >
              {studio.name}
            </Link>
          </h3>
          {studio.rating > 0 ? (
            <StarRating rating={studio.rating} showCount={false} className="shrink-0" />
          ) : (
            <span className="shrink-0 text-sm font-semibold text-muted">New</span>
          )}
        </div>
        <p className="text-[15px] text-muted">
          {category ? `${category} in ` : ""}
          {studio.area}, {studio.city}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <p className="text-[15px] text-muted">
            <span className="type-card text-ink">{formatMoney(studio.hourlyRate)}</span> / hr
          </p>
          {availability ? (
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Lamp lit={availability.isLit} className="w-5" />
              {availability.label}
            </p>
          ) : null}
        </div>
      </div>
      <Button asChild variant="secondary" className="relative z-10 mt-4 w-full">
        <Link href={`/studios/${studio.id}`} aria-label={`View Details: ${studio.name}`}>
          View Details
        </Link>
      </Button>
    </article>
  );
}
