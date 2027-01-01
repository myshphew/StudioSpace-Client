"use client";

import useSWR from "swr";
import type { Lists } from "@/lib/types";

/**
 * The categories, amenities and search tags. They live in the database, so
 * everything here is undefined until the server has answered.
 */
export function useLists() {
  const { data, error, mutate } = useSWR<Lists>("/lists");
  return {
    ...data,
    error: data ? undefined : error,
    retry: () => mutate(),
    /** A category's name, or "" while loading or when it no longer exists. */
    labelOf: (id: string) => data?.categories.find((category) => category.id === id)?.label ?? "",
  };
}
