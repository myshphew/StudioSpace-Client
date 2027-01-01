# StudioSpace: security

How StudioSpace keeps accounts, studios and bookings safe: what is true today, and what the server must do.

- **Today's site** was checked on 1 January 2027, by reading the code and testing in a browser.
- **The server** is in the `server` folder next to this project. Email login, its cookies, the password rule and the `401` check are built and tested. The website doesn't use them yet.
- **Everything else about the server** is still a plan: studios, bookings, photos, request limits and headers for the site.
- **The code samples** leave out the imports. Where the server already has the code, its version is the one to follow.
- **Better Auth and Next.js settings** were checked against their own documentation on the same date.
- **Related documents:** [product.md](product.md) has the requirements and booking rules.

## Today: a demo, not a secure app

**Don't enter a real password on the current site.** Accounts live in the browser's local storage, and passwords are saved there as plain text. Anyone using that browser can read them.

That's acceptable for a demo with made-up data. It isn't acceptable once real people sign up, so the server must come first.

| # | Problem today | Why it matters | Fixed by |
| --- | --- | --- | --- |
| 1 | Passwords are stored as plain text in the browser ([store.ts](src/lib/demo/store.ts)) | Anyone at that computer can read them | Better Auth, which stores only scrambled (hashed) passwords |
| 2 | The signed-in user is just an id in local storage | Changing it signs you in as someone else | Session cookies that page scripts can't read |
| 3 | Permission checks run only in the browser ([gates.tsx](src/components/gates.tsx)) | Anyone can skip them | The same checks on the server |
| 4 | The functions that accept, decline and edit never check who owns the studio (`acceptBooking`, `declineBooking`, `updateListing`). Only the screens do | One person could change another's data | Ownership check on every change |
| 5 | Draft studios open for anyone with the link | Unfinished details and addresses leak | Show drafts to their owner only |
| 6 | The "return to this page" check on Login accepts `/\evil.example`, which browsers read as another website ([login-form.tsx](src/components/forms/login-form.tsx)) | A fake link could send people to a copycat site after login. Bug 2 in product.md hides this today, so **fix both together** | The safe check below |
| 7 | Double-booking checks run in one browser | Two people can confirm the same time | The server check below |
| 8 | The site sends no security headers | Less protection if something else goes wrong | The header list below |

**Already fine:** the `.env` file is ignored by git and empty, the code never inserts raw HTML, and `npm audit` found no known problems in the packages the site ships with.

## How sign-in will work

The brief asks for Better Auth with MongoDB, and a JWT stored in an HttpOnly cookie. A JWT is a small signed note saying who you are. HttpOnly means scripts on the page can't read it.

1. The person logs in with email and password, or with Google.
2. Better Auth sets two HttpOnly cookies:
   - `session_token` identifies the login. It can be cancelled at any time.
   - `session_data` holds the **JWT**, which lasts 5 minutes and is renewed automatically.
3. The browser sends both cookies with each request.
4. The server checks them before doing anything private. If nobody is signed in, it answers `401 Unauthorized`.

By default, Better Auth's main cookie is not a JWT. The `strategy: "jwt"` setting below adds the one the brief asks for.

```ts
// Server: auth.ts
export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL, // the public site address
  trustedOrigins: [process.env.BETTER_AUTH_URL!],
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false, // the brief sends new users to Login
    minPasswordLength: 6, // the brief's rule; the default is 8
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  session: {
    cookieCache: { enabled: true, strategy: "jwt", maxAge: 5 * 60 },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const password = String(ctx.body?.password ?? "");
      if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
        throw new APIError("BAD_REQUEST", {
          message: "Use at least one uppercase and one lowercase letter.",
        });
      }
    }),
  },
});
```

**Good to know**

- Show the password rules in the form too, but the server's check is the one that counts.
- With `autoSignIn: false`, registering an email that already exists looks like a success. This stops strangers finding out who has an account. Word the message to suit: "If this email is new, your account is ready. Please log in."
- In Express, connect Better Auth **before** `express.json()`, or its requests will fail.
- Email verification and password reset are left out because the brief says so. Add both before real customers use the site.

### Keep the site and server on one address

If the site is on Vercel and the server on Render, browsers see two different websites. Safari blocks login cookies in that setup, so people would appear logged out.

To avoid this, send `/api` through the site. Everything then shares one address:

```ts
// Client: next.config.ts
poweredByHeader: false,
async rewrites() {
  return [
    { source: "/api/:path*", destination: `${process.env.API_ORIGIN}/api/:path*` },
  ];
},
```

- Keep the default `SameSite=Lax` cookies. Don't change them to `None`.
- The server then doesn't need CORS. Never allow every origin together with cookies.
- In the Google console, use `https://<your-site>/api/auth/callback/google` as the redirect address.

### Return to the right page after login

Accept only pages on this site:

```ts
function safeNext(next: string | null, fallback = "/") {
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
```

## Who can do what

The server decides this on every request. Hiding a button is helpful, but it is not protection.

