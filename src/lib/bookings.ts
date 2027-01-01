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

/** True when another booking of the same studio was already confirmed for this time. */
export const isTaken = (request: Booking, all: Booking[]) =>
  request.status === "pending" &&
  all.some(
    (other) =>
      other.status === "confirmed" &&
      other.studioId === request.studioId &&
      other.date === request.date &&
      overlaps(other, request),
  );
