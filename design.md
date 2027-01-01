# StudioSpace: design

How StudioSpace looks and behaves, so new screens match the ones already built.

- **Parts marked "To build"** are in the brief but not on the site yet. Their designs here are proposals.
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

- Use the [Logo component](src/components/logo.tsx). Set its size with a text class such as `text-3xl`, and add `dark` on dark backgrounds.
- Keep it the same size in the header on every page.
- Only the glow is orange. Don't recolour the lamp or the letters.
- The full set (stamp, icons, PNG files) is in the `branding` folder next to this project.

## Colour

### Brand

| Name | Value | Use |
| --- | --- | --- |
| Charcoal | `#111111` | Text, dark sections |
| Canvas cream | `#F7F4EE` | Page background, text on dark sections |
| Signal orange | `#FF6B35` | Main buttons, small highlights |
| Sunshine | `#FFC533` | Rating stars |

Lavender `#7B61FF` and sage `#7E8B6E` are also defined. Keep them out of buttons and text.

### Warm neutrals

| Token | Value | Use |
| --- | --- | --- |
| `neutral-50` | `#FBFAF7` | Cards, inputs, dialogs |
| `neutral-100` | `#F0ECE4` | Quiet fills, image placeholders |
| `neutral-200` | `#E8E3D9` | Card borders, dividers |
| `neutral-300` | `#D8D4C9` | Input borders |
| `neutral-500` | `#96958C` | Icons and decoration only. Too pale for text on cream |
| `neutral-600` | `#77776E` | Secondary text (see the fix below) |
| `neutral-700` | `#55554E` | Body text |
| `neutral-950` | `#111111` | Headings, main text |

### Status

| Status | Text | Background | Used for |
| --- | --- | --- | --- |
| Success | `#367A55` | `#E8F2E9` | Confirmed, Active, Available |
| Warning | `#A66A17` | `#FBF0D9` | Pending, Paused, Limited |
| Error | `#B84336` | `#F9E9E5` | Declined, Archived, form errors |
| Info | `#426C8C` | `#E8F0F5` | Neutral notices |
| Muted | `#55554E` | `#F0ECE4` | Completed, Cancelled, Expired, Draft |

### Contrast fixes needed

Normal text needs a contrast of at least 4.5 to 1, and input borders at least 3 to 1 (WCAG AA). Most of the palette passes. These don't:

| Where | Now | Change to | After |
| --- | --- | --- | --- |
| Secondary text on cream | `#77776E`, 4.1 | `#6B6B62` | 4.9 |
| Hints and small notes using `neutral-500` | `#96958C`, 2.7 | Use the new secondary text colour | 4.9 |
| Orange text links on cream, such as the demo login link | `#FF6B35`, 2.6 | `#B8431A`, for text only | 5.0 |
| Pending and Paused badges | `#A66A17`, 4.0 | `#8A5612` | 5.4 |
| Input borders | `#D8D4C9`, 1.4 | `#8A8980` | 3.4 |

Orange buttons are fine as they are: charcoal on orange is 6.7. Never put white text on orange, which is only 2.8.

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

The closing "Your next idea needs a place." title is 60px, while every other section title is 48px. Set it to 48px so all section titles match, as the brief asks.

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

**Studio card** ([studio-card.tsx](src/components/studio/studio-card.tsx)): a 4:5 photo, category label, heart button, name, rating, location and price. All cards in a row have equal height.

**Status badge** ([status.tsx](src/components/status.tsx)): always includes the word, never just a colour.

**Dialogs:** for booking, and to confirm anything that can't be undone. The title asks the question ("Delete this studio?"), the text says what will happen, and the buttons name the action. Never use the browser's own `alert` or `confirm`.

**Toasts** (Sonner, bottom right): short news after an action, such as "Booking request sent." Form mistakes belong next to the field, not in a toast.

**Empty states** ([empty-state.tsx](src/components/empty-state.tsx)): a friendly title, one sentence and a button that leads somewhere useful.

**Loading:** grey placeholder shapes that match the final layout. Buttons show what is happening ("Logging in...") and can't be pressed twice.

## Movement

- Sections fade up 16px over about half a second the first time they appear.
- Photos grow very slightly when hovered. Dialogs open in 200ms.
- All of this turns off when the visitor's device asks for reduced motion. New animation must do the same.

## To build

