import useSWR from "swr";
import { useSession } from "@/lib/auth/session";
import type { StudioSummary } from "@/lib/types";

/** The signed-in person's saved studios, newest first. Loads nothing when signed out. */
export function useFavorites() {
  const { user } = useSession();
  return useSWR<{ studios: StudioSummary[] }>(user ? "/favorites" : null);
}
