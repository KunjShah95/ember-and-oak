# Ember & Oak: Section Detail Specification

Purpose: every section is detailed and verified one at a time, to a specific written standard,
instead of broad strokes. Status key: DONE means detailed, screenshot verified on desktop and
mobile at 1440 by 950 and 390 by 844, and checked for keyboard, reduced motion, and console
errors. All section titles are center aligned (client instruction, December 2026). No em dashes
anywhere in copy or code (client instruction).

Global tokens (single source, `app/globals.css`):
- Colors: ivory #F6F1E7, parchment #FCF9F2, ink #221C16, charcoal #2E2820, muted #7C7466,
  line #DED3BF, terra #A84E28, terra dark #8F3F1E, espresso #211712, cream #EFE6D2, linen #E8B48C.
- Type: Fraunces (display, weights 300 to 500, italic accents in terra or linen),
  Manrope (body 16.5px, line height 1.65). Eyebrows 11.5px, letter spacing 0.24em, uppercase,
  flanked by 36px rules (20px under 640px wide, letter spacing 0.17em, 10px size).
- Section padding: clamp(84px, 10vw, 148px) vertical. Content width: min(1340px, 100% minus 56px),
  minus 40px under 880px. scroll-margin-top 84px on anchored sections.
- Motion: custom cubic-bezier(0.22, 0.61, 0.21, 1). Reveals fade up 26px over 0.85s once.
  Reduced motion disables particles, marquee, tilt, magnetic, and reveal offsets.
- Focus: 2px terra outline, 3px offset, everywhere. Skip link first in tab order.

## Section 1: Navigation and Hero. Status: DONE (detailed pass 1)

Navigation (`components/layout/Navbar.tsx`):
- Fixed header. Transparent with cream text over the hero. On scroll past 40px: ivory 96 percent
  background, ink text, hairline bottom border, backdrop blur, vertical padding shrinks 22px to 14px.
- Open mobile menu regression rule: header rises above the overlay (z 140), stays transparent with
  cream text, wordmark ampersand stays linen, so the toggle (which morphs to an X) always remains
  reachable. Verified by screenshot with the menu open.
- Wordmark: Fraunces 23px "Ember & Oak", ampersand italic (linen on dark, terra on ivory),
  sub-caption "Ahmedabad" 9.5px at 0.34em tracking, 75 percent opacity.
- Center links (desktop only, from 1024px): Our Story, Menu, Experience, Journal. 12px, 0.2em
  tracking, underline grows from 0 to 100 percent width. Active state tracks the section in view,
  including signature, seasonal, private dining, reservations, and visit (no underline shown
  for non-nav sections, never a stale one).
- Right cluster: Location link (hidden under 768px), Reservations outlined button (hidden under
  640px, where the mobile action bar takes over), hamburger under 1024px with animated X morph.
- Mobile menu: full screen espresso, serif links 2rem to 3rem with hairline separators and terra
  arrows, staggered rise (0.08s steps, 0.5s duration), Reserve button, hours and address footer.
  Body scroll locked while open. Links close the menu on tap.

Hero (`components/home/Hero.tsx`):
- Full viewport height (100svh), full bleed photograph, object position center 38 percent.
- Shade: espresso linear gradient, 88 percent at bottom, 63 percent at 40 percent, 32 percent at
  68 percent, 38 percent at top. Headline and supporting line also carry a soft espresso text
  shadow, so contrast holds over the brightest part of the photograph (the plate).
- Ember particles: canvas sparks, additive blending, depth by size and speed, count capped by
  area, paused when the hero leaves the viewport. Screenshot verified subtle, never noisy.
- Eyebrow centered with rules both sides: "Fire-led kitchen, VIP Road, Ahmedabad" (with middot
  separator), linen color on the photograph.
- H1 centered, Fraunces light, clamp(2.6rem, 11.5vw, 7.2rem), two deliberate lines:
  "Where fire" / "meets flavour." The word fire is italic linen. Lines rise 44px staggered.
- Supporting line: TextGenerateEffect word reveal (blur 6px to 0, 0.55s per word, 0.045s stagger,
  starting 0.65s), max width 520px, centered, 1.05rem to 1.35rem.
- Actions centered. Desktop: Reserve (terra solid, magnetic wrapper, drift factor 0.32 with spring)
  plus Explore Our Menu (ghost). Mobile under 640px: stacked full width buttons, 12px gap,
  each at least 50px tall. Verified at 390px, no clipped headline, no eyebrow overflow.
- Hero foot bar: blurred espresso strip, hairline top border, left "Near Eros Restaurant, VIP Road"
  and "Tue to Sun, Lunch and Dinner" with a 34px rule separator, right "Demonstration website"
  (hidden under 640px to avoid crowding).
- Scroll parallax: image translates 0 to 14 percent and content fades to 25 percent opacity across
  the hero exit. Disabled under reduced motion.
- Acceptance: 10 second test (what, where, open, book all visible without scrolling), no horizontal
  overflow at 390px, CTA targets at least 44px, canvas never blocks clicks (pointer-events none
  by being behind content and aria-hidden).

## Section 2: Marquee, Story, Manifesto. Status: DONE (detail pass 1)

- Marquee: 32 second linear loop, italic serif items, terra diamond separators, duplicated row
  for a seamless -50 percent loop, paused under reduced motion.
- Story: editorial split, main 4:5 fire photograph, inset chef photograph overlapping bottom right
  with 8px ivory border and soft shadow, caption under main image. Copy column: centered eyebrow
  and title, centered intro paragraphs, then left-aligned ruled list (fire, seasonal, hospitality)
  for readable scanning. Acceptance: inset never covers caption text at 390px, list rows align.
