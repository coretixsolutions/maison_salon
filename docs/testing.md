# Testing — MAISON SALON

## Layers

| Layer | Tool | Scope | Command | Last result (2026-12-29) |
|---|---|---|---|---|
| Types | TypeScript strict | All app code | `npm run typecheck` | Pass |
| Lint | ESLint 10 + eslint-config-next | App code, tests (`.agents/**` ignored) | `npm run lint` | Pass |
| Unit | Vitest + Testing Library + jsdom | Booking engine, components, header | `npm test` | 6 files, 36 / 36 pass |
| Build | Next.js production build | Prerender and static generation (31 routes) | `npm run build` | Pass |
| E2E | Playwright Chromium | Foundation (9 routes), hero, homepage chapters, gallery, recording: 39 tests | `npm run test:e2e` | 39 / 39 pass |

## Unit tests

- `src/lib/booking/engine.test.ts` (17) — service totals; validation: open day, closed day, past time, overlap, buffer, cancelled bookings, other stylists, closing time, reschedule self-ignore; slot generation: closed day, step grid, blocked slots, first-available, working days; next available: from a closed day, empty window.
- `src/components/ui/button.test.tsx` (5) — button semantics, click, loading state blocks clicks, variant classes, internal and external links.
- `src/components/ui/dialog.test.tsx` (5) — closed renders nothing, dialog semantics and initial focus, Escape close, close button, Tab focus trap wraps.
- `src/components/ui/toast.test.tsx` (3) — shows title and description and dismisses, auto-dismiss, clear error outside provider.
- `src/components/site/site-header.test.tsx` (3) — brand and nav, active link `aria-current`, mobile menu open, Escape closes.
- `src/components/ui/cards.test.tsx` (3) — ServiceCard link and metadata, StylistCard link and name, SectionHeading level and text.

Conventions:
- Pure booking rules are tested with an injected clock (`now`).
- Component tests query by role and accessible name.
- `src/test/setup.ts` runs Testing Library cleanup, and polyfills `matchMedia`, `ResizeObserver`, `IntersectionObserver` and `scrollIntoView` for jsdom.

## E2E and accessibility tests (`tests/e2e/foundation.spec.ts`)

- For `/`, `/styleguide`, `/services`, `/services/signature-cut-and-styling`, `/stylists/elise-marchand`, `/booking`, `/dashboard`, `/does-not-exist`: expected HTTP status, visible `<main>`, axe scan (`wcag2a`, `wcag2aa`, `wcag22aa`) with zero violations, zero console errors and zero page errors. On the 404 route the browser's own "status of 404" network log is allowed; any other console error fails.
- Mobile menu opens, first link is focused, Escape closes it. Dialog opens, Escape closes it. Success toast appears with `role="status"`.
- 320px reflow check: `scrollWidth - clientWidth <= 1` on `/`, `/styleguide`, `/booking`, `/dashboard`, `/does-not-exist`.
- Screenshots saved to `docs/screenshots/`.

Playwright browsers: install with `npx playwright install chromium`. The config starts `npm run dev` on `127.0.0.1:3000` and reuses a running server.

## Phase 3 hero tests (`tests/e2e/hero.spec.ts`, `hero-recording.spec.ts`)

- Intro: first visit shows the overlay, Skip Intro receives focus and Enter dismisses it, sessionStorage flag is written, reload in the same session shows no intro, zero console errors. Escape skips. Auto-completion closes within the timing budget. A frozen-clock test (`page.clock`) captures `09-intro-desktop.png` and runs axe on the intro frame.
- Hero: cinematic mode, scene progression space → craft → transformation → invitation via scrubbed scroll (asserted through `data-active-scene` and visible headings), scroll reversal back to craft and space, axe on the invitation scene, zero console errors.
- CTA: Book an appointment on the invitation scene navigates to `/booking`.
- Inert: inactive layers carry `inert`; the active layer does not.
- Video: source is desktop-only on desktop; when decodable it plays muted and pauses after the hero leaves the viewport. With `/videos/**` aborted, the video element is removed and the poster image loads with no page errors.
- Stability and budget: CLS (layout-shift observer) under 0.1 across scrolling; desktop resource timing contains no mobile video; hero media transfer under 1.6 MB.
- Mobile (390x844, touch): scenes, invitation CTA visible, no horizontal overflow; screenshots 14–16.
- Reduced motion: intro absent, `data-mode="static"`, no video element, four scenes attached, axe clean; screenshot 17.
- Recording: Playwright video of intro + scroll steps saved to `docs/recordings/hero-walkthrough.webm`.

Foundation tests mark the intro as seen through an init script so the overlay never covers layout and component checks.

## Phase 4 homepage tests (`tests/e2e/home.spec.ts`)

