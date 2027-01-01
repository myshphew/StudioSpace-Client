import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { BOOKING_STATUS_META, LISTING_STATUS_META, type StatusMeta } from "@/lib/constants";
import type { BookingStatus, ListingStatus } from "@/lib/types";
import { Lamp } from "@/components/lamp";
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

/** Always says the status in words. The lamp only repeats it: lit is yes, unlit is not now. */
export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return <StatusBadge {...BOOKING_STATUS_META[status]} />;
}

export function ListingStatusBadge({ status }: { status: ListingStatus }) {
  return <StatusBadge {...LISTING_STATUS_META[status]} />;
}

function StatusBadge({ label, description, lamp, isProblem }: StatusMeta) {
  return (
    <Badge tone={isProblem ? "error" : lamp ? "lamp" : "neutral"} title={description}>
      {lamp ? <Lamp lit={lamp === "lit"} className="-my-0.5 w-3.5" /> : null}
      {label}
    </Badge>
  );
}
