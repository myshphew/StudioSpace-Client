"use client";

/**
 * Demo data layer.
 *
 * The StudioSpace backend is a separate Express + MongoDB service, and this
 * build ships with a browser-persisted stand-in so every page works out of
 * the box. When the backend is connected, replace the bodies of these
 * functions with fetch calls — their signatures mirror the REST contract.
 *
 * Everything here is client-side demo data; don't treat it as security.
 */
import type {
  Booking,
  BookingStatus,
  CreateBookingInput,
  Studio,
  User,
} from "@/lib/types";
import { FICTIONAL_CREATORS, SEED_STUDIOS, type DemoStudio } from "@/lib/demo/studios";
import { addDaysISO, minutesOf, todayISO } from "@/lib/format";
import { hasOverlap } from "@/lib/schedule";

const STORAGE_KEY = "studiospace.demo.v3";
/** Earlier versions kept accounts here, with readable passwords. Clear them. */
const OLD_KEYS = ["studiospace.demo.v1", "studiospace.demo.v2", "studiospace.demo.session.v1"];

export interface OwnedStudio extends DemoStudio {
  ownerId: string;
}

export interface DemoData {
  bookings: Booking[];
  listings: OwnedStudio[];
  favorites: Record<string, string[]>;
  seededFor: string[];
  bookingSeq: number;
}

export const EMPTY_DATA: DemoData = {
  bookings: [],
  listings: [],
  favorites: {},
  seededFor: [],
  bookingSeq: 0,
};

/* ------------------------------------------------------------------ */
/* tiny observable store (client only)                                 */
/* ------------------------------------------------------------------ */

let data: DemoData = EMPTY_DATA;
let hydrated = false;
const dataListeners = new Set<() => void>();

/** Load persisted storage exactly once; getSnapshot must be pure afterwards. */
function ensureHydrated() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    for (const key of OLD_KEYS) window.localStorage.removeItem(key);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) data = { ...EMPTY_DATA, ...(JSON.parse(raw) as DemoData) };
  } catch {
    data = EMPTY_DATA;
  }
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // storage blocked — demo keeps working in memory
  }
}

function emit() {
  persist();
  dataListeners.forEach((l) => l());
}

export function subscribe(fn: () => void) {
  dataListeners.add(fn);
  return () => {
    dataListeners.delete(fn);
  };
}

export function getSnapshot(): DemoData {
  ensureHydrated();
  return data;
}

/* ------------------------------------------------------------------ */
/* demo content seeding                                                */
/* ------------------------------------------------------------------ */

function makeRef(): string {
  const seq = getSnapshot().bookingSeq + 1;
  data = { ...getSnapshot(), bookingSeq: seq };
  const year = new Date().getFullYear();
  return `SS-${year}-${String(seq).padStart(4, "0")}`;
}

function standardWeek(): Studio["weeklyHours"] {
  return {
    0: null,
    1: { open: "10:00", close: "20:00" },
    2: { open: "10:00", close: "20:00" },
    3: { open: "10:00", close: "20:00" },
    4: { open: "10:00", close: "20:00" },
    5: { open: "10:00", close: "20:00" },
    6: { open: "11:00", close: "19:00" },
  };
}

/**
 * Fill a freshly signed-in demo account with plausible content:
 * two owned listings (one active, one draft), bookings in every status,
 * incoming requests, and a few favorites.
 */
