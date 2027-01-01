# StudioSpace

A marketplace where people rent creative spaces from each other by the hour: photo studios, film stages, podcast rooms, music studios and art workshops.

- **Live site:** https://studiospace-myshphew.vercel.app
- **Server:** [StudioSpace-Server](https://github.com/myshphew/StudioSpace-Server), a separate project

## Try it

On the Login page, choose **Use the test account**. It needs no password. To log in by hand:

| | |
| --- | --- |
| Email | `demo@studiospace.app` |
| Password | Add the live site's test password here |

The test account is shared, so don't put anything private in it.

## Features

- **Explore studios:** search, filters for category, price, size, rating, amenities and free dates, and sorting
- **Studio pages:** a photo gallery, equipment, opening hours, reviews and a calendar that shows only free times
- **Booking:** ask for a time, and the host confirms or declines it. Two bookings for the same time can't both be confirmed
- **Hosting:** add a studio in five steps with photo upload, then update, pause, archive or delete it
- **Your account:** dashboard, bookings, booking requests, favorites and profile
- **PDF invoices** for confirmed bookings, for the creator and the host
- **Login** with email or Google, kept in cookies that scripts on the page can't read
- **Light and dark theme**, on phones, tablets and computers

People pay the host directly. StudioSpace never handles money.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Radix UI, SWR, Swiper, Sonner, Lenis and Lucide. The server uses Express, MongoDB and Better Auth.

## Run it on your computer

You need Node.js 22.24 or newer. Put both projects next to each other, in folders named `client` and `server`, and start the server first. Its README explains how.

Then, in this folder:

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000. To check that the server is connected, open http://localhost:3000/api/health.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and updates it when you save a file |
| `npm run build`, then `npm start` | Builds and runs the live version |
| `npm run lint` | Looks for mistakes in the code |
| `npx tsc --noEmit` | Looks for type errors. Run a build first, because it creates some of the types |

## Settings

| Name | What to put there |
| --- | --- |
| `API_ORIGIN` | The server's address, with no slash at the end. Read when the site is built, so build again after changing it |
| `NEXT_PUBLIC_SITE_URL` | The address people use to open the site, with no slash at the end |

## Put it online

The server's README has the full list of steps, in order, for MongoDB Atlas, the server and this site. The part for this site, on [Vercel](https://vercel.com):

1. Import this repository. Vercel recognises Next.js by itself.
2. Add both settings above, with the live addresses.
3. Deploy, then open `/api/health` on the live site. It should say `"database":"connected"`.
4. Put the live link and the test password at the top of this file.

## Where things are

| Folder or file | What is in it |
| --- | --- |
| `src/app/(main)` | The pages with the header and footer |
| `src/app/(auth)` | Login and Register |
| `src/components` | Everything on the pages, grouped by subject. `ui` has the basic parts |
| `src/lib/api.ts` | Talks to the server |
| `src/lib/auth/session.tsx` | Who is logged in |
| `next.config.ts` | Passes `/api` on to the server, and sets the security headers |
| [product.md](product.md) | What the site must do |
| [design.md](design.md) | How it looks |
| [security.md](security.md) | How accounts and data stay safe |

Password reset and email verification are left out on purpose, as the brief asks.