- Chapters render in order with headings, links, counts and no console errors: philosophy headline, 6 service rows, 5 artist profiles with profile and booking links, 4 experience beats, invitation headline, booking link, placeholder notes.
- Services spotlight: hovering row 2 shows "Hair Colour", focusing row 4 shows "Men's Grooming", and exactly one preview image reaches full opacity.
- Sunset transition: the backdrop layer transform changes with scroll; dark beats use ivory headings, light beats use ink headings.
- Axe at six scroll positions (philosophy, services, artists, first and dark experience beats, invitation): 0 violations.
- Reduced motion: `data-mode="static"`, no sunset layer, solid tone blocks, axe clean.
- Responsive at 1280, 768 and 390: chapters visible, service rows on desktop and cards on tablet and mobile, no horizontal overflow.
- Screenshots 18-24.

## Phase 5 gallery tests (`tests/e2e/gallery.spec.ts`)

- Grid: 14 cards, 9 filters, live count; Colour filter gives 2 cards; Grooming gives 2 cards; aria-pressed state.
- 3D: three.js not mounted at the top of the page; after scrolling to the stage the canvas mounts (dynamic import) and the title starts at "The Atelier Room"; Next exhibit gives "The Silk Cut"; the exhibit chip selects "Honed Steel" with aria-pressed; "Open in viewer" opens the lightbox at 05 / 14; Close has focus; Escape closes. The canvas wrapper is aria-hidden.
- Lightbox: ArrowRight and ArrowLeft navigate, wrap-around at both ends, a touch swipe left advances, Shift+Tab from Close wraps to Next image, Escape closes and focus returns to the opening card. Image alt text is exposed.
- Axe: opening band, 3D exhibition, collection grid and open lightbox: 0 violations.
- Reduced motion: no canvas, static rail with `data-fallback="true"`, exhibit card opens the viewer, axe clean.
- Mobile (390x844 touch): no 3D, static rail fallback, exhibit card opens 01 / 14, tap Next, Previous and Close, filters scroll without page overflow, screenshots 28-29.
- Screenshots 25, 25b, 26, 27.

## Performance measurements (production build, localhost)

Script `.freebuff/perf.mjs` against `next start` on port 3001:

| View | Total | JS | Images | Notes |
|---|---|---|---|---|
| Home top | 1,070 KB | 286 KB (16 files) | 256 KB | WebM hero video 395 KB |
| Gallery top | 668 KB | 281 KB (16 files) | 255 KB | three.js not loaded |
| Gallery at exhibition | 1,262 KB | 526 KB (18 files) | 604 KB | three.js chunk 920 KB raw / 242 KB transfer, loads only here |

DCL 24-49 ms and load 27-113 ms on localhost. The Phase 3 CLS assertion still passes.

## Defects found and fixed during Phase 4-5 validation

1. Mobile static exhibition titles were ink on dark: changed to ivory titles and gold eyebrows.
2. Hydration mismatch in reduced motion: `ExhibitionStatic` used `useReducedMotion` for a layout class; replaced with CSS `motion-safe:lg:mt-8`.
3. Axe contrast on dark experience beats (transparent beats over the gradient read body ivory) and gold eyebrow on espresso: dark beats got solid espresso or obsidian fields and champagne eyebrows; closing block solid obsidian.
4. 3D frames too small in the first render: spacing 2.85, larger frames, closer camera.
5. 3D loaded at the top of the gallery because the stage was above the fold: opening band set to 78svh and IO rootMargin 0.
6. Strict-mode heading collision in hero tests ("by hand" also appears in experience copy): hero assertions scoped to `[data-testid="hero"]`.
7. Test typing: `innerText` on `HTMLElement | SVGElement` cast to HTMLElement.
8. Lint `react-hooks/set-state-in-effect`: `useMounted` for experience mode and rAF-deferred capability check in the gallery.
9. Mobile filters wrapped into three rows: single-line horizontal scroll under 640px.
10. Test expectations corrected: mobile lightbox opens in the full 14-item list; services opacity checked after crossfade poll.

## Defects found and fixed during Phase 3 validation

1. Intro did not dissolve: the overlay stayed mounted while `leaving`, so `AnimatePresence` never ran the exit. The phase now switches straight to hidden and the exit animation unmounts it.
2. Skip Intro race in tests: the axe scan ran during the 2.35 s hold. Split into an interaction test and a frozen-clock visual/axe test.
3. Header contrast over the hero: the light glass header over dark media failed axe for the small "Atelier" label. The header now stays dark glass while the hero is on screen and switches to light glass after it.
4. Scene 2 repeated the Scene 3 face crop. Replaced with an art-directed shears/comb macro and matching copy.
5. Video pause test asserted the element was removed; it stays in the DOM and is simply paused by the IntersectionObserver. Test now polls `video.paused`.
6. Playwright forbids `test.use({ video })` inside a describe block; the recording test lives in its own spec file.

## Defects found and fixed during Phase 2 validation

1. Small Antique Gold text on light surfaces failed axe `color-contrast`. Added `gold-ink` (#6F5638) for small text on light; verified 0 axe violations on 8 routes.
2. Dynamic route pages logged "URL data during prerendering" under `cacheComponents`. Wrapped param access in `<Suspense>`.
3. The 404 decorative numeral overlapped the heading at some widths. Spacing fixed and colour changed to pass contrast.
4. Dialog focus-trap filter used `offsetParent` (unreliable in jsdom). Switched to attribute checks.
