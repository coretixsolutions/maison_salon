# Architecture — MAISON SALON

## Stack

| Layer | Choice | Version | Why |
|---|---|---|---|
| Framework | Next.js App Router | 16.5.3 | Project-local `nextjs` skill; server components for static content, client components only where interaction needs them. |
| Language | TypeScript (strict) | ^5 | Type-safe demo data model. |
| Styling | Tailwind CSS | 4.3.3 | Token-first design system through `@theme` in `globals.css`. |
| UI motion | Motion (`motion/react`) | ^15 | Interface interactions, following `motion-foundations` and `motion-patterns`. |
| Scroll choreography | GSAP + ScrollTrigger | 3.15 | Cinematic timelines, following `gsap-scrolltrigger` (later phases). |
| 3D | Three.js + React Three Fiber + Drei | 0.188 / 9.8 / 10.7 | Used only in the 3D gallery. |
| Icons | Lucide React | ^1.96 | One icon family only. |
| Charts | Recharts | ^3.11 | Dashboard analytics. |
| Validation | Manual validation; Zod available | ^4 | No paid services. |
| Unit tests | Vitest + Testing Library + jsdom | ^5.1 | Booking rules and component behaviour. |
| E2E + a11y | Playwright + @axe-core/playwright | ^1.66 / ^4.14 | Real browser checks, screenshots, axe scans. |

Environment: Windows, Git Bash, Node v24.19.0, npm 11.17.0, Python 3.11.9, no Git repository yet.

Dependency notes:
- `@types/node` was raised from `^20` to `^24` because `vitest@5` needs Node types `>=22`.
- `create-next-app` refused the project folder name (capitals and space). Scaffold was generated in a temp folder as `maison-salon-app` and copied in.

## Next.js 16 conventions used

- `cacheComponents: true` (scaffold default) rejects unstable values during prerender: `new Date()`, `crypto.randomUUID()` in a client component, and `params` access outside `<Suspense>`.
  - The demo store renders a deterministic seed anchor first, then applies real dates after mount in a timer callback.
  - Seed bookings use fixed reference codes and ids.
  - Dynamic routes (`/services/[slug]`, `/stylists/[slug]`) read `params` inside a `<Suspense>` boundary with `SectionLoading` fallback.
- `devIndicators: false` keeps the dev overlay out of screenshots.
- Tailwind uses `@import "tailwindcss" source(none)` plus `@source "../**/*.{ts,tsx,mdx}"` so the 1,537 skills are not scanned as content.
- ESLint ignores `.agents/**`, `.freebuff/**`, `.next/**`, `playwright-report/**`, `test-results/**`.

## Directory map

```
src/
  app/
    layout.tsx           Root layout: fonts, metadata, DemoProvider, ToastProvider
    globals.css          Tokens, base styles, utilities, reduced-motion safety net
    not-found.tsx        Branded 404
    (site)/              Public site route group (header, footer, skip link, page transition)
      page.tsx           Foundation holding page (cinematic hero in Phase 3)
      styleguide/        Design system preview (noindex)
      about, services, services/[slug], stylists, stylists/[slug],
      gallery, experience, contact, privacy, booking
    (admin)/dashboard/   Management dashboard route group (Phase 8)
  components/
    ui/                  Primitives: Button, Field, Input, Textarea, Select, Badge,
                         SectionHeading, MediaFrame, ServiceCard, StylistCard, Stars,
                         Skeleton, Dialog, Toast, Reveal, PageTransition
    site/                SiteHeader, SiteFooter, PageIntro, RoutePlaceholder, StyleguideDemos,
                         IntroOverlay, CinematicHero
    motion/              gsap.ts (plugin registration + isomorphic layout effect)
    home/                EditorialHome, PhilosophyChapter, ServicesChapter, ArtistsChapter,
                         ExperienceChapter, InvitationChapter
    gallery/             GalleryExperience (dynamic import), Exhibition3D, ExhibitionStatic,
                         GalleryLightbox
  hooks/                 use-safe-motion (useMounted, useSafeMotion)
  lib/
    site-config.ts       Replaceable brand identity, contact, hours, addresses
    tokens.ts            z-index and layout constants (JS mirror)
    types.ts             All data types
    content/             home.ts (homepage chapters, collections, artist portraits)
    data/                Services, stylists, gallery (14 items, 8 categories, exhibit order),
                         salon (SalonInfo + placeholder notice), reviews, seed bookings
    booking/             Pure availability + conflict engine and schedule rules
    store/               Client demo store (localStorage) + React context
    motion-tokens.ts     Single source for motion values
    motion-config.ts     Reduced-motion and low-end gates
    utils.ts             Formatting and date helpers
  test/setup.ts          Testing Library cleanup and jsdom polyfills
tests/e2e/               Playwright specs
docs/                    architecture, design-system, testing, skills-usage, screenshots
```

