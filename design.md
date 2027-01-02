# StudioSpace: design

How StudioSpace looks and behaves, so new screens match the ones already built.

- **Exact values** live in [globals.css](src/app/globals.css). If this document and that file disagree, the file is right.
- **Related documents:** [product.md](product.md) lists what the site must do.

## The feeling

A studio by day: warm paper, black ink, and on a few pages the lamp from the logo hanging in the room. The photos of the studios bring the colour, so everything around them stays quiet.

1. **Photos first.** Large images, few decorations.
2. **One light.** Orange is for the lamp and the one main button in an area. If everything is orange, nothing stands out.
3. **Big headings, plain text.** Headings have character. Instructions stay short and simple.
4. **Honest states.** Always show whether something is pending, confirmed or unavailable, in words as well as with a colour.

## The lamp

The lamp belongs to the logo, so it is rare. Use the [Lamp component](src/components/lamp.tsx) only for these large scenes:

| Scene | Lamp |
| --- | --- |
| Top of the home page | Lit, over the headline and the search. Smaller on phones, so the search fits on the first screen |
| "List your space" band on the home page | Large, in black and cream on the orange |
| Top of the About page | A real switch. Lit, over the title and all five studio set-ups |
| Login pages and the 404 page | A real switch ([room.tsx](src/components/room.tsx)). Lit on the login pages, off on the 404 |
| Dashboard | Lit over the next booking. With nothing coming up, off and a switch |
| Error page and a studio that is gone | Off, above the message ([dark-room.tsx](src/components/dark-room.tsx)) |

Never use it as a small mark: not in tabs, menus, badges, cards, lists or empty states, and not for the steps of a process. Before adding a new scene, take one away.

### The rooms

On the Dashboard, the lamp hangs over a line drawing that fits the studio you booked ([studio-drawing.tsx](src/components/account/studio-drawing.tsx)). The top of the About page shows the first five below side by side, in one wide room ([studio-floor.tsx](src/components/about/studio-floor.tsx)).

| Studio type | In the room |
| --- | --- |
| Podcast | A microphone on an arm, headphones, a stool |
| Photography | A camera on a tripod, a paper backdrop, a vase on a stool |
| Film | A film light, a director's chair with a clapperboard |
| Music | A guitar and an amplifier |
| Art | A canvas on an easel, a vase on a stool |
| Any other, or a studio that was removed | A chair and a vase, as on the login pages |

Draw new ones with the same thin lines and no colour. Only the lamp glows. Screen readers skip the drawing, because the words beside it say everything.

## Logo

A hanging studio lamp, switched on, next to the name. It meets the brief's request for a studio spotlight icon on the left.

- Use the [Logo component](src/components/logo.tsx). Set its size with a text class such as `text-3xl`. The letters follow the theme by themselves.
- Keep it the same size in the header on every page.
- Only the glow is orange. Don't recolour the lamp or the letters.
- The round stamp sits on the printed photos on the home page, and nowhere else.
- The full set (stamp, icons, PNG files) is in the `branding` folder next to this project.

## Colour

Like the studio by day and after hours: warm paper in the light theme, warm near-black in the dark one, never blue-black.

### Brand

These never change with the theme.

| Name | Value | Use |
| --- | --- | --- |
| Charcoal | `#111111` | Text on orange |
| Canvas cream | `#F7F4EE` | Buttons on dark backgrounds and photos |
| Signal orange | `#FF6B35` | The glow of the lamp, main buttons, the "list your space" band |
| Sunshine | `#FFC533` | Rating stars |

### Colours by job

