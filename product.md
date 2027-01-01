# StudioSpace: product

What StudioSpace is, what it must do, and how much of it exists today.

- **The brief:** `B14-A8-Cat_Harry.pdf`. Where this document says "the brief", it means that file.
- **The site:** the client in this repository, checked on 1 January 2027.
- **Related documents:** [design.md](design.md) covers how it looks. [security.md](security.md) covers accounts, permissions and the API.

## Where things stand

Accounts are on the server: registering, logging in, logging out and editing your profile all use the real database. Studios, bookings and favourites are still saved in the browser's local storage, so two people on different devices can't see each other's studios or bookings yet.

The server has its own project, in the `server` folder next to this one. It can already add, list, view, change and delete studios, with sample data to try it on, but the pages here don't use that yet. Connecting them and moving bookings to the server is the biggest remaining piece. After it come a few missing screens and parts, listed below.

## What StudioSpace is

A marketplace where people rent creative spaces from each other by the hour: photo studios, film stages, podcast rooms, music suites and art workshops.

**The promise:** find a space that fits your idea, see exactly what you get and what it costs, and book the hours you need.

## Who it is for

| Person | What they want |
| --- | --- |
| **Visitor** | Look around without an account |
| **Creator** | Find a space, book hours, keep track of bookings |
| **Host** | List a space, set hours and price, accept or decline requests |

One account does both jobs. A creator becomes a host by adding a studio. There is no admin role in the brief.

## Main journeys

**Book a studio**

1. Search or pick a category on the home page.
2. Filter the results and open a studio.
3. Choose a date, start time and number of hours. The price updates.
4. Log in if needed, and return to the same studio.
5. Send the booking. It is saved as **Pending**.
6. Follow its status in My Bookings. Cancel if plans change.

**Host a studio**

1. Choose "List your space" and fill in the form.
2. The studio appears in My Listings and in Explore.
3. Accept or decline booking requests.
4. Update or delete the studio at any time.

## Requirements and status

- **Built:** works on the site today. Anything that saves data still saves it only in the browser.
- **Partly:** some of it works. The notes say what is missing.
- **Missing:** not there yet.

### Project rules

| Requirement | Status | Notes |
| --- | --- | --- |
| 15 notable client commits | Partly | Started. Count them with `git rev-list --count HEAD` |
| 8 notable server commits | Partly | Started. Count them the same way in the server project |
| README: name, live link, 5+ features, stack, setup, test login | Partly | Live link is missing |
| No lorem ipsum, no browser `alert` | Built | |
| Hosted on Vercel, Render or similar | Missing | No live link in the README |
| No errors when reloading any page | Built | |
| Reloading a private page never sends a signed-in user to Login | Built | The site waits for the server's answer. If the server can't be reached, it says so and offers "Try again" |

### Header and footer

| Requirement | Status | Notes |
| --- | --- | --- |
| Logo with an aperture or spotlight icon on the left | Built | The studio lamp logo |
| Links: Home, Explore Studios, How It Works, About Us | Partly | No "Home" link; only the logo goes home |
| Login and Register buttons for guests | Built | Labelled "Log in" and "Get started" |
| Avatar menu: user name, Dashboard, Add New Studio, My Studio Listings, My Bookings, Logout | Partly | No Dashboard. The name isn't in the menu |
| Sticky header that marks the current page | Built | |
| Footer: logo, mission, copyright, terms, quick links | Built | |
| Footer: popular categories, newsletter box, social links with the new X logo | Missing | |

### Home page

| Requirement | Status | Notes |
| --- | --- | --- |
| Hero slider with at least 3 slides | Missing | The hero is one fixed image |
| 6 top-rated or newest studios from MongoDB | Partly | Shows 4 sample studios |
| Studio card: image, category, title, `$XX / hr`, rating, location, "View Details" button | Partly | No button (the whole card is a link). Prices are in ৳ |
| Category cards that open `/studios` already filtered | Built | All 5 categories |
| "How Booking Works" in 4 steps | Built | Step names differ from the brief |
| "Host Guarantee & Creator Support" section | Missing | See decision 9 |

### Accounts

| Requirement | Status | Notes |
| --- | --- | --- |
| Login with email and password, with errors shown | Built | |
| "Forgot Password" on the login form | Built | Says that reset isn't available yet. See decision 8 |
| After login, go to the page the user wanted, or Home | Built | Only pages on this site are accepted |
| Google login | Partly | Built on both sides. The button turns itself on once the server has its Google keys, and says it is off until then. Not tried with real Google keys yet |
| Register with name, email, photo URL and password | Built | The photo is optional and must come from an [approved website](src/lib/images.ts) |
| Password: uppercase, lowercase, at least 6 characters | Built | The form shows the rules as you type. The server checks them too |
| After registering, go to Login | Built | |
| No email verification and no password reset | Built | The brief asks to leave these out |