## Brand replacement points

All replaceable identity lives in `src/lib/site-config.ts`: name, descriptor, tagline, description, URL, company, copyright year, location, contact details, opening hours, social links. The wordmark in header, footer, 404 and dashboard reads `siteConfig.name`. No logo file exists yet; the wordmark is typographic by design.

## Demo-first data rules

- No backend, no database, no paid API and no real payment gateway.
- All mutable demo data (bookings, customers, reviews, gallery, settings) lives in one `DemoData` object persisted in `localStorage` under `maison-salon-demo-v1`.
- First visit is seeded from code. Seed bookings are built relative to "today" so the dashboard always has live-looking data.
- Every record is labelled fictional in the UI. `resetDemo()` restores the seed state.
- Server rendering never reads `localStorage`; the provider loads stored data after mount.

## Booking rules (pure functions in `src/lib/booking/engine.ts`)

- Opening hours: Tue–Fri 09:00–19:00, Sat 09:00–17:00, Sun–Mon closed.
- Slot grid: 30 minutes. Cleanup buffer between appointments: 15 minutes.
- A stylist works on the days listed in `Stylist.workDays`.
- A booking conflicts when its time window, plus buffer, overlaps a confirmed booking of the same stylist on the same date.
- "First available stylist" picks the working stylist with the lightest load that day.
- Reschedule validates the new slot while ignoring the booking's own current slot.

## Motion architecture

| Concern | Owner | Foundation built so far |
|---|---|---|
| Buttons, menus, modal, booking step feedback | Motion (`motion/react`) + tokens | Button press spring, Dialog, Toast, mobile menu, Reveal, PageTransition |
| Scroll timelines, pinned chapters, reveal choreography | GSAP + ScrollTrigger (`gsap.context` cleanup, scrub only, no pin spacers) | CinematicHero, PhilosophyChapter, ArtistsChapter, ExperienceChapter |
| Hover/press colour and opacity transitions | CSS | Header links, cards, buttons, service rows, gallery cards, spotlight masks |
| 3D gallery | Three.js / R3F, lazy loaded inside Suspense | Exhibition3D: `next/dynamic` + `ssr: false`, mounted on capability check and IntersectionObserver, `frameloop="demand"` |

Reduced motion: every animated component checks `useReducedMotion()` or `motionConfig`. GSAP contexts only start when reduced motion is off. Native scrolling is never hijacked.

## Phase 4-5 architecture notes

- **Header theming**: `SiteHeader` queries `[data-header-theme="dark"]` on scroll, resize and route change, and switches to dark glass when any such band sits under the top 72-140px. No per-page logic.
- **Homepage composition**: `src/app/(site)/page.tsx` renders `EditorialHome`; chapters are independent client components, each owning its GSAP context and reduced-motion branch. Copy lives in `src/lib/content/home.ts`.
- **Services spotlight**: one `active` index drives image crossfade and stage caption; 3D tilt and spotlights are CSS variables set by pointer handlers (no re-render per pointer move).
- **Experience sunset**: a 300% gradient layer inside a sticky viewport is translated with a scrubbed ScrollTrigger (`invalidateOnRefresh`). Dark beats and the closing quote use solid espresso or obsidian so contrast is deterministic; static mode uses the same solid blocks.
- **Gallery capability flow**: `GalleryExperience` renders the static rail first; after paint it probes reduced motion, viewport width, `hardwareConcurrency` and WebGL. If capable, it observes the stage and only then mounts `Exhibition3D` (dynamic chunk). Camera and spotlight move with exponential damping in `useFrame`, calling `invalidate()` while moving; idle frames cost nothing.
- **3D accessibility**: canvas is `aria-hidden`; HTML controls (live region, prev/next, open, five chips) hold all information and actions. Clicking a canvas frame calls the same `onOpen(id)`.
- **Lightbox state**: opened from grid cards with the filtered list, from the 3D or static exhibition with the full list. It owns focus trap, scroll lock, swipe and return focus.
- **Data models (Phase 6 preparation)**: `src/lib/types.ts` defines `GalleryItem`, `ServiceCollection` and `SalonInfo`, plus the existing `Service`, `Stylist`, `Review`, `Customer` and `Booking`. `src/lib/data/salon.ts` mirrors `siteConfig` with a `placeholders: true` flag and labelled notice strings.