Every other colour is named by its job, so `bg-surface` or `text-muted` is right in both themes. Never use a fixed grey.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `page` | `#F7F4EE` | `#141412` | Page background |
| `surface` | `#FBFAF7` | `#1D1D1A` | Cards, inputs, dialogs |
| `quiet` | `#F0ECE4` | `#272723` | Quiet fills, image placeholders |
| `line` | `#E8E3D9` | `#3A3A34` | Card borders, dividers |
| `edge` | `#D8D4C9` | `#55554E` | The lamp when it is off, lines between rows |
| `field` | `#8A8980` | `#77776E` | Borders of inputs, buttons and chips |
| `room` | `#F0ECE4` | `#0C0C0B` | The wall behind the big lamp |
| `beam` | `#FBFAF7` | `#272723` | The light it throws |
| `lit` | `#FBFAF7` | `#33332E` | The same light on a `quiet` panel |
| `ink` | `#111111` | `#F7F4EE` | Headings, main text |
| `body` | `#55554E` | `#D8D4C9` | Body text |
| `muted` | `#6B6B62` | `#B8B5AA` | Secondary text, hints, icons |
| `faint` | `#96958C` | `#77776E` | Crossed-out days and times only |
| `strong`, `on-strong` | `#111111`, `#F7F4EE` | `#F7F4EE`, `#111111` | The selected day, dark buttons, initials |
| `night` | `#111111` | `#0C0C0B` | Sections that are dark in both themes |

The footer, the category band on the home page, the numbers on the About page and the 404 page are dark in both themes. Give such a part the class `dark-section`, and everything inside it uses the dark values.

### Status

Booking and studio badges:

| Badge | Looks like |
| --- | --- |
| Confirmed, Active | A check mark and the word, in the success colours |
| Pending, Paused | A small clock and the word, with an outline |
| Completed, Cancelled, Expired, Draft, Archived | The word on `quiet` |
| Declined | The word in the error colours |

Messages use these colours:

| Status | Light | Dark | Used for |
| --- | --- | --- | --- |
| Success | `#347652` on `#E8F2E9` | `#7FC79C` on `#1D3026` | Badges, toasts, a message that was sent, switches that are on |
| Warning | `#8A5612` | `#E6B15C` | A requested time that is already taken |
| Error | `#B84336` on `#F9E9E5` | `#F08A7C` on `#3A201B` | Form errors |
| Info | `#426C8C` on `#E8F0F5` | `#8DB8D8` on `#1B2A36` | Neutral notices |

### Contrast

Normal text needs a contrast of at least 4.5 to 1, and large text and input borders at least 3 to 1 (WCAG AA). Every page passes in both themes.

Never use orange for text. Orange buttons use charcoal text, which is 6.7. Never put white text on orange, which is only 2.8.

### How the theme works

- The site starts with the visitor's device setting. Once they press the sun or moon button, it remembers their choice.
- `data-theme` on the `html` element decides the values, which are in [globals.css](src/app/globals.css).
- A tiny script in the page's head sets it before anything is drawn, so the wrong theme never flashes ([theme.ts](src/lib/theme.ts)).
- Check new parts in both themes, including their dialogs, menus and toasts.

## Type

| Font | Use |
| --- | --- |
| **Satoshi** (500, 700, 900) | Headings, prices, large numbers, tabs |
| **Instrument Sans** | Everything else |

| Style | Class | Phone | Larger screens |
| --- | --- | --- | --- |
| Home headline | `type-hero` | 44px | up to 80px |
| Page title (`h1`) | `type-page` | 40px | up to 64px |
| Section title (`h2`) | `type-section` | 34px | up to 48px |
| Account page title (`h1`) | `type-account` | 30px | up to 40px |
| Smaller section title | `type-block` | 28px | 28px |
| Card title (`h3`), prices | `type-card` | 21px | 21px |
| Body | | 16px | 16 to 18px |
| Small text, labels, buttons | | 15px | 15px |
| Smallest text | | 13px | 13px |

- Use [PageHeader, AccountHeader and SectionHeading](src/components/section.tsx) instead of styling headings by hand.
- No small labels above titles, and no words in capitals.
- Keep paragraphs narrow, around 60 to 70 characters per line.

## Layout

- **Page width:** up to 1440px, with side margins of 20px on phones, 32px on tablets and 64px on desktops. Use the `container-page` class.
- **Space between home sections:** 96px, 112px, then 128px as the screen grows.
- **Header:** 68px tall on phones, 80px on desktops. It stays at the top while scrolling.
- **Account pages:** the menu is a 224px column beside the page from 1280px, and a row above it on smaller screens. Their titles are smaller, because people come for the list below.
- **Corners:** 6px for buttons and inputs, 10px for cards, 14px for panels, 20px for large features.
- **Shadows:** almost none. Only panels you work in, such as search and booking, have a soft one.