| Request | Who | Extra rules |
| --- | --- | --- |
| `GET /api/studios` | Everyone | Active studios only |
| `GET /api/studios/:id` | Everyone | Draft and archived: owner only |
| `GET /api/studios/mine` | Signed in | Own studios only |
| `GET /api/studios/:id/availability` | Everyone | Busy times only, never by whom. Draft and archived: owner only |
| `POST /api/studios` | Signed in | The owner is always the signed-in user |
| `PATCH /api/studios/:id` | Owner | Can't change the owner, rating or review count |
| `DELETE /api/studios/:id` | Owner | Blocked while there are upcoming confirmed bookings |
| `POST /api/bookings` | Signed in | Not your own studio. All booking rules checked |
| `GET /api/bookings/mine` | Signed in | Own bookings only. The exact address and the host's email appear once it is confirmed |
| `GET /api/bookings/requests` | Signed in | Only for studios you own |
| `PATCH /api/bookings/:id/confirm` or `/decline` | Host of that studio | Pending bookings only |
| `PATCH /api/bookings/:id/cancel` | Creator of that booking | Pending or confirmed only |
| `GET /api/bookings/:id/invoice` | Creator and host of that booking | Confirmed only. A PDF |
| `GET`, `PUT`, `DELETE /api/favorites` | Signed in | Own favourites only |
| `POST /api/uploads` | Signed in | Size and type limits |
| `POST /api/newsletter`, `/api/contact` | Everyone | Strict request limit |
| `GET /api/my-address` | Everyone | Only ever shows visitors their own address |

In Express, register `/api/studios/mine` before `/api/studios/:id`, or "mine" will be treated as an id.

**Three rules for every change**

1. **Take the user from the session, never from the request.** Ignore any `ownerId`, `email` or `creatorId` the browser sends.
2. **Put the owner in the database query itself:** `updateOne({ _id, ownerId: user.id }, …)`. If nothing matches, answer `404`.
3. **Work out prices on the server.** Use the studio's saved hourly rate, never a total from the browser.

```ts
// Server: used by every private route
export async function requireUser(req, res, next) {
  const isChange = !["GET", "HEAD"].includes(req.method);
  if (isChange && req.headers.origin !== process.env.BETTER_AUTH_URL) {
    return res.status(403).json({ error: "This request isn't allowed." });
  }
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
    // For changes, ask the database, so a cancelled login stops working at once.
    query: { disableCookieCache: isChange },
  });
  if (!session) return res.status(401).json({ error: "Please log in first." });
  req.user = session.user;
  next();
}
```

The `origin` check stops other websites from making changes using someone's login. Better Auth does this for its own routes, but not for yours.

| Answer | When |
| --- | --- |
| `400` | Something in the form is missing or wrong |
| `401` | Not signed in |
| `403` | The request came from another website |
| `404` | It doesn't exist, or it isn't yours |
| `409` | The time was just taken, or the booking can no longer be changed |
| `429` | Too many tries |

## Stopping double bookings

Checking first and saving afterwards isn't enough. Two hosts' clicks, or two open tabs, can both pass the check before either one saves. The check and the save must happen as one step, in a MongoDB transaction.

```ts
// Server: when a host confirms a booking
await client.withSession((session) =>
  session.withTransaction(async () => {
    const booking = await bookings.findOne(
      { _id, hostId: user.id, status: "pending" },
      { session },
    );
    if (!booking) throw new HttpError(404, "Booking request not found.");

    // Both requests must change this one record, so MongoDB runs them in turn.
    // Sending a request and deleting the studio change it too.
    await studios.updateOne(
      { _id: booking.studioId },
      { $inc: { bookingTurns: 1 } },
      { session },
    );

    const clash = await bookings.findOne(
      {
        _id: { $ne: booking._id },
        studioId: booking.studioId,
        date: booking.date,
        status: "confirmed",
        startMin: { $lt: booking.endMin },
        endMin: { $gt: booking.startMin },
      },
      { session },
    );
    if (clash) throw new HttpError(409, "This time slot is no longer available.");

    await bookings.updateOne(
      { _id: booking._id },
      { $set: { status: "confirmed" } },
      { session },
    );
  }),
);
```

- Run the same overlap check when a booking is first sent, as the brief asks, and answer `409` if it clashes.
- Transactions need a MongoDB replica set. Atlas clusters have one; a plain local MongoDB doesn't.
- Add an index on `studioId`, `date` and `status` to keep the check fast.
- Decide what counts as "today" and "already passed" using the studio's time zone (Dhaka for now), not the visitor's device.

## Checking what people send

Check every request on the server with a schema library such as Zod. Refuse unknown fields.

