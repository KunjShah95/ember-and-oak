# Ember & Oak: Srijan Studio Showcase

A premium, realistic restaurant website for a fictional fire-led restaurant on **VIP Road, near
Sela, near Eros Restaurant, Ahmedabad**. Built as a demonstration project by **Srijan Studio** to
show restaurant owners what a serious, commissioned website feels like.

> All brand, address, contact, menu, testimonial and article content is fictional demonstration
> content. The reservation form records requests in the browser only. No real booking is made.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript (strict)**
- **Motion** (`motion/react`, the framer-motion successor): reveals, hero choreography,
  animated menu filtering, dialog transitions, mobile-menu stagger
- **Aceternity UI patterns** (implemented in `components/ui/`):
  - `Spotlight`: cursor-tracked warm glow on signature dishes
  - `HoverBorderGradient`: travelling terracotta border on primary CTAs
  - `TextGenerateEffect`: word-by-word blur reveal in the hero
  - `HeroParallax`: scroll parallax gallery with a slight 3D plane for the Experience section
  - `Lens`, `TiltCard`, `Magnetic`, `TextReveal`: image zoom lens, 3D tilt dish cards, magnetic
    CTA, and scroll-linked word reveal, plus a `Marquee` ticker and canvas ember particles in the hero
- **Tailwind CSS v4** design tokens (warm ivory, charcoal, burnt terracotta, espresso)
- **Fraunces** editorial serif + **Manrope** sans via `next/font`
- **Lucide** icons, `next/image` with Unsplash photography

## Research and pitch playbook

`docs/restaurant-website-trends-and-pitch-playbook.md` documents the market research behind this
build: 2026 restaurant website trends, famous Indian restaurant sites (Indian Accent, Bombay
Canteen, Masala Library), an audit of Ahmedabad competitors near VIP Road, Shela and Club O7,
Sindhu Bhavan Road and South Bopal, India pricing benchmarks, and walk-in and WhatsApp outreach
scripts for pitching restaurant website work.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
```

## What's inside

| Section | Notes |
|---|---|
| Navigation | Transparent over hero → solid on scroll, active-section highlighting, full-screen mobile menu |
| Hero | Charred-corn photo, masked headline, 100% vegetarian eyebrow, live "Tonight" card (IST open/closed, fire dish opens dialog, Call/WhatsApp), info rail, grain + ember glow |
| Our Story | Editorial split with overlapping inset photo |
| Signature dishes | Asymmetric grid, Spotlight hover, click → detail dialog |
| Full menu | Category filter + search, animated list, empty state, dietary legend, detail dialog |
| Experience | Aceternity-style parallax: 12 veg photos in two edge-to-edge rows, row one glides right and row two left on scroll (spring-smoothed), hover lift + captions |
| Seasonal menu | Espresso section, market photo, clickable specials |
| Private dining | Capacities with WhatsApp enquiry, following the Indian Accent pattern |
| Mobile action bar | Reserve, Call, WhatsApp, and Directions pinned on phones |
| Reservations | Date/time/guests/name/email/phone/requests: inline validation, Monday-closed rule, loading + confirmation states, clearly labelled demo |
| Testimonials | Restrained quotes, explicitly sample/demo content, no invented ratings |
| Journal | Index with cursor-following photo previews, linking to dedicated article pages at `/journal/[slug]` with reading progress, share actions, related stories, and prev/next navigation |
| Location | VIP Road address near Eros Restaurant, hours, demo contacts, embedded Google Map + directions |
| Footer | Quiet espresso footer with hours, contact, reserve CTA |

## Accessibility & performance

- Semantic landmarks, single `h1`, logical heading order, skip link, visible focus states
- Dialogs: Escape/backdrop close, focus moved to close button, scroll lock, `aria-modal`
- `prefers-reduced-motion` respected (Motion `useReducedMotion` + CSS guard)
- `next/image` optimisation, lazy-loaded below-fold imagery, priority hero image
- SEO + Open Graph metadata and Restaurant JSON-LD in `app/layout.tsx`

## Project structure

```
app/                layout (fonts, metadata, JSON-LD), page, globals (Tailwind v4 theme)
components/
  ui/               Aceternity-style: Spotlight, HoverBorderGradient, TextGenerateEffect, HeroParallax, Lens, TiltCard, Magnetic, TextReveal, Marquee, EmberParticles, RotatingBadge, EmberBurst, BentoGrid, Reveal
  dishes/           DishDialog + context (shared dish detail modal)
  layout/           Navbar, Footer
  home/             Hero, Story, Signature, MenuSection, Experience, Seasonal, Reservations, Testimonials, Journal, Visit
lib/                data.ts (menu, articles, testimonials), utils.ts (cn, INR formatter)
```
