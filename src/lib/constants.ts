import type { BookingStatus, ListingStatus } from "@/lib/types";

export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

export const LISTING_STATUS_META: Record<
  ListingStatus,
  { label: string; description: string; tone: "success" | "warning" | "muted" | "error" }
> = {
  draft: {
    label: "Draft",
    description: "Your listing isn't published yet.",
    tone: "muted",
  },
  active: {
    label: "Active",
    description: "Your listing is visible to creators.",
    tone: "success",
  },
  paused: {
    label: "Paused",
    description: "Your listing is temporarily unavailable for new bookings.",
    tone: "warning",
  },
  archived: {
    label: "Archived",
    description: "Your listing is no longer active.",
    tone: "error",
  },
};

export const BOOKING_STATUS_META: Record<
  BookingStatus,
  { label: string; description: string; tone: "success" | "warning" | "muted" | "error" | "info" }
> = {
  pending: {
    label: "Pending",
    description: "Waiting for the host's answer.",
    tone: "warning",
  },
  confirmed: {
    label: "Confirmed",
    description: "The host confirmed this booking.",
    tone: "success",
  },
  completed: {
    label: "Completed",
    description: "The booked time is over.",
    tone: "muted",
  },
  cancelled: {
    label: "Cancelled",
    description: "This booking has been cancelled.",
    tone: "muted",
  },
  declined: {
    label: "Declined",
    description: "The host couldn't accommodate this request.",
    tone: "error",
  },
  expired: {
    label: "Expired",
    description: "The start time passed before the host answered.",
    tone: "muted",
  },
};

export const CANCELLATION_POLICY_LABEL: Record<string, string> = {
  flexible: "Flexible — free cancellation up to 24 hours before the booking.",
  moderate: "Moderate — free cancellation up to 3 days before the booking.",
  strict: "Strict — cancellation requests are reviewed by the host.",
};

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];
