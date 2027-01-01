import { mutate } from "swr";

/**
 * Forgets everything loaded from these server addresses, so the next page shows
 * the newest version and the one on screen loads it again.
 */
const forget = (...starts: string[]) =>
  mutate(
    (key) => typeof key === "string" && starts.some((start) => key.startsWith(start)),
    undefined,
    { revalidate: true },
  );

/** Call after adding, changing or deleting a studio. */
export const refreshStudios = () => forget("/studios", "/favorites");

/** Call after any change to a booking. Lists on screen stay up while they load again. */
export const refreshBookings = () =>
  mutate(
    (key) =>
      typeof key === "string" &&
      ["/bookings", "/studios", "/favorites"].some((start) => key.startsWith(start)),
  );
