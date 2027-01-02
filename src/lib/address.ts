/**
 * Changes the part after the `?` in place, without a new step in the history.
 * `useSearchParams` follows it. Null takes a name out.
 */
export function changeAddress(changes: Record<string, string | null>) {
  const params = new URLSearchParams(window.location.search);
  for (const [name, value] of Object.entries(changes)) {
    if (value === null) params.delete(name);
    else params.set(name, value);
  }
  const query = params.toString();
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}
