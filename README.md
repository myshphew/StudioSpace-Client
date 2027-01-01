# StudioSpace

A peer-to-peer marketplace for creative workspaces — photography studios, podcast rooms, rehearsal spaces, darkrooms — built with Next.js 16 (App Router, Cache Components / Partial Prerendering), Tailwind CSS v4 and a shadcn-style Radix UI kit.

Accounts are saved on the [StudioSpace server](https://github.com/myshphew/StudioSpace-Server). Studios, bookings and favorites are still sample data in your own browser, and move to the server next.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (31 routes, static + PPR)
npm run lint       # eslint (react-compiler-era rules enabled)
```

### Run it with the server

Logging in needs the server, which is a separate project. Start it first, then copy `.env.example` to `.env` here and start the site. Requests to `/api` are passed on to the server, so both share one address. To check, open http://localhost:3000/api/health.

Every account starts with sample studios, bookings and favorites, saved in your browser under `studiospace.demo.v2`.

## What's in the demo

- **Explore** — `/studios` with search, category filter, sort and availability labels; studio detail pages with gallery, amenities, host info and fictional reviews.
- **Booking** — pick a date, start time and duration from the studio's real weekly hours; submit a *request* (never an instant reservation); the host must **approve** it before the time is locked. Overlapping requests can be declined, and the decline tells the creator the slot is gone.
- **Host side** — Add Studio wizard (5 steps, draft or publish), My Listings with publish/pause/archive statuses, request queue with Approve/Decline, per-studio booking registers, full listing editor (photos, equipment, amenities, weekly hours, blackout dates, book-ahead window).
- **Account** — profile editing, My Bookings with cancel, Favorites, and login, register and logout on the server. Google login turns on once the server has its keys.
- **Guest access** — browsing is open; gated pages bounce guests to `/login?next=…`.

Payment is deliberately not part of the demo: pricing is shown in **৳ (BDT)** with the security deposit listed separately, and every booking flow states that payment is arranged directly with the host.

## Routes

| Access | Routes |
| --- | --- |
| Public | `/`, `/studios`, `/studios/[id]`, `/how-it-works`, `/about`, `/contact`, `/faq`, `/terms`, `/privacy` |
| Guest only | `/login`, `/register` |
| Signed in | `/profile`, `/my-bookings`, `/favorites`, `/add-studio`, `/my-listings`, `/my-listings/[id]/edit`, `/my-listings/[id]/bookings`, `/my-listings/requests` |
| System | not-found (inline 404 inside studio detail), `error.tsx`, `loading.tsx` |

Password reset and email verification are left out on purpose.

## How the demo data layer works

`src/lib/demo/store.ts` is the seam. It exposes an observable store seeded from `SEED_STUDIOS` + localStorage, and its function signatures mirror the future REST contract:

- **Listings** — `allStudios`, `getStudioById`, `createListing`, `updateListing`, `setListingStatus`
- **Bookings** — `createBooking`, `acceptBooking`, `declineBooking`, `cancelBooking`, `bookingConflicts`, `displayStatus`
- **Favorites** — `toggleFavorite`, `isFavorite`

Connecting the real backend (an external Express + MongoDB service) means swapping these bodies for `fetch` calls; pages and components don't change.

House rules that keep the store safe with React 19 + Cache Components:

- First client paint matches the prerendered HTML: components read **subscribed snapshots** (`useDemoData`) rather than store getters during render, so nothing time- or storage-dependent renders early.
- Clock-dependent work (availability labels, preselected dates, footer year) happens only after mount via the `useMounted()` external store in `src/lib/hooks.ts` — no clocks during prerender, no `setState` in effects.
- Ownership-gated screens (`RequireAuth`) only render once the session store is hydrated; forms then mount with a `key` and seed from state initializers instead of sync effects.

## Architecture notes

- `src/app/(main)` — public shell (header/mobile nav/footer); `src/app/(auth)` — split-screen auth layout.
- `src/lib/auth/session.tsx` — who is signed in, as the server says.
- `src/lib/demo/store.ts` — observable data store (`useSyncExternalStore`-compatible).
- `src/lib/hooks.ts` — `useDemoData`, `useMounted`, `useAvailabilityFor`.
- `src/lib/schedule.ts` — slot generation, overlap prevention, availability labels; `src/lib/format.ts` — BDT currency, dates, labels.
- `src/components` — `studio/`, `booking/`, `host/`, `account/`, `marketing/`, `layout/`, `ui/`.

## Design system

- Canvas cream `#F7F4EE`, charcoal `#111111`, signal orange `#FF6B35`; soft tint backgrounds for status colors (status is never color alone — badges carry text).
- Type: Satoshi for display headings, Instrument Sans for UI, Instrument Serif for editorial accents.
- Editorial layout language: big display numerals, generous whitespace, "eyebrow" labels.

## Stack

Next.js 16.4.5 · React 19.3 · Tailwind CSS v4 · Radix UI (`radix-ui` package) · lucide-react · sonner · lenis (smooth scrolls) · react-compiler lint rules.
