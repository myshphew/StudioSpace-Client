/** Price, date and time formatting. Dates are Dhaka dates, where the studios are. */

/** `1250` → `$1,250`. */
export function formatMoney(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

/** `2026-03-14` → `Mar 14, 2026`. */
export function formatDate(iso: string, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString(
    "en-US",
    opts ?? { month: "short", day: "numeric", year: "numeric" },
  );
}

/** `2026-03-14` → `Sat, Mar 14`. */
export function formatShortDate(iso: string) {
  return formatDate(iso, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** A moment from the server, such as when someone joined → `January 2026`. */
export function formatMonth(moment: string) {
  return new Date(moment).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}

/** Minutes after midnight → `2:30 PM`. The space never breaks over two lines. */
export function formatMinutes(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const ampm = h % 24 >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m === 0 ? "" : `:${String(m).padStart(2, "0")}`}\u00a0${ampm}`;
}

/** `14:30` → `2:30 PM`. */
export const formatTime = (hhmm: string) => formatMinutes(minutesOf(hhmm));

/** `10 AM – 1 PM`. */
export const formatRange = (time: { startMin: number; endMin: number }) =>
  `${formatMinutes(time.startMin)}\u00a0– ${formatMinutes(time.endMin)}`;

/** The clock in Dhaka, as `yyyy-mm-dd hh:mm`. */
export function dhakaClock() {
  // The Swedish format happens to be exactly this.
  return new Date().toLocaleString("sv-SE", {
    timeZone: "Asia/Dhaka",
    dateStyle: "short",
    timeStyle: "short",
  });
}

/** Today in Dhaka, as `yyyy-mm-dd`. */
export const todayISO = () => dhakaClock().slice(0, 10);

export function addDaysISO(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Weekday of an ISO date, 0 = Sunday … 6 = Saturday. */
export function weekdayOf(iso: string) {
  return new Date(`${iso}T00:00:00Z`).getUTCDay();
}

export function minutesOf(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function pluralize(n: number, singular: string, plural = `${singular}s`) {
  return `${n} ${n === 1 ? singular : plural}`;
}
