# Skills Usage Log — MAISON SALON

Every task in this project starts by checking `.agents/skills`. This file records which installed skills were read and applied, and what each one contributed.

## Phase 0 — skills installation and verification

| Skill / tool | How it was used |
|---|---|
| `SKILLS_CATALOG.md` (project output) | Sector map used to find relevant skills for each task |
| `.freebuff/validate_all_skills.py` | Structure, frontmatter, link and Python syntax checks on all 1,537 skills |
| `.freebuff/check_js_sh.py` | `node --check` on 401 JS/MJS files and `bash -n` on 120 shell scripts |

Result: 1,537 / 1,537 skills present in `.agents/skills`; folder names identical to source (`D:\Vilangad Traders Project\.agents\skills`); source untouched.

## Phase 1 — foundation, data layer, booking engine

| Skill | What it contributed |
|---|---|
| `nextjs` | App Router layout, async `params`, server/client split, Next 16 breaking changes |
| `tailwindcss` | Utility-first conventions, token usage, avoiding dynamic class names |
| `frontend-design` | Bold aesthetic direction, anti-patterns (no Inter, no purple gradients), typography, motion restraint |
| `design-system-creation` | Token layers (foundation, components, patterns) |
| `design-system` | Visual audit dimensions and AI-slop detection |
| `motion-foundations` | Duration/easing/distance/scale tokens, spring presets, reduced-motion rules, SSR-safe initial states |
| `gsap-scrolltrigger` | ScrollTrigger basics and cleanup direction (used in later phases) |

## Phase 2 — design system and foundation components

| Skill | What it contributed |
|---|---|
| `frontend-design` | Typography pairing, spacing rhythm, restrained accent use, validation checklist |
| `frontend-design-direction` | Evidence-based states (loading, empty, error, success), responsive constraints, purposeful motion |
| `design-system-creation` | Token structure; component anatomy (variants, states) |
| `motion-foundations` | Every motion value in Button, Reveal, Dialog, Toast, PageTransition, mobile menu comes from `motionTokens` / `springs`; SSR-safe initial states; reduced-motion gates |
| `motion-patterns` | Button press spring; modal pattern (focus trap, Escape, scroll lock, `role="dialog"`, `aria-modal`); toast stack with `AnimatePresence`; page transition with `mode="wait"`; reveal with `viewport={{ once: true }}`; stagger interval 0.05s |
| `a11y-audit` | WCAG 2.2 AA contrast target and audit process; small gold text on ivory moved to `gold-ink` token after axe contrast findings |
| `design-qa` | Quality gate mindset: rendered browser checks, contrast measured in browser, no dead handlers, no placeholder copy in shipped surfaces |
| `tailwindcss` | Variant composition, avoiding dynamic class strings |
| `ui-ux-pro-max` (catalog-level reference) | Reviewed as design reference; specific values here follow the locked brief and frontend-design direction |

### Findings fixed through these skills

- Axe `color-contrast` (serious) failed for small Antique Gold text on Porcelain Ivory. Added `--color-gold-ink: #6F5638` (contrast about 6.2:1 on ivory, 5.1:1 on champagne) for text; Antique Gold stays for rules, icons and dark surfaces.
- The dialog focus trap filter relied on `offsetParent`, which fails in jsdom. Changed to an attribute-based filter, which also works in the browser.
- Next 16 `cacheComponents` rejected runtime data during prerender: dynamic routes now read `params` inside a `<Suspense>` boundary.
- Next 16 `cacheComponents` rejected `new Date()` and `crypto.randomUUID()` in prerender of client components: seed anchor is deterministic for the first render, real dates applied after mount; seed bookings use fixed references.
- The Next dev indicator overlapped screenshots; disabled via `devIndicators: false`.

## Phase 3 — cinematic intro and hero

