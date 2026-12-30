# Project State — MAISON SALON

Last updated: 2026-12-29 (Phase 4, Phase 5 and Phase 6 preparation complete)

## Status by phase

| Phase | Name | Status |
|---|---|---|
| 0 | Inspect source and install all skills | Complete (1,537 names match source) |
| 1 | Project foundation and architecture | Complete |
| 2 | Design system and responsive foundations | Complete |
| 3 | Cinematic intro and homepage hero | Complete |
| 4 | Editorial homepage chapters | Complete — philosophy, services, artists, experience, invitation |
| 5 | Immersive 3D gallery and editorial gallery | Complete — lazy R3F exhibition, static fallback, filtered masonry grid, lightbox |
| 6 | Public content structure | Content models prepared: services, stylists, gallery, salon info, reviews, contact. Booking UI not started |
| 7 | Functional booking engine (UI) | Not started (engine + tests done) |
| 8 | Management dashboard | Not started |
| 9 | Motion refinement and performance | Not started |
| 10 | Full forensic QA and final polish | Not started |

## Phase 4 — editorial homepage

Homepage order (`src/components/home/editorial-home.tsx`): IntroOverlay → CinematicHero → PhilosophyChapter → ServicesChapter → ArtistsChapter → ExperienceChapter → InvitationChapter. The Phase 2 palette section moved to `/styleguide` (it was only a holding block).

