import { Check, Clock, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { BOOKING_STATUS_META, LISTING_STATUS_META, type StatusMeta } from "@/lib/constants";
import type { BookingStatus, ListingStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function StarRating({
  rating,
  reviewCount,
  className,
  showCount = true,
}: {
  rating: number;
  reviewCount?: number;
  className?: string;
  showCount?: boolean;
}) {
  if (rating <= 0) return null;
  return (
    <p className={cn("flex items-center gap-1 text-[15px]", className)}>
      <Star className="size-4 fill-brand-sunshine text-brand-sunshine" aria-hidden />
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      {showCount && reviewCount !== undefined ? (
        <span className="text-muted">({reviewCount} reviews)</span>
      ) : null}
    </p>
  );
}

export function StarRow({ value, className }: { value: number; className?: string }) {
  return (
    <p className={cn("flex items-center gap-0.5", className)} role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "size-4",
            i <= value ? "fill-brand-sunshine text-brand-sunshine" : "text-edge",
          )}
          aria-hidden
        />
      ))}
    </p>
  );
}

/** Always says the status in words. The colour and the small icon only repeat it. */
export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return <StatusBadge {...BOOKING_STATUS_META[status]} />;
}

export function ListingStatusBadge({ status }: { status: ListingStatus }) {
  return <StatusBadge {...LISTING_STATUS_META[status]} />;
}

function StatusBadge({ label, description, tone }: StatusMeta) {
  return (
    <Badge tone={tone} title={description}>
      {tone === "success" ? <Check className="size-3.5" strokeWidth={2.5} aria-hidden /> : null}
      {tone === "waiting" ? <Clock className="size-3.5" aria-hidden /> : null}
      {label}
    </Badge>
  );
}
