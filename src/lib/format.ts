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

/** `14:30` → `2:30 PM` */
export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const ampm = h % 24 >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${ampm}` : `${hour}:${String(m).padStart(2, "0")} ${ampm}`;
}

/** `14:30` (start) + hours → `17:30` */
export function addHours(hhmm: string, hours: number) {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h * 60 + m + hours * 60;
  const wrapped = ((total % 1440) + 1440) % 1440;
  const hh = Math.floor(wrapped / 60);
  const mm = wrapped % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export function endLabel(start: string, hours: number) {
  return `${formatTime(start)} – ${formatTime(addHours(start, hours))}`;
}

/** Today in Dhaka, as `yyyy-mm-dd`. */
export function todayISO() {
  // The Swedish date format happens to be exactly "yyyy-mm-dd".
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Dhaka" });
}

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
