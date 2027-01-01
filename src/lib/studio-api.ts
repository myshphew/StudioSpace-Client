import { cache } from "react";
import type { StudioPage } from "@/lib/types";

/**
 * Loads a public studio while the page is made on the website's own server, so
 * it arrives with its content and the right title. Drafts and archived studios
 * come back as null here: only their owner may see them, and the browser asks
 * for those itself, with the person's cookies.
 *
 * Also null when the server is asleep or off. The browser then keeps trying.
 */
export const loadStudio = cache(async (id: string): Promise<StudioPage | null> => {
  const server = process.env.API_ORIGIN;
  if (!server) return null;
  try {
    const res = await fetch(`${server}/api/studios/${encodeURIComponent(id)}`, {
      signal: AbortSignal.timeout(4000),
    });
    return res.ok ? ((await res.json()) as StudioPage) : null;
  } catch {
    return null;
  }
});