| Screen | Studio cards per row | Navigation |
| --- | --- | --- |
| Under 640px | 1 | Menu button |
| 640 to 1023px | 2 | Menu button |
| 1024px and up | 3 | Full header |

Check every new screen at 320px, 768px, 1024px and 1440px wide. Nothing should scroll sideways.

## Components

Reuse these before making something new. They live in [src/components](src/components/).

**Buttons** ([button.tsx](src/components/ui/button.tsx))

- **Primary**, orange with charcoal text: the one main action in an area. Never repeat it in a list.
- **Secondary**, outlined: the alternative.
- **Dark**, charcoal: the main action in each row of a list, and in dialogs.
- **Ghost**, no border: small actions such as Cancel.
- Heights are 44, 48 or 54px. Labels say what happens: "Send Booking Request", not "Submit".

**Form fields** ([input.tsx](src/components/ui/input.tsx)): label above, hint below. An error replaces the hint and the field turns red. Required fields have a star. Read-only fields, such as host name and email, use the greyed-out style.

**Studio card** ([studio-card.tsx](src/components/studio/studio-card.tsx)): a 4:5 photo with a heart button, then name, rating, category, location, price, the availability in words, and a full-width "View Details" button. It has no box around it. All cards in a row have equal height, and the whole card can be clicked.

**Home hero** ([hero.tsx](src/components/marketing/hero.tsx)): the lamp hangs from the header and lights the headline and the search, with a strip of photos below. On phones the search is one field for the area and a row of studio types, each one tap away from its studios. The date is in the filters there, and the sentence under the headline is left out.

**Photo prints** ([photo-prints.tsx](src/components/marketing/photo-prints.tsx)): three printed photos of studios, lying on the page next to "More than four walls", with the stamp on the corner. No box or colour behind them. The paper stays white in the dark theme. The photos are warm and woody, show three kinds of studio, have no people in them, and are saved in the project.

**About page** ([page.tsx](src/app/(main)/about/page.tsx)): full-width bands like the home page: beige top, cream, beige, black, cream and one orange band at the end. Titles are on the left and their words on the right. The drawing at the top shows two studio set-ups on phones, three on tablets and five on computers.

**Steps** ([steps.tsx](src/components/marketing/steps.tsx)): a line, a large number, a title and a sentence for each step. Only for things that happen in that order.

**Selected tab, page or category:** bold text with a thin line under it. Use the `line-mark` class. In the account menu beside the page, the current one has a quiet background instead.

**Login pages** ([layout.tsx](src/app/(auth)/layout.tsx)): the room from the 404 page with the lamp on, set up for a shoot. The form is the paper backdrop.

**Booking panel** ([booking-panel.tsx](src/components/booking/booking-panel.tsx)): price, calendar, start times, hours, total and "Book Workspace Now". It stays beside the page on desktops.

**Booking bar** ([booking-bar.tsx](src/components/booking/booking-bar.tsx)): replaces the panel on phones and tablets. The price, the next free day and "Book Workspace Now" stay at the bottom of the screen, and the button opens a sheet with three steps: pick a time, last step, request sent. A guest logs in on the last step, and that sends the request too, so nobody has to leave the studio. Making an account or using Google does leave it, and leads back to the last step with the time still chosen. Messages from the site appear above the bar.

**Filters** ([studios-browser.tsx](src/components/studio/studios-browser.tsx)): a panel in the page from 640px. On phones a sheet, with "Reset" and "Show 12 Studios" always in view. The number changes with every choice.

**Account menu** ([account-nav.tsx](src/components/layout/account-nav.tsx)): on the Dashboard, My Bookings, Booking Requests, My Studio Listings, Favorites and My Profile. It shows how many requests are waiting. On phones the names are shorter and the row scrolls to the current page. New account pages go in the [(account) folder](src/app/(main)/(account)/) and get it by themselves.

**Next booking** ([next-booking.tsx](src/components/account/next-booking.tsx)): the day and time in large type, the studio, and its room. The small photo opens the whole one. On phones and tablets there is no space for the room, so it is left out.

