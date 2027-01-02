import useSWR from "swr";
import { useSession } from "@/lib/auth/session";
import type { Booking } from "@/lib/types";
import { overlaps } from "@/lib/schedule";

/** The signed-in person's own bookings. */
export const useMyBookings = () => useSWR<{ bookings: Booking[] }>("/bookings/mine");

/** Bookings of the signed-in person's studios. */
export const useRequests = () => useSWR<{ bookings: Booking[] }>("/bookings/requests");

/** How many requests still need the signed-in person's answer. */
export function useWaitingCount() {
  const { user } = useSession();
  const { data } = useSWR<{ bookings: Booking[] }>(user ? "/bookings/requests" : null);
  return data?.bookings.filter((booking) => booking.status === "pending").length ?? 0;
}

/** Another booking of the same studio that was already confirmed for this time. */
export const clashOf = (request: Booking, all: Booking[]) =>
  request.status === "pending"
    ? all.find(
        (other) =>
          other.status === "confirmed" &&
          other.studioId === request.studioId &&
          other.date === request.date &&
          overlaps(other, request),
      )
    : undefined;

/** What else the host has confirmed for the day of this request. */
export const sameDay = (request: Booking, all: Booking[]) =>
  request.status === "pending"
    ? all.filter((other) => other.status === "confirmed" && other.date === request.date)
    : [];

/** The page that shows a booking: the creator's own list, or the studio's for its host. */
export const bookingHref = (booking: Booking, isHost: boolean) =>
  isHost
    ? `/my-listings/${booking.studioId}/bookings?show=confirmed`
    : `/my-bookings?booking=${booking.id}`;

/** The soonest first. */
export const bySoonest = (a: Booking, b: Booking) =>
  a.date.localeCompare(b.date) || a.startMin - b.startMin;