- Manifesto: scroll-linked word reveal, opacity 0.14 to 1 per word across the viewport pass,
  italic terra accent on "fire,", centered. Acceptance: fully legible when passage completes,
  plain text under reduced motion.

Detail pass findings: the story caption was hidden behind the inset photograph on mobile.
Fixed by reserving the inset height in the media wrapper padding (192px mobile, 256px from sm
up), so the caption always clears the overlapping chef photograph while the collage composition
stays intact. Marquee gained an edge fade mask and hover pause. Manifesto reveal floor raised
from 0.14 to 0.18 for mid-scroll legibility. Verified with desktop and mobile captures.

## Section 3: Signature Dishes. Status: DONE (detail pass 1)

- Asymmetric 12 column grid (7/5 offset/5/7), varied aspect ratios per dish, dotted price leaders
  only in the full menu, hover scale 1.035 over 1.1s, Spotlight glow, 3D tilt (max 5 degrees,
  spring), whole card opens the shared dialog, keyboard operable, "View dish" hint on hover only.

Detail pass findings: grid staircase verified on desktop (7/5 offset/5/7), mobile stacks cleanly
with two-line dish names. Tilt corners showed small background gaps at extreme angles; the media
plane is now scaled 1.02 inside the tilt wrapper. Dialog eyebrows in left-aligned contexts now use
the eyebrow-start modifier (leading rule only, no trailing rule); centered section eyebrows keep
both rules. Card interaction is a single button-role article with a focused outline around the
whole card; keyboard Enter and Space verified through the dialog open test.

## Section 4: Full Menu. Status: PENDING

- Filters (All, Small plates, From the fire, Mains, Desserts, Drinks) as underlined text tabs,
  live search across name, description, and dietary tags, count line with aria-live, animated
  list reflow, explicit empty state with reset, legend including Jain option. Prices in INR.
  Acceptance: filter and search each verified, empty state reachable via a nonsense query.

## Section 5: Experience (HeroParallax). Status: PENDING

- Two rows drifting opposite directions (plus/minus 36px), plane rotateX 12deg to 0 and scale
  1.05 to 1 across the section pass, 1200px perspective. Cards 450 by 270 desktop, 270 by 190
  mobile, edge bleed with overflow hidden. Evening service note card centered below.

## Section 6: Seasonal. Status: PENDING

- Espresso section. Centered title and intro in the copy column, ruled clickable dish rows with
  hover indent, Lens zoom photograph (180px lens, 1.8x, desktop only, hint label on hover),
  caption below. Acceptance: lens alignment matches cursor at corners, touch shows plain photo.

## Section 7: Private Dining. Status: PENDING

- Centered title block, three capacity columns (8 chef's counter, 18 oak room, 60 whole restaurant)
  separated by hairlines, per-guest demo pricing, WhatsApp enquiry with prefilled message plus
  reservation link. Stacks cleanly on mobile without side borders.

## Section 8: Reservations. Status: PENDING

- Two column: left centered title, intro, ruled facts (lunch, dinner, groups, closed Mondays),
  demo note. Right form card: date (min today, Mondays rejected with specific message), time
  optgroups lunch and dinner, guests 1 to 8, name, phone (10 to 13 digits), email regex,
  notes with 300 character counter. Inline errors with aria-invalid and describedby, summary
  focus target, 1s loading state, confirmation panel with reference code and an explicit
  demonstration disclaimer, "Make another request" reset. All states screenshot tested.

## Section 9: Testimonials and Journal. Status: IN PROGRESS (articles converted to dedicated pages)

Journal articles are real routes at /journal/[slug] (client instruction): centered title block,
byline meta, wide hero image, drop-cap body with pull quote, flame ornament end mark, WhatsApp,
X, email, and copy-link share actions, reading progress bar, related articles, and prev/next
navigation. The home index rows link to these pages; on desktop a framed photograph follows the
cursor between rows (hidden under reduced motion and on touch). Home journal grid at lg is two
columns (text and action) because thumbnails are replaced by the floating preview.

- Testimonials: three ruled quote columns, labelled sample content, no stars or invented counts.
- Journal: editorial rows with thumbnails (hidden under 640px), category, title button, excerpt,
  date and read time. Reader dialog: hero image, drop cap first paragraph, terra pull quote,
  remaining paragraphs. Escape and backdrop close, focus to close button, scroll lock.

## Section 10: Visit, Footer, Mobile Action Bar, Dialogs. Status: PENDING

- Visit: centered title, address block, hours table, contact rows including WhatsApp, directions
  (hover border gradient) and reserve actions, embedded map with sepia treatment and approximate
  location caption. Map query must resolve to VIP Road, Science City, Ahmedabad.
- Footer: espresso, wordmark, hover border reserve CTA, explore links, hours, contact, demo
  copyright line, Srijan Studio credit. Extra bottom padding on mobile clears the action bar.
- Mobile action bar (under 768px): Reserve, Call, WhatsApp, Directions. Safe-area inset padding.
  Never covers dialog controls (dialogs are z 150, bar is z 90).
- Dish dialog: image when available, category eyebrow, name, price, description, dietary and
  good-to-know facts, reserve link that closes the dialog. Article dialog as Section 9.

Verification method per section: production build, CDP screenshots at 1440 by 950 and 390 by 844
with real scroll and waits, interaction checks (open menu, open dialog, submit invalid form),
reduced motion pass, and a grep confirming zero em dashes in app, components, and lib.