### Studios

| Requirement | Status | Notes |
| --- | --- | --- |
| Add studio at `/add-studio`, then a toast and `/my-listings` | Partly | Works as a 5-step form. Missing: read-only name and email, saving to MongoDB |
| Image upload with imgbb or postimage | Missing | Only sample photos or a pasted link |
| Explore page shows all available studios | Partly | Shows only the 9 sample studios. See bugs 4 and 5 |
| Details page: specs, gallery carousel, amenities, host, reviews | Partly | The gallery has thumbnails and "View All Photos", but no previous/next carousel |
| "Book Workspace Now" button that opens a booking dialog | Partly | The dialog works; the button says "Request to Book" |
| My Listings with Update and Delete | Partly | Edit works. There is no Delete, only Archive |
| Ask before deleting, then show a toast | Missing | |
| Update page with saved values, then a toast and `/my-listings` | Partly | Different address, no read-only host details, stays on the same page after saving |

### Bookings

| Requirement | Status | Notes |
| --- | --- | --- |
| New bookings are saved as Pending | Built | |
| Status badges: Pending, Confirmed, Completed, Cancelled | Built | The site also has Declined and Expired |
| Cancel a pending booking | Partly | Works for most bookings. See bug 3 |

### Everywhere

| Requirement | Status | Notes |
| --- | --- | --- |
| Branded loading states | Built | |
| 404 page with a studio illustration and "Return to Home" | Partly | No illustration. The button says "Back to Home" |
| Toasts for studio, account and booking actions | Partly | Logging out shows none |
| Friendly empty states with a button | Built | |
| Works on phone, tablet and desktop | Built | |

### Challenges and extras

| Requirement | Status | Notes |
| --- | --- | --- |
| Challenge 1: JWT in HttpOnly cookies, `401` for anyone not signed in | Partly | The server sets the cookies and answers `401`. The studio routes are protected too. Booking requests still need building. See [security.md](security.md) |
| Challenge 2: no double bookings | Partly | Checked in the browser only, so two people can still clash |
| Challenge 3: light and dark theme | Missing | Plan in [design.md](design.md) |
| Optional: PDF invoice for confirmed bookings | Missing | |
| Optional: saved studios | Partly | Favourites work, but only in the browser |

## Decisions to confirm

The site and the brief disagree in these places. The recommendation follows the brief wherever it will be marked, and keeps the site's version where it adds something.

| # | Topic | Brief | Site today | Recommendation |
| --- | --- | --- | --- | --- |
| 1 | Currency | `$XX / hr` | ৳ | Use `$`. Set new sample prices; don't just swap the symbol |
| 2 | Booking | "Book Instantly", but saved as Pending | Host approves each request | Keep host approval. Say clearly that the booking is Pending until the host confirms |
| 3 | Edit address | `/studios/edit/[id]` | `/my-listings/[id]/edit` | Use the brief's address and redirect the old one |
| 4 | Removing a studio | Delete, after a confirmation | Archive | Add Delete. Keep Pause and Archive as extras |
| 5 | Cancelling | Pending bookings | Pending and confirmed | Keep both. The brief doesn't rule it out |
| 6 | What blocks a time slot | Confirmed bookings only | Pending and confirmed | Follow the brief: only confirmed bookings block a slot |
| 7 | Dashboard | In the avatar menu | Left out on purpose (README) | Add a small `/dashboard` with counts and links to listings, bookings and requests |
| 8 | Forgot password | Listed on the login form, but "don't implement" it | Not shown | Show the link. Clicking it says reset isn't available yet |
| 9 | Host guarantee | Promises liability protection and 24/7 support | Terms say StudioSpace isn't liable | Add the section, and change either its wording or the Terms so they agree |
| 10 | Test login | Passwords need an uppercase letter | The demo password has none | Choose a new demo password that follows the rule |

## Booking rules

These apply to both the site and the server. The server has the final say.

1. Start times run every hour from the studio's opening time. Bookings last a whole number of hours.
2. A booking must fit inside the studio's opening hours, its minimum and maximum length, and its book-ahead window.
3. Closed dates and times that have already passed can't be booked.
4. Hosts can't book their own studio.
5. Total = hours × hourly rate. The security deposit is shown separately and isn't part of the total.
6. The hourly rate is copied into the booking, so later price changes don't affect it.
7. Two confirmed bookings for the same studio can never overlap. One may start exactly when another ends.
8. Overlap is checked twice: when a booking is sent, and again when the host confirms it.
9. No money moves through StudioSpace. Host and creator arrange payment themselves.

