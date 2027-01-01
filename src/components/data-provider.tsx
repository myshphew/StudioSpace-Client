"use client";

import { SWRConfig } from "swr";
import { api, ApiError } from "@/lib/api";

/** Shared rules for everything loaded with `useSWR`. Keys are server addresses without `/api`. */
export function DataProvider({ children }: { children: React.ReactNode }) {
  return (
    <SWRConfig
      value={{
        fetcher: (path: string) => api(path),
        // Trying again only helps when the server couldn't answer properly.
        shouldRetryOnError: (error) =>
          error instanceof ApiError && (error.status === 0 || error.status >= 500),
        errorRetryInterval: 4000,
      }}
    >
      {children}
    </SWRConfig>
  );
}
