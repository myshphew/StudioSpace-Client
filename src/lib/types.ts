/** What the server sends and accepts. Its own lists are in src/options.ts there. */

/** A kind of studio, as saved in the database. */
export interface Category {
  /** Also used in web addresses, such as `podcast`. */
  id: string;
  label: string;
  blurb: string;
  image: string | null;
  imageAlt: string;
  /** Suggestions for hosts. */
  equipment: string[];
  samplePhotos: string[];
}

/** The lists around studios. */
export interface Lists {
  categories: Category[];
  amenities: string[];
  /** What active studios offer, the most common first. */
  tags: string[];
}

export type ListingStatus = "draft" | "active" | "paused" | "archived";

/** The last two follow from the time. The server works them out. */
export type BookingStatus =
  "pending" | "confirmed" | "declined" | "cancelled" | "expired" | "completed";

export type CancellationPolicy = "flexible" | "moderate" | "strict";

/** How much free time the next 7 days have. */
export type Availability = "available" | "limited" | "full";

/** `"09:00"`–`"21:00"` or `null` for a closed day. */
interface DailyHours {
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
  /** The id of a category. */
  category: string;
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
  /** Only in your own list: requests that still need an answer. */
  waiting?: number;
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
  /** The id of a category. */
  category: string;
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

interface Host {
  name: string;
  image: string | null;
  bio: string | null;
  memberSince: string;
}

interface Review {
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
  studioArea: string;
  /** id of the user who made the booking (the creator). */
  creatorId: string;
  creatorName: string;
  creatorEmail: string;
  /** id of the user who owns the studio (the host). */
  hostId: string;
  message: string;
  /** `yyyy-mm-dd` */
  date: string;
  /** Minutes after midnight, in Dhaka. */
  startMin: number;
  endMin: number;
  hours: number;
  hourlyRate: number;
  securityDeposit: number;
  total: number;
  status: BookingStatus;
  /** Why it was closed, when neither person did it themselves. */
  closedReason?: string;
  createdAt: string;
  /** Only for the creator, once the booking is confirmed. */
  address?: string | null;
  hostName?: string | null;
  hostEmail?: string | null;
}