| From | To | Who |
| --- | --- | --- |
| New | Pending | Creator |
| Pending | Confirmed or Declined | Host |
| Pending or Confirmed | Cancelled | Creator |
| Pending, date has passed | Expired | Worked out from the date, not saved |
| Confirmed, date has passed | Completed | Worked out from the date, not saved |

**Deleting a studio (proposed, not in the brief):** block it while there are upcoming confirmed bookings. Otherwise delete it and cancel its pending requests.

## Data to store in MongoDB

Better Auth creates its own collections for users, sessions and linked accounts. StudioSpace adds four more. Field names follow [types.ts](src/lib/types.ts).

**`studios`**

- Owner: `ownerId`. The name and email come from the account, so they are never out of date
- About: `name`, `tagline`, `description`, `category`, `city`, `area`, `address`, `sizeSqft`, `capacity`
- Price and rules: `hourlyRate`, `securityDeposit`, `minHours`, `maxHours`, `cancellationPolicy`
- Content: `images`, `amenities`, `equipment`, `rating`, `reviewCount`
- Availability: `weeklyHours`, `unavailableDates`, `advanceWindowDays`
- State: `status` (`draft`, `active`, `paused`, `archived`), `createdAt`, `updatedAt`

**`bookings`**

- Links: `reference`, `studioId`, `hostId`, `creatorId`, `creatorName`, `creatorEmail`
- Time: `date`, `startMin`, `endMin`, `hours`. Saving the start and end as minutes makes the overlap check simple.
- Money: `hourlyRate`, `securityDeposit`, `total`
- State: `status` (`pending`, `confirmed`, `declined`, `cancelled`), `message`, `createdAt`

**`favorites`**

- `userId`, `studioId`, `createdAt`, with one record per user and studio

**`reviews`**

- `studioId`, `author`, `context`, `rating`, `date`, `text`. These are sample reviews, added by the server's `npm run seed`. The brief asks to show them, not to let people write them.

## Known bugs

All of these were reproduced in a browser. Fixed ones are removed from the list; the numbers stay the same.

| # | What happens | Where |
| --- | --- | --- |
| 3 | A newly created account can't cancel its sample bookings | Sample booking ids repeat between accounts in [store.ts](src/lib/demo/store.ts) |
| 4 | Published studios never appear in Explore | [studios-browser.tsx](src/components/studio/studios-browser.tsx) lists only the sample studios |
| 5 | The "Available on" filter changes nothing | Same file. The date is never used |
| 6 | Times that have already passed today can be booked | [schedule.ts](src/lib/schedule.ts) never checks the current time |
| 7 | Choosing a long duration can hide the duration picker, leaving no way back | [booking-panel.tsx](src/components/booking/booking-panel.tsx) |
| 8 | Photo links from most websites break the page or don't load | [next.config.ts](next.config.ts) allows only two image hosts |
| 9 | Anyone with the link can open a draft studio | [store-studio-detail.tsx](src/components/studio/store-studio-detail.tsx) doesn't check the status |

Small visual issues: page titles end with "— StudioSpace" twice, the studio page breadcrumb sits too far left, and the phone menu shows two close buttons on top of each other.

## Suggested order of work

Commit each finished piece separately. That also builds the commit history the brief asks for.

1. **Fix the bugs that will stay:** 5, 6, 7 and 9. Bugs 3 and 4 go away once real data replaces the samples, and bug 8 is fixed with image upload.
2. **Finish login:** done. Google login only needs its keys.
3. **Move studios to the server:** add, list, view, update and delete, plus image upload.
4. **Move bookings to the server:** including the double-booking check.
5. **Add the missing parts:** hero slider, 6 featured studios, footer items, dashboard, host guarantee, 404 illustration.
6. **Add the dark theme.**
7. **Put it online:** deploy both parts, then add the live link and new test login to the README.
8. **Extras if there is time:** PDF invoice.

[store.ts](src/lib/demo/store.ts) was written for this change: its functions can be replaced with calls to the server one group at a time. They return results immediately today, while server calls take time, so the screens that use them will also need loading and error states.

## Ready to submit when

- [ ] Every row above says Built, or is an optional extra left out on purpose
- [ ] Two people on different devices can list, book and confirm with each other
- [ ] Reloading every page works, signed in and signed out
- [ ] The server checks in [security.md](security.md) pass
- [ ] 15+ client commits and 8+ server commits
- [ ] The README has the live link and a working test login
- [ ] Three links are ready: client repository, server repository, live site

## Not checked

The brief links to a "Requirement Explanation" video on Google Drive. It wasn't watched for this document, so compare it with the decisions above.