**Filter buttons** ([filter-pills.tsx](src/components/filter-pills.tsx)): choose which part of a list to show, each with its count. The choice is kept in the address ([address.ts](src/lib/address.ts)), so links, reloading and the back button work.

**Booking rows** ([bookings-content.tsx](src/components/account/bookings-content.tsx)): the day as a block, the photo, then the place and time. Rows are split by lines, without boxes. Host, price and message are under "Details", one booking at a time.

**Request rows** ([request-row.tsx](src/components/host/request-row.tsx)): who asks, when, their message and the price, with "Confirm" and "Decline". A warning names the booking that is in the way. An answered request stays where it was and says what happened ([request-answer.tsx](src/components/host/request-answer.tsx)), so the list doesn't jump.

**Theme button** ([theme-button.tsx](src/components/theme-button.tsx)): a sun or moon in the header, in the phone menu and on the login pages.

**Gallery** ([gallery.tsx](src/components/studio/gallery.tsx)): a large photo with previous, next and "2 of 5", and the next two photos beside it. Arrow keys and swiping work too.

**Photo upload** ([photo-upload.tsx](src/components/photo-upload.tsx)): a dashed box for a click or a dropped file. It says the accepted types and size first.

**Status badge** ([status.tsx](src/components/status.tsx)): always includes the word, never just an icon or a colour.

**Sheets** ([sheet.tsx](src/components/ui/sheet.tsx)): slide up from the bottom on phones, for a task that belongs to the page behind it. The title and the main button stay in place and the rest scrolls. Only one sheet at a time: a next step changes what is in it.

**Dialogs:** for booking on desktops, and to confirm anything that can't be undone. The title asks the question ("Delete this studio?"), the text says what will happen, and the buttons name the action. Never use the browser's own `alert` or `confirm`.

**Toasts** (Sonner, bottom right): short news after an action, such as "Booking request sent." Form mistakes belong next to the field, not in a toast.

**Empty states** ([empty-state.tsx](src/components/empty-state.tsx)): no picture, only a friendly title, one sentence and a button that leads somewhere useful.

**Loading:** grey placeholder shapes that match the final layout. Buttons show what is happening ("Logging in...") and can't be pressed twice.

## Movement

- The big lamp switches on once, just after the page opens.
- Sections fade up 16px over about half a second the first time they appear.
- Photos grow very slightly when hovered. Dialogs open in 200ms, and sheets slide up in 260ms.
- All of this turns off when the visitor's device asks for reduced motion. New animation must do the same.

## Words

- Write like a helpful person: short sentences, everyday words, no jargon.
- Use the same name for the same thing everywhere. It is always a "studio", a "booking request" and a "host".
- Errors say what went wrong and what to do next: "This time slot is no longer available. Pick another time."
- Never use placeholder text such as lorem ipsum.

## Accessibility

- Everything works with a keyboard, and the focus outline is always visible.
- Every photo has a description. Decorative icons are hidden from screen readers.
- Every field has a label, and icon buttons have a spoken name.
- Colour is never the only signal.
- Buttons are at least 44px tall. Days and filter chips are 40px.

## How this meets the brief's design rules

| Rule | How |
| --- | --- |
| 1. Consistent headings | Shared heading styles |
| 2. Balanced, readable paragraphs | Narrow text, body colour at 6.8 contrast |
| 3. Uniform image sizes | Fixed shapes: 4:5 on cards, one height for a whole gallery |
| 4. Same button style everywhere | One Button component |
| 5. Good spacing and alignment | One page width and fixed section spacing |
| 6. Same logo style and size in the navbar | One Logo component in one shared header |
| 7. Grid with equal images | Studio and category grids |
| 8. Equal cards | Full-height cards in every row |
| 9. New X logo | Done, in the footer |
| 10. Responsive | 1, 2 or 3 columns, in both themes |

## Before calling a screen done

- [ ] Uses the shared components and colours
- [ ] Has one clear main action
- [ ] Has loading, empty and error states
- [ ] Works at 320, 768, 1024 and 1440px
- [ ] Works with the keyboard only
- [ ] Looks right in light and dark