export function ensureUserContent(userId: string, hostName: string) {
  ensureHydrated();
  if (getSnapshot().seededFor.includes(userId)) return;
  const today = todayISO();

  const ownA: OwnedStudio = {
    ...SEED_STUDIOS[0],
    id: `own-${userId}-photography`,
    name: "Corner Frame Studio",
    tagline: "A compact daylight corner studio for portraits and product work.",
    description:
      "Corner Frame is a favourite of homegrown brands: a white cyclorama corner, a table-top rig and a changing curtain in the back.\n\nIt fits one photographer and two subjects comfortably, which keeps hourly costs friendly for smaller projects.\n\nHosted in a quiet apartment building with lift access.",
    highlights: [
      "White cyclorama corner with soft daylight.",
      "Table-top rig for product shots.",
      "Changing curtain and mirror.",
      "Lift access in a quiet building.",
      "Walking distance from two parking garages.",
    ],
    city: "Dhaka",
    area: "Mohakhali DOHS",
    address: "Road 4, DOHS, Mohakhali, Dhaka 1206, Bangladesh",
    capacity: 5,
    sizeSqft: 420,
    hourlyRate: 1400,
    securityDeposit: 900,
    minHours: 2,
    maxHours: 8,
    cancellationPolicy: "moderate",
    rating: 4.6,
    reviewCount: 5,
    images: [SEED_STUDIOS[0].images[1], SEED_STUDIOS[0].images[2], SEED_STUDIOS[0].images[3]],
    equipment: ["Softboxes", "Light stands", "Backdrop papers", "Tripods", "Reflectors"],
    amenities: ["Air conditioning", "Wi-Fi", "Changing area", "Power outlets", "Elevator access"],
    weeklyHours: standardWeek(),
    unavailableDates: [],
    advanceWindowDays: 30,
    status: "active",
    featured: false,
    host: {
      name: hostName,
      memberSince: "January 2026",
      bio: "Your demo listing. Edit details, pricing and availability from the Edit Studio page.",
    },
    ownerId: userId,
  };

  const ownB: OwnedStudio = {
    ...SEED_STUDIOS[4],
    id: `own-${userId}-podcast`,
    name: "Second Voice Recording Room",
    tagline: "A work-in-progress podcast room saved as a draft listing.",
    description:
      "This is a draft listing saved from the Add Studio flow.\n\nFinish pricing, photos and availability, then publish it when you're ready — or keep it as a draft until the room is tuned.",
    highlights: [
      "Acoustic panels up, furniture arriving.",
      "Draft saved from the Add Studio wizard.",
      "Finish and publish from My Listings.",
    ],
    city: "Dhaka",
    area: "Mirpur",
    address: "Block C, Mirpur 10, Dhaka 1216, Bangladesh",
    capacity: 4,
    sizeSqft: 380,
    hourlyRate: 1100,
    securityDeposit: 600,
    minHours: 1,
    maxHours: 6,
    cancellationPolicy: "flexible",
    rating: 0,
    reviewCount: 0,
    images: [SEED_STUDIOS[4].images[0]],
    equipment: ["Broadcast microphones", "Boom arms", "Audio interface"],
    amenities: ["Air conditioning", "Wi-Fi", "Power outlets"],
    weeklyHours: standardWeek(),
    unavailableDates: [],
    advanceWindowDays: 21,
    status: "draft",
    featured: false,
    host: {
      name: hostName,
      memberSince: "January 2026",
      bio: "Draft listing for testing the publishing flow.",
    },
    ownerId: userId,
  };

  const incoming: Booking[] = FICTIONAL_CREATORS.slice(0, 4).map((creator, i) => {
    const statuses: BookingStatus[] = ["pending", "pending", "confirmed", "declined"];
    const dayOffsets = [4, 7, 2, -4];
    const starts = ["09:00", "13:00", "11:00", "10:00"];
    const hoursList = [4, 3, 2, 3];
    const messages = [
      "Launching a ceramics label this month. We need clean daylight for the first catalogue — 4 hours should cover it.",
      "Headshot session for our engineering team — eleven people across the afternoon, if the space allows.",
      undefined,
      "Content batches for a fashion drop.",
    ];
    return {
      id: `bkg-in-${userId}-${i + 1}`,
      reference: makeRef(),
      studioId: ownA.id,
      studioName: ownA.name,
      studioImage: ownA.images[0],
      creatorId: "fictional",
      creatorName: creator.name,
      creatorEmail: creator.email,
      hostId: userId,
      message: messages[i],
      date: addDaysISO(today, dayOffsets[i]),
      start: starts[i],
      hours: hoursList[i],
      hourlyRate: ownA.hourlyRate,
      securityDeposit: ownA.securityDeposit,
      total: hoursList[i] * ownA.hourlyRate,
      status: statuses[i],
      createdAt: Date.now() - (i + 1) * 86400000,
    };
  });

  data = {
    ...getSnapshot(),
    seededFor: [...getSnapshot().seededFor, userId],
    listings: [...getSnapshot().listings, ownA, ownB],
    bookings: [...getSnapshot().bookings, ...incoming],
    favorites: {
      ...getSnapshot().favorites,
      [userId]: [],
    },
  };
  emit();
}

/* ------------------------------------------------------------------ */
/* studios                                                             */
/* ------------------------------------------------------------------ */

export function getMyListings(userId: string): OwnedStudio[] {
  ensureHydrated();
  return getSnapshot().listings.filter((l) => l.ownerId === userId);
}

export function createListing(studio: DemoStudio, userId: string) {
  ensureHydrated();
  data = {
    ...getSnapshot(),
    listings: [...getSnapshot().listings, { ...studio, ownerId: userId }],
  };
  emit();
}

export function updateListing(id: string, patch: Partial<DemoStudio>) {
  ensureHydrated();
  data = {
    ...getSnapshot(),
    listings: getSnapshot().listings.map((l) => (l.id === id ? { ...l, ...patch } : l)),
  };
  emit();
}

export function setListingStatus(id: string, status: OwnedStudio["status"]) {
  updateListing(id, { status });
}

/* ------------------------------------------------------------------ */
/* bookings                                                            */
/* ------------------------------------------------------------------ */

export type BookingResult = { ok: true; booking: Booking } | { ok: false; error: string };