**Hero slider.** At least 3 slides using Swiper, one each for photography, podcast and music. Keep the current layout: text on the left, photo on the right. Each slide has a headline, one sentence and the two buttons from the brief, "Explore Studios" and "Host Your Space". The brief links both to `/studios`. Add previous, next and pause buttons, and don't autoplay when reduced motion is on.

**Featured studios.** 6 cards, 3 per row on desktop and 2 on tablet, instead of the current row of 4.

**"View Details" on cards.** A full-width secondary button at the bottom of every card, lined up across the row. The rest of the card stays clickable.

**Host Guarantee & Creator Support.** Four equal boxes in the style of "Made for creators": liability protection, verified profiles, equipment safety, host support. Only promise what StudioSpace really offers (see decision 9 in [product.md](product.md)).

**Footer.** Add a "Popular categories" column with the 5 categories, a one-line newsletter box, and social icons. Use the new X logo, never the Twitter bird. Lucide, the icon set used here, may not include current brand logos, so add the X logo as an SVG.

**Avatar menu.** Start with the photo, name and email, then Dashboard, Add New Studio, My Studio Listings, My Bookings and Log out.

**Dashboard.** Three number boxes (active studios, requests waiting, upcoming bookings), then the next few bookings. Use the existing card style.

**Studio gallery.** Add previous and next buttons and a "2 of 5" counter to the large photo. Support arrow keys and swiping.

**404 page.** A simple line drawing of an empty studio with the brand lamp switched off. The button says "Return to Home".

**Photo upload.** A dashed box that accepts a click or a dropped file, with a preview, progress and a clear error. Say the accepted types and size before the person chooses a file.

**Theme button.** A sun and moon button in the header, and in the phone menu.

### Dark theme

Like the studio after hours: warm near-black, never blue-black. Orange stays the same.

| Role | Light | Dark |
| --- | --- | --- |
| Page background | `#F7F4EE` | `#141412` |
| Cards, inputs, dialogs | `#FBFAF7` | `#1D1D1A` |
| Quiet fills | `#F0ECE4` | `#272723` |
| Card borders | `#E8E3D9` | `#3A3A34` |
| Input borders | `#8A8980` | `#77776E` |
| Main text | `#111111` | `#F7F4EE` |
| Body text | `#55554E` | `#D8D4C9` |
| Secondary text | `#6B6B62` | `#B8B5AA` |
| Orange text links | `#B8431A` | `#FF6B35` |
| Success text and background | `#367A55` on `#E8F2E9` | `#7FC79C` on `#1D3026` |
| Warning text and background | `#8A5612` on `#FBF0D9` | `#E6B15C` on `#35290F` |
| Error text and background | `#B84336` on `#F9E9E5` | `#F08A7C` on `#3A201B` |
| Info text and background | `#426C8C` on `#E8F0F5` | `#8DB8D8` on `#1B2A36` |

Every dark text colour above has a contrast of at least 4.5 on its background.

**How to build it**

1. Name colours by role, such as `surface`, `text` and `border`. Today `neutral-950` is used for both text and dark backgrounds, so simply swapping the palette would make some text disappear.
2. Set `data-theme` on the `html` element and change the role colours there.
3. Start with the visitor's device setting. Once they press the button, remember their choice.
4. Apply the saved theme in a tiny script before the page appears, so it never flashes the wrong colour.
5. Sections that are already dark (footer, "From idea to creation", login side panel) stay dark in both themes.
6. Check both themes on every page, including dialogs, toasts, menus and the calendar.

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
| 1. Consistent headings | Shared heading styles. One title to fix, noted under Type |
| 2. Balanced, readable paragraphs | Narrow text, body colour at 6.8 contrast |
| 3. Uniform image sizes | Fixed shapes: 4:5 on cards, 16:10 in galleries |
| 4. Same button style everywhere | One Button component |
| 5. Good spacing and alignment | One page width and fixed section spacing |
| 6. Same logo style and size in the navbar | One Logo component in one shared header |
| 7. Grid with equal images | Studio and category grids |
| 8. Equal cards | Full-height cards in every row |
| 9. New X logo | To build, with the footer |
| 10. Responsive | 1, 2 or 3 columns. Dark theme and new parts still need checking |

## Before calling a screen done

- [ ] Uses the shared components and colours
- [ ] Has one clear main action
- [ ] Has loading, empty and error states
- [ ] Works at 320, 768, 1024 and 1440px
- [ ] Works with the keyboard only
- [ ] Looks right in light and dark
