/**
 * The page to open after login, taken from `?next=`. Only pages on this site
 * are accepted, so a fake link can't send people to a copycat website.
 */
export function safeNext(next: string | null, fallback = "/") {
  if (!next) return fallback;
  try {
    const url = new URL(next, window.location.origin);
    const path = url.pathname + url.search;
    // "//name" would be read as another website, so refuse that too.
    const isLocal = url.origin === window.location.origin && !path.startsWith("//");
    return isLocal ? path : fallback;
  } catch {
    return fallback;
  }
}

/** The Login or Register address that leads back to `path` afterwards. */
export function withNext(page: "/login" | "/register", path: string | null) {
  return path && path !== "/" ? `${page}?next=${encodeURIComponent(path)}` : page;
}
