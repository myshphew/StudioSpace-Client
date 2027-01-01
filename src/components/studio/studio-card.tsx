import Link from "next/link";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Availability, StudioSummary } from "@/lib/types";
import { useLists } from "@/lib/lists";
import { formatMoney } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/status";
import { FavoriteButton } from "@/components/studio/favorite-button";
import { StudioImage } from "@/components/studio/studio-image";

const AVAILABILITY: Record<Availability, { label: string; className: string }> = {
  available: { label: "Available", className: "text-success" },
  limited: { label: "Limited availability", className: "text-warning" },
  full: { label: "Full this week", className: "text-muted" },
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
  const label = useLists().labelOf(studio.category);
  const availability = studio.availability && AVAILABILITY[studio.availability];

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface transition-shadow duration-300 hover:shadow-card",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-quiet">
        <StudioImage
          src={studio.image}
          alt={`${studio.name}: ${label.toLowerCase() || "studio"} in ${studio.area}, ${studio.city}`}
          priority={priority}
          className="object-cover transition-transform duration-500 ease-[var(--ease-standard)] group-hover:scale-[1.03]"
        />
        {label ? (
          <span className="absolute left-3 top-3 rounded-xs bg-surface/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-body backdrop-blur">
            {label}
          </span>
        ) : null}
      </div>
      {/* Above the link that covers the card, so it can be pressed. */}
      <FavoriteButton
        studioId={studio.id}
        studioName={studio.name}
        size="sm"
        className="absolute right-3 top-3 z-10"
      />

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 break-words font-display text-lg font-bold leading-snug tracking-[-0.025em] text-ink">
            <Link
              href={`/studios/${studio.id}`}
              className="rounded-xs outline-offset-4 before:absolute before:inset-0 focus-visible:outline-2"
            >
              {studio.name}
            </Link>
          </h3>
          {studio.rating > 0 ? (
            <StarRating rating={studio.rating} showCount={false} className="mt-0.5 shrink-0" />
          ) : (
            <span className="mt-1 shrink-0 text-xs font-semibold text-muted">New</span>
          )}
        </div>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-3.5 shrink-0" aria-hidden />
          {studio.area}, {studio.city}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <p className="text-sm text-ink">
            <span className="font-display text-base font-bold">
              {formatMoney(studio.hourlyRate)}
            </span>
            <span className="text-muted"> / hr</span>
          </p>
          {availability ? (
            <p className={cn("text-right text-xs font-semibold", availability.className)}>
              {availability.label}
            </p>
          ) : null}
        </div>
        <Button asChild variant="secondary" size="sm" className="relative z-10 mt-2 w-full">
          <Link href={`/studios/${studio.id}`} aria-label={`View Details: ${studio.name}`}>
            View Details
          </Link>
        </Button>
      </div>
    </article>
  );
}