- **Chapter 01 — The philosophy** (`philosophy-chapter.tsx`): oversized Cormorant headline "More than a salon. A personal expression." with masked line reveal, word-level parallax (scrub), ink-style clip-path image reveal, slow background glow. Copy in `src/lib/content/home.ts`.
- **Chapter 02 — Signature services** (`services-chapter.tsx`): obsidian chapter. Desktop: six large typographic rows (Haircuts & Styling, Hair Colour, Hair Treatments, Men's Grooming, Skin & Beauty, Nails & Finishing); the row in hover or keyboard focus drives a tiltable spotlight image stage with 3D perspective (max ±3.5°) and crossfade. Mobile: staggered editorial cards with varied aspect ratios. All copy visible without hover.
- **Chapter 03 — The artists** (`artists-chapter.tsx`): five fictional stylist profiles from `src/lib/data/stylists.ts`. Alternating rows, clip + gentle portrait parallax, specialties, experience, profile link and "Book with …" link (`/booking?stylist=slug`). Portraits come from `artistPortraits` in `home.ts`; stylists without a photo get a typographic monogram plate.
- **Chapter 04 — The experience** (`experience-chapter.tsx`): sticky gradient layer glides from porcelain ivory → champagne → espresso → obsidian as the chapter scrolls (the "sunset" transition, transform-only). Light beats sit over the gradient; dark beats carry solid espresso/obsidian fields so contrast is measurable (axe clean) and match the gradient at that scroll depth. Four beats: The room, Materials, Rituals, Comfort. Reduced motion / SSR: static tone blocks, no gradient layer.
- **Chapter 05 — The invitation** (`invitation-chapter.tsx`): obsidian close with a low-opacity image, serif headline "Your next chapter begins here.", Book an appointment (→ `/booking`), Explore the gallery (→ `/gallery`), address, phone, email and opening hours with labelled placeholder notes from `src/lib/data/salon.ts`.
- **Header**: now generic — it turns dark glass whenever any `[data-header-theme="dark"]` band is under it (hero, services, dark experience beats, invitation, gallery bands, footer). Light liquid glass elsewhere; scrolled glass opacity raised to 0.86 for legibility. Footer is an editorial dark footer with configurable branding.
- The optional announcement strip was not built.
- All GSAP work uses `gsap.context` + revert, transforms/opacity/clip-path only, no pin spacers. Scroll is never hijacked.

## Phase 5 — immersive gallery (`/gallery`)

`src/components/gallery/gallery-experience.tsx` orchestrates two parts:

**Part A — spatial exhibition** (`exhibition-3d.tsx`, default export, loaded with `next/dynamic` and `ssr: false`)
- R3F + Three.js. Espresso room: polished stone floor, matte back wall, darker wainscot, antique-gold dado rail, skirting, brass pilasters, recessed panels behind each frame, warm ambient + directional + one moving spot light, fog, ACES tone mapping.
- Five gold-framed photographs hung along the wall (`exhibit` order in `src/lib/data/gallery.ts`). Active frame brightens and lifts; hover lifts slightly; pointer cursor only on frames.
- Camera glides to the active frame and the spotlight follows; clicking a frame opens the lightbox. `frameloop="demand"` — no rendering when idle. `dpr` capped at 1.6. Only three lights, no shadows, 5 textures.
- The canvas is `aria-hidden` decoration. All controls are HTML: viewing label (live region), title, caption, Previous/Next, Open in viewer, five exhibit chips (`aria-pressed`). Keyboard fully supported.
- Mounted only when: width ≥ 768, no reduced motion, hardwareConcurrency ≥ 4, WebGL context available, and the stage intersects the viewport (IntersectionObserver, rootMargin 0). Dynamic chunk is fetched only then.
- Fallback (`exhibition-static.tsx`): framed scroll-snap rail with visible titles, works for mobile, reduced motion and weak GPUs. Same open-in-viewer action.

**Part B — editorial collection**
- 14 fictional items across 8 categories (Transformations, Colour, Cut & Styling, Grooming, Beauty & Skin, Nails & Finishing, Interiors, Campaign). Single source: `src/lib/data/gallery.ts` (`id, slug, title, caption, category, image, alt, aspect, featured, exhibit`).
- Filters (aria-pressed, horizontal scroll on mobile), live count, CSS masonry columns with varied aspect ratios and offset rhythm, pointer spotlight on hover/focus, always-visible titles and captions.
- Lightbox (`lightbox.tsx`): Motion dialog, `aria-modal`, focus moves to Close and is trapped, Escape closes, Left/Right navigate with wrap, touch swipe (48px threshold), prev/next buttons, counter, caption, scroll lock, focus returns to the opening card. Reduced motion: opacity-only.

**Imagery**: 7 generated source images, cropped and graded into 20 editorial derivatives (`public/images/editorial/*.webp`, 27–121 KB each; build script `.freebuff/make-editorial-assets.py`). The daily image-generation limit was reached before more scenes (barber, nails, facial, individual stylist portraits) could be made, so several crops share a model. All are replaceable through the data files and `artistPortraits`.

## Phase 6 preparation — content models

- `Service`, `ServiceCategory` and `services[]` (unchanged).
- `Stylist` and `stylists[]` + `getStylistBySlug/ById/ByIds` (unchanged).
- `GalleryItem` extended: `slug, alt, aspect, exhibit?`; `GalleryCategory` is the 8-value union `GALLERY_CATEGORIES`; helpers `exhibitItems`, `filterGallery`, `wrapIndex`.
- `SalonInfo` and `salonInfo` (`src/lib/data/salon.ts`) built from `siteConfig` plus `placeholderNotice`.
- `Review` and `reviews[]` (unchanged).
- `ServiceCollection` model and six homepage collections in `src/lib/content/home.ts`.
- Contact details come from `siteConfig.contact` only.

## Validation (real runs, end of phase)

- Typecheck: pass · Lint: pass · Unit tests: 45 / 45 (7 files) · Production build: 31 routes, pass.
- Playwright: **39 / 39 pass** — foundation 12, hero 12, home 7, gallery 7, recording 1.
- Axe (wcag2a, wcag2aa, wcag22aa): 0 violations on every homepage chapter position, gallery band, 3D exhibition, collection grid, open lightbox, static reduced-motion exhibition, and all foundation routes.
- Responsive: no horizontal overflow at 1280, 768, 390 on home and gallery, and 320 on foundation routes.
- Production performance (Playwright resource timing against `next start`):
  - Home at top: 1,070 KB total — 286 KB JS, 256 KB images, 395 KB WebM hero video; DOMContentLoaded 49 ms on localhost.
  - Gallery at top: 668 KB total, 281 KB JS — no three.js.
  - Gallery at exhibition: 1,262 KB total, 526 KB JS — three.js chunk (`1_uypr9c02x-1.js`, 920 KB raw / 242 KB transfer) loads only now.
- Screenshots `docs/screenshots/18`–`29` (including `25b`); Phase 3 screenshots unchanged.

## Visual review and scores

Reviewed at 1440×900, 1280×820, 768×820 and 390×844: all five chapters, hover preview, dark experience beat, invitation, gallery band, 3D room at exhibit 1, 3 and 5, masonry grid, lightbox, filters, mobile rail, mobile grid, mobile lightbox.

| Area | Score |
|---|---|
| Homepage editorial art direction (typography, composition, rhythm) | 9 / 10 |
| Homepage motion choreography (reveal, parallax, sunset, spotlight) | 8.5 / 10 |
| 3D spatial exhibition (environment, framing, camera, lighting) | 8.5 / 10 |
| Editorial gallery and lightbox | 9 / 10 |
| Mobile experience | 8.5 / 10 |
| Accessibility | 9 / 10 |
| Performance | 8.5 / 10 |

Corrections made after visual review: mobile exhibit titles were ink on dark (fixed to ivory); mobile filter row now scrolls in one line; 3D frames enlarged and camera moved closer so photographs dominate; dark experience beats made solid for guaranteed contrast; gallery opening band made taller (78svh) so the 3D loads only after the visitor scrolls; scrolled glass header made more opaque; services screenshot hover ordering fixed.

What holds the 3D room below 9: the architecture is a single back wall with trim, not an explorable multi-room space; textures are 880–1392 px samples; there is no baked reflection on the floor. What holds the homepage below 9.5: sample photos repeat one model across several crops because of the image-generation limit; three of five stylists use monogram plates instead of photographs.

## Known defects / limitations

- Image variety is limited by the daily image-generation limit (generator unavailable until the limit resets). Needed when available: barber/grooming scene, manicure, facial treatment, men's portraits, an additional model for transformations and colour. Each is a data-file or `artistPortraits` swap.
- Hero Scene 2 still uses the shears still life; the new hands-cutting image (`gen-cut-hands.jpg`, used in editorial crops) can replace it if desired.
- 3D is desktop-only by design; tablets get the static rail. iOS Safari WebGL was not tested on a real device.
- `next start` measurements are localhost only; no real-device Lighthouse run.
- Public inner pages (services, stylists, experience, about, contact, booking, dashboard) are still calm placeholders until Phases 6–8.

## Next recommended phase

Phase 6 — public content pages: services index and detail using the new collections, stylists index and profiles with real portraits when available, experience and about pages, contact page using `salonInfo`, then Phase 7 booking UI.

## Phase 10 — portfolio showcase

Portfolio packaging complete. See `portfolio/` for case study, screenshots, walkthrough, handoff and scorecard. No production infrastructure added.
