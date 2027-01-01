# StudioSpace: design

How StudioSpace looks and behaves, so new screens match the ones already built.

- **Exact values** live in [globals.css](src/app/globals.css). If this document and that file disagree, the file is right.
- **Related documents:** [product.md](product.md) lists what the site must do.

## The feeling

A calm, printed-magazine look: warm paper, black ink and one bright signal colour. The photos of the studios bring the energy, so everything around them stays quiet.

1. **Photos first.** Large images, few decorations.
2. **One accent.** Orange marks the main action on a screen. If everything is orange, nothing stands out.
3. **Big headings, plain text.** Headings have character. Instructions stay short and simple.
4. **Honest states.** Always show whether something is pending, confirmed or unavailable, in words as well as colour.

## Logo

A hanging studio lamp, switched on, next to the name. It meets the brief's request for a studio spotlight icon on the left.

- Use the [Logo component](src/components/logo.tsx). Set its size with a text class such as `text-3xl`. The letters follow the theme by themselves.
- Keep it the same size in the header on every page.
- Only the glow is orange. Don't recolour the lamp or the letters.
- The full set (stamp, icons, PNG files) is in the `branding` folder next to this project.

## Colour

Like the studio by day and after hours: warm paper in the light theme, warm near-black in the dark one, never blue-black.

### Brand

These never change with the theme.

| Name | Value | Use |
| --- | --- | --- |
| Charcoal | `#111111` | Text on orange |
| Canvas cream | `#F7F4EE` | Buttons on dark and orange backgrounds |
| Signal orange | `#FF6B35` | Main buttons, small highlights |
| Sunshine | `#FFC533` | Rating stars |

Lavender `#7B61FF` and sage `#7E8B6E` are also defined. Keep them out of buttons and text.

### Colours by job

Every other colour is named by its job, so `bg-surface` or `text-muted` is right in both themes. Never use a fixed grey.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `page` | `#F7F4EE` | `#141412` | Page background |
| `surface` | `#FBFAF7` | `#1D1D1A` | Cards, inputs, dialogs |
| `quiet` | `#F0ECE4` | `#272723` | Quiet fills, image placeholders |
| `line` | `#E8E3D9` | `#3A3A34` | Card borders, dividers |
| `edge` | `#D8D4C9` | `#55554E` | Borders of buttons and chips |
| `field` | `#8A8980` | `#77776E` | Borders of inputs |
| `ink` | `#111111` | `#F7F4EE` | Headings, main text |
| `body` | `#55554E` | `#D8D4C9` | Body text |
| `muted` | `#6B6B62` | `#B8B5AA` | Secondary text, hints, icons |
| `faint` | `#96958C` | `#77776E` | Crossed-out days and times only |
| `link` | `#B8431A` | `#FF6B35` | Orange text |
| `strong`, `on-strong` | `#111111`, `#F7F4EE` | `#F7F4EE`, `#111111` | The selected day, dark buttons, initials |
| `night` | `#111111` | `#0C0C0B` | Sections that are dark in both themes |

Footer, "How booking works", the login side panel and the 404 page are dark in both themes. Give such a part the class `dark-section`, and everything inside it uses the dark values.

### Status

| Status | Light | Dark | Used for |
| --- | --- | --- | --- |
| Success | `#347652` on `#E8F2E9` | `#7FC79C` on `#1D3026` | Confirmed, Active, Available |
| Warning | `#8A5612` on `#FBF0D9` | `#E6B15C` on `#35290F` | Pending, Paused, Limited |
| Error | `#B84336` on `#F9E9E5` | `#F08A7C` on `#3A201B` | Declined, Archived, form errors |
| Info | `#426C8C` on `#E8F0F5` | `#8DB8D8` on `#1B2A36` | Neutral notices |
| Muted | `body` on `quiet` | `body` on `quiet` | Completed, Cancelled, Expired, Draft |

### Contrast

Normal text needs a contrast of at least 4.5 to 1, and large text and input borders at least 3 to 1 (WCAG AA). Every page passes in both themes.

Orange buttons use charcoal text, which is 6.7. Never put white text on orange, which is only 2.8.

### How the theme works

- The site starts with the visitor's device setting. Once they press the sun or moon button, it remembers their choice.
- `data-theme` on the `html` element decides the values, which are in [globals.css](src/app/globals.css).
- A tiny script in the page's head sets it before anything is drawn, so the wrong theme never flashes ([theme.ts](src/lib/theme.ts)).
- Check new parts in both themes, including their dialogs, menus and toasts.

## Type

| Font | Use |
| --- | --- |
| **Satoshi** (500, 700, 900) | Headings, prices, large numbers |
| **Instrument Sans** | Everything else |
| **Instrument Serif** italic | One emphasised word in the home page headline |