| Skill | What it contributed |
|---|---|
| `cinematic-gsap-lenis-motion-system` | Motion taste for luxury editorial (no bounce, power3/power4 eases, scrub 0.8–1.4, word stagger 0.035–0.07s), scene staging and depth. Lenis was deliberately not added because the brief forbids hijacking native scrolling; CSS sticky + ScrollTrigger scrub give the same pin effect. |
| `gsap-scrolltrigger` | `gsap.context` + `ctx.revert` cleanup, single parent timeline with one ScrollTrigger, `invalidateOnRefresh`, `ignoreMobileResize`, transform/opacity-only animation, pitfalls (one tween per element, no nested triggers). |
| `gsap-scrolltrigger-storytelling` | Sticky story structure, scene labels, scrub tuning, matchMedia-style simplification (static fallback), refresh after media, contrast preserved over media. |
| `masked-reveal` | Word masks (`overflow-hidden` + inner span) for headline reveals, stagger and `yPercent 115 → 0` values, reduced-motion visibility rule. |
| `motion-foundations` | Intro timings/easing from `motionTokens`, reduced-motion gate (`useReducedMotion`), SSR-safe overlay (renders after one frame, no hydration mismatch). |
| `motion-patterns` | `AnimatePresence` exit contract for the intro dissolve; entrance/exit pairing; page-level ownership boundaries (Motion for UI, GSAP for scroll). |
| `better-motion` | Restraint: scene 1 entrance staggered 100ms, short exits, motion only on infrequent moments, skip control and static cues (chapter number, progress line) so motion is never the only feedback. |
| `frontend-design` | Editorial art direction, single italic accent word, no generic stock look, negative space. |
| `a11y-audit` / `design-qa` | Contrast of overlay text, focus order for Skip Intro, inert hidden scenes, axe scan of intro frame and invitation scene. |
| `web-performance-optimization` (applied as practice) | WebM + MP4 dual encode, mobile-only source, lazy non-first-scene images, lazy video preload, pause off-screen, transfer-size and CLS assertions in tests. |
| `video-director` (read as reference for encode choices only) | Output format decisions (H.264 + VP9, no audio track, faststart, poster frame). |

### Limitation recorded
- The image generator was busy when a "hands cutting hair" shot was requested for Scene 2. Used an art-directed macro of antique shears and brass comb instead, with matching copy. `public/images/hero/craft.webp` is the single file to swap.
- No licensed live-action footage was available. The hero video is a slow motion pan generated from the interior still; the hero is media-ready for real footage.

## Phase 4 - editorial homepage

| Skill | What it contributed |
|---|---|
| `editorial-portfolio-chapters` | Chapter-based narrative, oversized display type, asymmetric grids, restrained reveal timings (500-760 ms), parallax under 5%, titles never hover-only, decisive contact finale. |
| `gsap-scrolltrigger-storytelling` (reused) | Scrubbed reveals per chapter, context cleanup, refresh behaviour. |
| `staggered-word-reveal` | Masked line and word reveals for the philosophy and invitation headlines; static visible state under reduced motion. |
| `reveal-hover-effect` | Spotlight logic: pointer-local coordinates, CSS radial-gradient mask, only on hover or focus, never hiding information. Pointer easing replaced by a 500 ms CSS opacity to keep row text crisp. |
| `better-typography` | Display scale, italic accents, controlled line lengths, balanced wrapping, counter figures. |
| `responsive-web-design` | Mobile-first grids, clamp() type, scrolling filter row on mobile, touch targets of 44px or more. |
| `performance-optimization`, `animation-performance` | Transform, opacity and clip-path only; sticky backdrop instead of fixed; CSS variables for pointer effects; no per-frame React state. |
| `better-motion` | Restraint: small tilts, short hovers, one signature motion per chapter, motion-safe offsets. |
| `a11y-audit`, `better-accessibility` | Contrast fixes for gold on dark (use champagne), solid backgrounds for measurable contrast, focus states on rows and cards. |

## Phase 5 - immersive 3D gallery