export function createBooking(
  input: CreateBookingInput,
  studio: Studio,
  user: User,
): BookingResult {
  ensureHydrated();
  if (hasOverlap(studio.id, input.date, input.start, input.hours, getSnapshot().bookings)) {
    return { ok: false, error: "This time slot is no longer available." };
  }

  const booking: Booking = {
    id: `bkg-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`,
    reference: makeRef(),
    studioId: studio.id,
    studioName: studio.name,
    studioImage: studio.images[0] ?? null,
    creatorId: user.id,
    creatorName: user.name,
    creatorEmail: user.email,
    hostId: studio.ownerId,
    message: input.message,
    date: input.date,
    start: input.start,
    hours: input.hours,
    hourlyRate: studio.hourlyRate,
    securityDeposit: studio.securityDeposit,
    total: input.hours * studio.hourlyRate,
    status: "pending",
    createdAt: Date.now(),
  };
  data = { ...getSnapshot(), bookings: [...getSnapshot().bookings, booking] };
  emit();
  return { ok: true, booking };
}

export function getMyBookings(userId: string): Booking[] {
  ensureHydrated();
  return getSnapshot()
    .bookings.filter((b) => b.creatorId === userId)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** Incoming requests for studios owned by `userId`. */
export function getIncomingRequests(userId: string): Booking[] {
  ensureHydrated();
  return getSnapshot()
    .bookings.filter((b) => b.hostId === userId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function acceptBooking(id: string): { ok: true } | { ok: false; error: string } {
  ensureHydrated();
  const booking = getSnapshot().bookings.find((b) => b.id === id);
  if (!booking || booking.status !== "pending") {
    return { ok: false, error: "This time slot is no longer available." };
  }
  // Confirmed bookings own their slot. Pending requests don't — the host can
  // accept either of two overlapping requests, the second accept then fails.
  const startMin = minutesOf(booking.start);
  const endMin = startMin + booking.hours * 60;
  const clashesConfirmed = getSnapshot().bookings.some(
    (b) =>
      b.id !== id &&
      b.studioId === booking.studioId &&
      b.date === booking.date &&
      b.status === "confirmed" &&
      startMin < minutesOf(b.start) + b.hours * 60 &&
      endMin > minutesOf(b.start),
  );
  if (clashesConfirmed) {
    return { ok: false, error: "This time slot is no longer available." };
  }
  data = {
    ...getSnapshot(),
    bookings: getSnapshot().bookings.map((b) =>
      b.id === id ? { ...b, status: "confirmed" as const } : b,
    ),
  };
  emit();
  return { ok: true };
}

export function declineBooking(id: string): { ok: true } | { ok: false; error: string } {
  ensureHydrated();
  const booking = getSnapshot().bookings.find((b) => b.id === id);
  if (!booking || booking.status !== "pending") {
    return { ok: false, error: "This time slot is no longer available." };
  }
  data = {
    ...getSnapshot(),
    bookings: getSnapshot().bookings.map((b) =>
      b.id === id ? { ...b, status: "declined" as const } : b,
    ),
  };
  emit();
  return { ok: true };
}

export function cancelBooking(
  id: string,
  userId: string,
): { ok: true } | { ok: false; error: string } {
  ensureHydrated();
  const booking = getSnapshot().bookings.find((b) => b.id === id);
  if (!booking || booking.creatorId !== userId) {
    return { ok: false, error: "You don't have permission to perform this action." };
  }
  if (booking.status !== "pending" && booking.status !== "confirmed") {
    return { ok: false, error: "This booking can't be cancelled." };
  }
  data = {
    ...getSnapshot(),
    bookings: getSnapshot().bookings.map((b) =>
      b.id === id ? { ...b, status: "cancelled" as const } : b,
    ),
  };
  emit();
  return { ok: true };
}

/** Display status: completed bookings in the past, expired pending requests. */
export type DisplayStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "declined"
  | "expired";

export function displayStatus(b: Booking): DisplayStatus {
  const today = todayISO();
  if (b.status === "pending" && b.date < today) return "expired";
  if (b.status === "confirmed" && b.date < today) return "completed";
  return b.status;
}

/* ------------------------------------------------------------------ */
/* favorites                                                           */
/* ------------------------------------------------------------------ */

export function getFavorites(userId: string): string[] {
  ensureHydrated();
  return getSnapshot().favorites[userId] ?? [];
}

export function isFavorite(studioId: string, userId: string) {
  return getFavorites(userId).includes(studioId);
}

export function toggleFavorite(studioId: string, userId: string): "added" | "removed" {
  ensureHydrated();
  const current = getSnapshot().favorites[userId] ?? [];
  const next = current.includes(studioId)
    ? current.filter((id) => id !== studioId)
    : [...current, studioId];
  data = {
    ...getSnapshot(),
    favorites: { ...getSnapshot().favorites, [userId]: next },
  };
  emit();
  return next.includes(studioId) ? "added" : "removed";
}
