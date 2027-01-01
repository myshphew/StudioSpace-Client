# StudioSpace: product

What StudioSpace is, what it must do, and how much of it exists today.

- **The brief:** `B14-A8-Cat_Harry.pdf`. Where this document says "the brief", it means that file.
- **The site:** the client in this repository, checked on 1 January 2027.
- **Related documents:** [design.md](design.md) covers how it looks. [security.md](security.md) covers accounts, permissions and the API.

## Where things stand

Accounts and studios are on the server. Registering, logging in and editing your profile use the real database, and so do Explore, the studio page, Add Studio, My Studio Listings and Update Studio. So do bookings: two people on different devices can ask, confirm and cancel with each other. Saved studios follow the account too.

The server has its own project, in the `server` folder next to this one. A few screens and parts are still missing. They are listed below.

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
2. The studio appears in My Studio Listings and in Explore.
3. Accept or decline booking requests.
4. Update or delete the studio at any time.

## Requirements and status

- **Built:** works on the site today, with everything saved on the server.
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
| Links: Home, Explore Studios, How It Works, About Us | Built | |
| Login and Register buttons for guests | Built | Labelled "Log in" and "Register" |
| Avatar menu: user name, Dashboard, Add New Studio, My Studio Listings, My Bookings, Logout | Built | Starts with the photo, name and email. Booking Requests, Favorites and My Profile come after the brief's links |
| Sticky header that marks the current page | Built | |
| Footer: logo, mission, copyright, terms, quick links | Built | |
| Footer: popular categories, newsletter box, social links with the new X logo | Built | The social links open each site's home page until StudioSpace has its own pages |

### Home page

| Requirement | Status | Notes |
| --- | --- | --- |
| Hero slider with at least 3 slides | Built | Photography, podcast and music, with previous, next and pause. It stays still when the device asks for reduced motion |
| 6 top-rated or newest studios from MongoDB | Built | The 6 best rated |
| Studio card: image, category, title, `$XX / hr`, rating, location, "View Details" button | Built | |
| Category cards that open `/studios` already filtered | Built | All 5 categories |
| "How Booking Works" in 4 steps | Built | The brief's step names. Step 3 says the booking is pending until the host confirms |
| "Host Guarantee & Creator Support" section | Built | Promises only what the site does, and the Terms say the same. See decision 9 |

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
| Add studio at `/add-studio`, then a toast and `/my-listings` | Built | A 5-step form. It can also save an unfinished draft |
| Image upload with imgbb or postimage | Built | Through the server to imgbb, in Add Studio, Update Studio and Profile. Needs `IMGBB_API_KEY`; until then the site says it is off and accepts photo links. Not tried with a real key yet |
| Explore page shows all available studios | Built | 12 at a time. Search, filters and sorting run on the server and stay in the address |
| Details page: specs, gallery carousel, amenities, host, reviews | Partly | The gallery has thumbnails and "View All Photos", but no previous/next carousel |
| "Book Workspace Now" button that opens a booking dialog | Built | Choose the time on the page or in the dialog. It shows the price and takes a message for the host |
| My Studio Listings with Update and Delete | Built | Also Pause, Archive and Reopen |
| Ask before deleting, then show a toast | Built | If the studio has upcoming confirmed bookings, the dialog says why it can't be deleted |
| Update page with saved values, then a toast and `/my-listings` | Built | At `/studios/edit/[id]`. The old address leads there |

### Bookings

| Requirement | Status | Notes |
| --- | --- | --- |
| New bookings are saved as Pending | Built | On the server, which works out the price |
| Status badges: Pending, Confirmed, Completed, Cancelled | Built | Also Declined, and Expired when the host didn't answer in time |
| Cancel a pending booking | Built | Confirmed ones too, until the start time |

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
| Challenge 1: JWT in HttpOnly cookies, `401` for anyone not signed in | Built | Every private route answers `401`, and the server's tests check each one. See [security.md](security.md) |
| Challenge 2: no double bookings | Built | Checked when a request is sent and again when it is confirmed, inside a database transaction. Tested with confirmations at the same moment |
| Challenge 3: light and dark theme | Missing | Plan in [design.md](design.md) |
| Optional: PDF invoice for confirmed bookings | Missing | |
| Optional: saved studios | Built | The heart on every studio. Saved in MongoDB, so they follow the account |

## Decisions to confirm

The site and the brief disagree in these places. The recommendation follows the brief wherever it will be marked, and keeps the site's version where it adds something.

| # | Topic | Brief | Site today | Recommendation |
| --- | --- | --- | --- | --- |
| 1 | Currency | `$XX / hr` | `$`, with new sample prices | Done |
| 2 | Booking | "Book Instantly", but saved as Pending | The host confirms each request, and the site says so clearly | Done |
| 3 | Edit address | `/studios/edit/[id]` | The same. The old address leads there | Done |
| 4 | Removing a studio | Delete, after a confirmation | Delete, Pause and Archive | Done |
| 5 | Cancelling | Pending bookings | Pending and confirmed, until the start time | Done |
| 6 | What blocks a time slot | Confirmed bookings only | The same | Done |
| 7 | Dashboard | In the avatar menu | A small `/dashboard` with three counts, links and the next bookings | Done |
| 8 | Forgot password | Listed on the login form, but "don't implement" it | The link is there and says reset isn't available yet | Done |
| 9 | Host guarantee | Promises liability protection and 24/7 support | The section explains what the site really offers, and the Terms agree | Done |
| 10 | Test login | Passwords need an uppercase letter | The demo password has none | Choose a new demo password that follows the rule |

## Booking rules

These apply to both the site and the server. The server has the final say.

1. Start times run every hour from the studio's opening time. Bookings last a whole number of hours.
2. A booking must fit inside the studio's opening hours, its minimum and maximum length, and its book-ahead window.
3. Closed dates and times that have already passed can't be booked. "Now" is always Dhaka time.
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
| Pending, start time has passed | Expired | Worked out from the clock, not saved |
| Confirmed, end time has passed | Completed | Worked out from the clock, not saved |

A booking can't be cancelled, confirmed or declined once its start time has passed.

**Deleting a studio:** not possible while it has upcoming confirmed bookings. Otherwise it is deleted with its reviews, and its pending requests are cancelled.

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
- Copied from the studio: `studioName`, `studioImage`, `studioArea`, so the booking still reads well after changes
- Time: `date`, `startMin`, `endMin`, `hours`. Saving the start and end as minutes makes the overlap check simple.
- Money: `hourlyRate`, `securityDeposit`, `total`
- State: `status` (`pending`, `confirmed`, `declined`, `cancelled`), `message`, `closedReason`, `createdAt`, `updatedAt`

**`favorites`**

- `userId`, `studioId`, `createdAt`, with one record per user and studio

**`reviews`**

- `studioId`, `author`, `context`, `rating`, `date`, `text`. These are sample reviews, added by the server's `npm run seed`. The brief asks to show them, not to let people write them.

## Known bugs

The nine bugs found at the start are fixed.

Small visual issues: page titles end with "— StudioSpace" twice, the studio page breadcrumb sits too far left, and the phone menu shows two close buttons on top of each other.

## Suggested order of work

Commit each finished piece separately. That also builds the commit history the brief asks for.

1. **Add the missing parts:** 404 illustration.
2. **Add the dark theme.**
3. **Add the PDF invoice.**
4. **Put it online:** deploy both parts, then add the live link and the test login to the README.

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