| Skill | What it contributed |
|---|---|
| `react-three-fiber` | Declarative scene, `Canvas` with `frameloop="demand"`, `useFrame` with delta damping, `useLoader` textures, `invalidate()` only while moving, no setState in `useFrame`, DPR cap, R3F disposal on unmount. |
| `threejs` | Core scene, light and material model, pixel-ratio cap, reduced-motion still frame, SPA cleanup (demand rendering, no RAF loop), few lights, no shadows. |
| `image-optimization` | WebP derivatives sized per use, `next/image` with sizes, lazy default loading, 27-121 KB files, replaceable data-driven paths. |
| `liquid-glass-design` | Only the glass-surface thinking was portable (CSS backdrop blur, inset highlight, restrained translucent pills). SwiftUI-specific guidance does not apply; existing glass tokens reused. |
| `web-performance-optimization` | `next/dynamic` with `ssr:false` for the three.js chunk, capability gating, IntersectionObserver lazy mount, measured transfer sizes on the production build. |
| `animation-performance` | Opacity and transform motion only, demand rendering, damped lerp instead of infinite loops. |
| `a11y-audit` | Keyboard parity for 3D (HTML controls), focus trap and return in the lightbox, touch swipe plus visible buttons, `aria-hidden` canvas, contrast on dark labels. |
| `reveal-hover-effect` | Restrained hover scale (1.035 or less) and spotlight on gallery cards. |
| `responsive-web-design` | Static rail below 768px, single-line scrolling filters, masonry columns by breakpoint. |

### Limitations recorded
- Daily image-generation limit reached after 7 images. 20 editorial crops were derived with ffmpeg from those sources (`.freebuff/make-editorial-assets.py`). Several categories share one model. Pexels and Unsplash pages were blocked and web search was unavailable, so no third-party images were imported; art direction stayed inside the locked palette.
- `liquid-glass-design` is iOS/SwiftUI-specific; only surface guidance was applicable.
- No dedicated WebGL gallery accessibility skill exists in the collection; `a11y-audit` plus standard dialog patterns were used.

## Planned skills for later phases

- Phase 3–4: `gsap-scrolltrigger`, `gsap-scrolltrigger-storytelling`, `animation-systems`, `better-motion`, `masked-reveal`, `staggered-word-reveal`, `review-animations`.
- Phase 5: `threejs`, `react-three-fiber`, `webgl-3d-object`, `web-performance-audit`.
- Phase 6: `frontend-design`, `seo`, `accessibility`.
- Phase 7–8: `test-driven-development`, `playwright`, `vitest-testing`, `recharts` patterns, `form` guidance.
- Phase 9–10: `improve-animations`, `web-performance-audit`, `design-qa`, `a11y-audit`, `playwright`.

## Phase 8 — salon management dashboard

| Skill | What it contributed |
|---|---|
| `nextjs` | App Router nested dashboard layout, client/server split, `cacheComponents` instant-navigation opt-out (`export const instant = false`) for dashboard segments |
| `frontend-design` / `ui-ux-pro-max` | Professional SaaS dashboard direction, restrained decoration, clear hierarchy, consistent spacing |
| `tailwindcss` | Utility-first dashboard styling, responsive grids, token-based surfaces |
| `motion-foundations` | Sidebar/drawer transitions, modal transitions, reduced-motion gates via `useMounted` (switched from `requestAnimationFrame` to `setTimeout` for preview-browser compatibility) |
| `a11y-audit` | Semantic tables, labels, focusable controls, keyboard navigation in dashboard forms |
| `chart`/`recharts` (via installed chart skills) | Recharts-based overview and analytics visualisations driven by derived demo data |

### Dashboard implementation notes
- Reused existing primitives (`Dialog`, `Panel`, `StatusBadge`, `AppointmentFormDialog`) and demo store APIs.
- All dashboard figures derive from `useDemo()` / `useCatalog()`; no separate hardcoded datasets.
- New routes: appointments, calendar, customers, services, stylists, availability, gallery, reviews, analytics, settings.

## Phase 9 — integration and forensic audit (in progress)

| Skill | What it contributed |
|---|---|
| `design-qa` | Route-by-route browser verification in the local preview browser; console-error review |
| `a11y-audit` | Accessibility checks on dashboard forms, tables, dialogs |
| `performance` | Build and lint verification; deferred heavy rendering kept under existing budget |

## Phase 10 — portfolio showcase

| Skill | What it contributed |
|---|---|
| `frontend-design` | Presentation hierarchy, screenshot composition, case study tone |
| `design-qa` | Portfolio readiness review and screenshot quality checks |

## Phase 11 — final acceptance

| Skill | What it contributed |
|---|---|
| `design-qa` | Independent route and workflow review |
| `a11y-audit` | Accessibility and reduced-motion review |