| Field | Rule |
| --- | --- |
| Name, studio title | 2 to 100 characters |
| Tagline | Up to 160 characters |
| Description | Up to 5,000 characters |
| Booking message | Up to 1,000 characters |
| Category, status, cancellation policy | Only values from the fixed lists |
| Hourly rate | Whole number, above 0, with a sensible maximum |
| Security deposit | Whole number, 0 or more |
| Capacity | 1 to 500 |
| Hours | Whole number, within the studio's minimum and maximum |
| Date and time | A real date and time, within opening hours |
| Photos | 1 to 10, from allowed hosts only |
| Any id | Must be a valid MongoDB id |

These limits are suggestions, apart from the booking rules in product.md. Requiring plain text and numbers also blocks MongoDB tricks, where someone sends `{"$ne": null}` in place of a value. Limit request size to about 100 KB, except for photo uploads.

React shows text safely by default. Keep it that way, and never use `dangerouslySetInnerHTML` for anything a user wrote.

## Photos

- Upload through the server, so the imgbb key never reaches the browser.
- Accept JPG, PNG and WebP. People can choose files up to 20 MB, and the site shrinks them before sending. The server accepts up to 4 MB, because Vercel refuses requests over 4.5 MB. It checks the file's real contents, not just its name.
- Shrinking also removes the location that phones save inside photos, which could give away a studio's private address.
- Studio and profile photos must come from the approved hosts in [images.ts](src/lib/images.ts), which the server checks too. Don't allow every host: a photo's owner could see visitors' IP addresses.

## Secrets

| Name | Where | Secret? |
| --- | --- | --- |
| `MONGODB_URI` | Server | Yes |
| `BETTER_AUTH_SECRET` | Server | Yes. Long and random |
| `BETTER_AUTH_URL` | Server | No. The public site address, with no slash at the end |
| `GOOGLE_CLIENT_ID` | Server | No |
| `GOOGLE_CLIENT_SECRET` | Server | Yes |
| `IMGBB_API_KEY` | Server | Yes |
| `API_ORIGIN` | Client, at build time | No. The server's address |
| `NEXT_PUBLIC_SITE_URL` | Client | No |

- Never put a secret in a name starting with `NEXT_PUBLIC_`. Those are sent to every visitor.
- Use different secrets on your computer and on the live site.
- If a secret is ever committed, replace it. Deleting the commit isn't enough.
- To share a list of names without values, use the `.env.example` file in each project. Git keeps that file and ignores the real `.env`.
- Give the MongoDB user access to this one database only, and limit which addresses can connect if your host allows it.

### The test login

The brief wants test credentials in the README, so that account is public. Make it an ordinary account with sample data only, use its password nowhere else, and expect strangers to log in and change things. Have a quick way to reset it.

## Limits and headers

**Request limits.** Passwords here can be short, so slowing down guessing matters. Login, register, bookings, new studios, uploads, contact and newsletter all have limits. Signed-in people are counted by account, everyone else by address. The server's README lists the numbers and explains `TRUST_PROXY`, which tells visitors apart on the live site.

**Headers for the site**

| Header | Value |
| --- | --- |
| `Strict-Transport-Security` | `max-age=31536000` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Content-Security-Policy` | Only this site, plus the approved image hosts. Include `frame-ancestors 'none'` |

Start the content policy in report-only mode, because a mistake can break pages. The site's pages are built in advance, so one-time script codes (nonces) won't work without giving that up. Use `helmet` for the server's own headers.

## Personal information

- Public studio pages show the host's name, never their email.
- Host and creator see each other's email only when they share a booking.
- Errors shown to people stay general. Details go to the server log, without passwords, cookies or tokens.
- The [privacy page](src/app/%28main%29/privacy/page.tsx) already makes promises: encrypted data, hashed passwords, access records, and removal within 90 days of closing an account. Build these or change the text before launch.
- Hosting, MongoDB, Google and the image host will all handle user data. Name them on the privacy page.

## Tests before launch

| Try this | Expected |
| --- | --- |
| Add a studio, delete a studio or send a booking while signed out | `401` each time |
| Change or delete someone else's studio | `404`, and nothing changes |
| Confirm a request for someone else's studio | `404` |
| Send a booking with a fake low total | The correct price is saved |
| Send a booking with someone else's `creatorId` | Saved under your own account, or refused |
| Confirm two overlapping requests at the same moment | One works, the other gets `409` |
| Book 10:00 to 12:00, then 12:00 to 14:00 | Both work |
| Book a time that has passed, or a closed day | `400` |
| Open a draft by its link while signed out | `404` |
| Register with `abcdef`, `ABCDEF` or `Abc` | Refused |
| Run `document.cookie` in the browser console | No login cookies shown |
| Log out, then reuse the old cookies to make a change | `401` |
| Open `/login?next=/\evil.example` and log in | Stays on StudioSpace |
| Log in and reload private pages in Safari | Still signed in |
| Search the built site for your secret values | Nothing found |

## Keeping it safe

- Run `npm audit` in both projects before each release.
- Turn on GitHub's Dependabot alerts and secret scanning.
- Back up the database before changing how data is stored.
- The site lists `hello@studiospace.app` for security problems. Make sure someone receives that mail, or change the address.
