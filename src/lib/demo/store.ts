"use client";

/** Favorites still live in this browser. They move to the server next. */

const STORAGE_KEY = "studiospace.demo.v5";
/** Earlier versions. The first one kept readable passwords, so clear them. */
const OLD_KEYS = [
  "studiospace.demo.v1",
  "studiospace.demo.v2",
  "studiospace.demo.v3",
  "studiospace.demo.v4",
  "studiospace.demo.session.v1",
];

export interface DemoData {
  favorites: Record<string, string[]>;
}

export const EMPTY_DATA: DemoData = { favorites: {} };

let data: DemoData = EMPTY_DATA;
let loaded = false;
const listeners = new Set<() => void>();

export function getSnapshot(): DemoData {
  if (loaded || typeof window === "undefined") return data;
  loaded = true;
  try {
    for (const key of OLD_KEYS) window.localStorage.removeItem(key);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) data = { ...EMPTY_DATA, ...(JSON.parse(raw) as DemoData) };
  } catch {
    data = EMPTY_DATA;
  }
  return data;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isFavorite(studioId: string, userId: string) {
  return (getSnapshot().favorites[userId] ?? []).includes(studioId);
}

export function toggleFavorite(studioId: string, userId: string): "added" | "removed" {
  const { favorites } = getSnapshot();
  const current = favorites[userId] ?? [];
  const isSaved = current.includes(studioId);
  data = {
    favorites: {
      ...favorites,
      [userId]: isSaved ? current.filter((id) => id !== studioId) : [...current, studioId],
    },
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage is blocked. Everything still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
  return isSaved ? "removed" : "added";
}
