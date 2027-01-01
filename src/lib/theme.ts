export type Theme = "light" | "dark";

const KEY = "studiospace.theme";
const DEVICE = "(prefers-color-scheme: dark)";
export const PAGE_COLOR: Record<Theme, string> = { light: "#f7f4ee", dark: "#141412" };

/**
 * Runs in the page's head, before anything is drawn, so the wrong theme never
 * shows. Uses the visitor's choice, or their device setting without one.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("${DEVICE}").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

function savedTheme(): Theme | null {
  try {
    const saved = window.localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function show(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  // Colours the browser's own bar on phones.
  for (const tag of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'))
    tag.content = PAGE_COLOR[theme];
}

export function chooseTheme(theme: Theme) {
  try {
    window.localStorage.setItem(KEY, theme);
  } catch {
    // Without storage the choice lasts until the page is reloaded.
  }
  show(theme);
}

/** Keeps up with the device setting and with a choice made in another tab. */
export function watchTheme() {
  const device = window.matchMedia(DEVICE);
  const update = () => show(savedTheme() ?? (device.matches ? "dark" : "light"));
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) update();
  };
  update();
  device.addEventListener("change", update);
  window.addEventListener("storage", onStorage);
  return () => {
    device.removeEventListener("change", update);
    window.removeEventListener("storage", onStorage);
  };
}
