/** What the server sends and accepts. Its own lists are in src/options.ts there. */

export type StudioCategory =
  | "photography"
  | "film"
  | "podcast"
  | "music"
  | "art";

export type ListingStatus = "draft" | "active" | "paused" | "archived";

export type BookingStatus = "pending" | "confirmed" | "declined" | "cancelled";

/** Booking status including derived states shown in the UI. */
export type BookingDisplayStatus = BookingStatus | "expired" | "completed";

export type CancellationPolicy = "flexible" | "moderate" | "strict";

/** How much free time the next 7 days have. */
export type Availability = "available" | "limited" | "full";

/** `"09:00"`–`"21:00"` or `null` for a closed day. */
export interface DailyHours {
  open: string;
  close: string;
}

/** Keyed by weekday, 0 = Sunday … 6 = Saturday. `null` means closed. */
export type WeeklyHours = Record<number, DailyHours | null>;

/** What a studio card shows. */
export interface StudioSummary {
  id: string;
  name: string;
  tagline: string;
  category: StudioCategory;
  city: string;
  area: string;
  capacity: number;
  hourlyRate: number;
  securityDeposit: number;
  rating: number;
  reviewCount: number;
  image: string | null;
  status: ListingStatus;
  /** Only in search results. */
  availability?: Availability;
}

/** One page of search results. */
export interface StudioList {
  studios: StudioSummary[];
  total: number;
  page: number;
  pages: number;
}

export interface Studio {
  id: string;
  ownerId: string;
  name: string;
  tagline: string;
  description: string;
  category: StudioCategory;
  city: string;
  area: string;
  /** Only sent to the owner. */
  address?: string;
  capacity: number;
  sizeSqft: number;
  hourlyRate: number;
  securityDeposit: number;
  minHours: number;
  maxHours: number;
  cancellationPolicy: CancellationPolicy;
  rating: number;
  reviewCount: number;
  images: string[];
  equipment: string[];
  amenities: string[];
  weeklyHours: WeeklyHours;
  unavailableDates: string[];
  advanceWindowDays: number;
  status: ListingStatus;
}

export interface Host {
  name: string;
  image: string | null;
  bio: string | null;
  memberSince: string;
}

export interface Review {
  id: string;
  author: string;
  context: string;
  rating: number;
  date: string;
  text: string;
}

/** Everything on a studio's page. */
export interface StudioPage {
  studio: Studio;
  host: Host;
  reviews: Review[];
}

/** The signed-in person, as the server sends them. */
export interface User {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  location?: string | null;
  bio?: string | null;
  createdAt: string;
}

export interface Booking {
  id: string;
  reference: string;
  studioId: string;
  /** Copied in, so a booking still makes sense when the studio changes. */
  studioName: string;
  studioImage: string | null;
  /** id of the user who made the booking (the creator). */
  creatorId: string;
  creatorName: string;
  creatorEmail: string;
  /** id of the user who owns the studio (the host). */
  hostId: string;
  message?: string;
  /** `yyyy-mm-dd` */
  date: string;
  /** `HH:mm` */
  start: string;
  hours: number;
  hourlyRate: number;
  securityDeposit: number;
  total: number;
  status: BookingStatus;
  createdAt: number;
}

export interface CreateBookingInput {
  date: string;
  start: string;
  hours: number;
  message?: string;
}