| Style | Phone | Larger screens | Details |
| --- | --- | --- | --- |
| Home headline | 52px | up to 104px | Satoshi 700, line height 0.98 |
| Page title (`h1`) | 48px | 60px | Satoshi 700, line height 1.02 |
| Section title (`h2`) | 36px | 48px | Satoshi 700, line height 1.05 |
| Section on a studio page (`h2`) | 30px | 30px | Satoshi 700 |
| Card title (`h3`) | 18px | 18px | Satoshi 700 |
| Body | 16px | 16 to 18px | Instrument Sans, relaxed line height |
| Small text | 14px | 14px | Card details, buttons |
| Form label | 13px | 13px | Medium weight |
| Eyebrow | 11px | 11px | Capitals, above section titles |

Keep paragraphs narrow, around 60 to 70 characters per line. Use [PageHeader and SectionHeading](src/components/section.tsx) instead of styling headings by hand.

## Layout

- **Page width:** up to 1440px, with side margins of 20px on phones, 32px on tablets and 64px on desktops. Use the `container-page` class.
- **Space between home sections:** 96px, 112px, then 128px as the screen grows.
- **Header:** 68px tall on phones, 80px on desktops. It stays at the top while scrolling.
- **Corners:** 6px for buttons and inputs, 10px for cards, 14px for panels, 20px for large features.
- **Shadows:** almost none. Cards use a border and gain a soft shadow on hover.

| Screen | Studio cards per row | Navigation |
| --- | --- | --- |
| Under 640px | 1 | Menu button |
| 640 to 1023px | 2 | Menu button |
| 1024 to 1279px | 2 | Full header |
| 1280px and up | 3 | Full header |

Check every new screen at 320px, 768px, 1024px and 1440px wide. Nothing should scroll sideways.

## Components

Reuse these before making something new. They live in [src/components](src/components/).

**Buttons** ([button.tsx](src/components/ui/button.tsx))

- **Primary**, orange with charcoal text: the one main action on a screen.
- **Secondary**, outlined: the alternative.
- **Dark**, charcoal: a strong action on an orange background or in a dialog.
- **Ghost**, no border: small actions such as Cancel.
- Heights are 40, 48 or 52px. Labels say what happens: "Send Booking Request", not "Submit".

**Form fields** ([input.tsx](src/components/ui/input.tsx)): label above, hint below. An error replaces the hint and the field turns red. Required fields have a star. Read-only fields, such as host name and email, use the greyed-out style.

**Studio card** ([studio-card.tsx](src/components/studio/studio-card.tsx)): a 4:5 photo, category label, heart button, name, rating, location, price and a full-width "View Details" button. All cards in a row have equal height, and the whole card can be clicked.

**Hero slider** ([hero.tsx](src/components/marketing/hero.tsx)): text on the left, photo on the right, and the previous, next and pause buttons on the photo. It doesn't move by itself when reduced motion is on.

**Theme button** ([theme-button.tsx](src/components/theme-button.tsx)): a sun or moon in the header, in the phone menu and on the login pages.

**Gallery** ([gallery.tsx](src/components/studio/gallery.tsx)): a large photo with previous, next and "2 of 5". Arrow keys and swiping work too.

**Photo upload** ([photo-upload.tsx](src/components/photo-upload.tsx)): a dashed box for a click or a dropped file. It says the accepted types and size first.

**Status badge** ([status.tsx](src/components/status.tsx)): always includes the word, never just a colour.

**Dialogs:** for booking, and to confirm anything that can't be undone. The title asks the question ("Delete this studio?"), the text says what will happen, and the buttons name the action. Never use the browser's own `alert` or `confirm`.

**Toasts** (Sonner, bottom right): short news after an action, such as "Booking request sent." Form mistakes belong next to the field, not in a toast.

**Empty states** ([empty-state.tsx](src/components/empty-state.tsx)): a friendly title, one sentence and a button that leads somewhere useful.

**Loading:** grey placeholder shapes that match the final layout. Buttons show what is happening ("Logging in...") and can't be pressed twice.

## Movement

- Sections fade up 16px over about half a second the first time they appear.
- Photos grow very slightly when hovered. Dialogs open in 200ms.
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
- Buttons and links are at least 40px tall on phones.

## How this meets the brief's design rules

| Rule | How |
| --- | --- |
| 1. Consistent headings | Shared heading styles |
| 2. Balanced, readable paragraphs | Narrow text, body colour at 6.8 contrast |
| 3. Uniform image sizes | Fixed shapes: 4:5 on cards, 16:10 in galleries |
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
