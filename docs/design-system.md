# Design System — MAISON SALON

Locked creative direction: ultra-luxury European salon. Warm, editorial, cinematic, refined.

## 1. Colour tokens

Defined in `src/app/globals.css` through Tailwind v4 `@theme inline`. Use Tailwind utilities (`bg-ivory`, `text-espresso`, `border-line`) or `var(--color-*)` in custom CSS. No raw hex values in components.

| Token | Hex | Role |
|---|---|---|
| `ivory` | `#F7F3ED` | Page canvas |
| `champagne` | `#E8DCCB` | Soft surfaces, tints, hover fills |
| `gold` | `#AD916B` | Accent, rules, icons, focus ring, highlights |
| `gold-ink` | `#6F5638` | Darker antique gold for small text on light surfaces (WCAG AA) |
| `taupe` | `#B7A897` | Secondary text on dark, muted details |
| `espresso` | `#493A30` | Body text on light, dark surfaces |
| `obsidian` | `#211C19` | Deep dark sections, cinematic overlays |

Semantic aliases: `canvas`, `surface` (#FFFDF9 cards), `ink` (obsidian), `ink-soft` (espresso), `ink-muted` (#7A6C61), `accent` (gold), `line`, `line-strong`.

Contrast rules (verified in browser with axe):
- Body text on ivory/champagne/surface: espresso or obsidian.
- Small text on light surfaces that should read as gold uses `gold-ink` (#6F5638), not `gold`. Plain `gold` text fails AA on ivory.
- Gold text on obsidian passes AA (about 5.3:1) and is used in the footer.
- Focus ring is Antique Gold (non-text, 3:1 against both light and dark).

## 2. Typography

| Role | Font | Variable | Weights |
|---|---|---|---|
| Display | Cormorant Garamond | `--font-cormorant` | 300, 400, 500, 600 + italic |
| Functional | Manrope | `--font-manrope` | 400, 500, 600, 700 |

Loaded with `next/font/google` and `display: swap`. Fallbacks are in `--font-display` and `--font-sans`. To change fonts, edit only `layout.tsx` and the token fallbacks.

Scale utilities:
- `.h-display-xl` — hero titles, clamp 3rem → 8.5rem, weight 300, tight leading.
- `.h-display-lg` — section titles, clamp 2.4rem → 5.25rem.
- `.h-display-md` — sub-section titles.
- `.eyebrow` — 11px, 600 weight, 0.24em tracking, uppercase, Manrope.
- `.prose-editorial` — max 65ch, 1.75 line-height, espresso.

Rules: sentence case for headings; uppercase only for eyebrows and small labels. Never centre long paragraphs.

## 3. Spacing, layout, breakpoints

- 4px base rhythm from Tailwind spacing. Section rhythm: `--spacing-section: clamp(5rem, 10vw, 9rem)` through `.section-pad`.
- `.container-editorial` — max 88rem, side padding 1.25rem / 2.5rem / 4rem at 768 / 1280.
- Breakpoints (Tailwind defaults, listed for reference): `sm` 40rem (640), `md` 48rem (768), `lg` 64rem (1024), `xl` 80rem (1280), `2xl` 96rem (1536). Navigation switches at `lg`. Mobile baseline test width is 390px; reflow test is 320px.
- Fixed header: 64px mobile, 76px desktop (`layout.headerHeight` in `src/lib/tokens.ts`).
- Radii: 2px (xs), 4px (sm), 8px (md), 16px (lg, cards and media), pill for chips and primary CTAs.
- Borders: 1px `--color-line`. Gold hairlines (`rule-gold`) separate cinematic moments.

## 4. Materials, elevation, layering

- `.glass-panel` — light liquid-glass for navigation and floating controls on light imagery.
- `.glass-dark` — dark liquid-glass for overlays on cinematic imagery.
- `.grain` — subtle film grain overlay (5.5% opacity) for dark cinematic sections.
- `shadow-soft` cards; `shadow-lift` hovered media and dialogs.
- Layering (CSS vars in `:root`, JS mirror in `src/lib/tokens.ts`): base 0, raised 10, sticky 30, header 40, overlay 60, modal 70, toast 80.

## 5. Motion principles

All values come from `src/lib/motion-tokens.ts`. Global reduced-motion rule in `globals.css` cuts animations and transitions to 0.01ms.

- Durations: instant 0.08s, fast 0.18s, normal 0.35s, slow 0.6s, crawl 1.0s.
- Easing: smooth `[0.22, 1, 0.36, 1]` (silk), sharp `[0.4, 0, 0.2, 1]`, bounce, linear.
- Springs: snappy (UI), gentle (cards, modals), bouncy, instant, release.
- Ownership: Motion for interface, GSAP for scroll choreography (later phases), CSS for colour/opacity, Three.js only in the gallery.
- Animate `transform` and `opacity` only. Native scrolling is never hijacked.

## 6. Components

All in `src/components`. Import from `@/components/...`.

### Primitives (`ui/`)
| Component | Variants / states | Accessibility notes |
|---|---|---|
| `Button` | primary, secondary, ghost, inverse, link; sm, md, lg; loading, disabled; iconLeft/iconRight | `aria-busy` while loading, disables while loading, snappy press spring (removed under reduced motion) |
| `ButtonLink` | same variants; internal `next/link` or external with safe `rel` | Visible focus ring |
| `Field` | label, hint, error, optional | `label for`, `aria-describedby`, error uses `role="alert"`; helper `describedBy(id, error, hint)` |
| `Input`, `Textarea`, `Select` | shared `controlClass`; invalid via `aria-invalid` | 48px min height, gold focus ring |
| `Badge` | gold, neutral, dark, success, danger, info | Text labels, not colour alone |
| `SectionHeading` | eyebrow, title, description; align left/centre; tone light/dark; size md/lg/xl; h1–h3 | Heading level is explicit |
| `MediaFrame` | aspect portrait/tall/landscape/wide/square/video; rounded sm/md/lg; hover zoom; placeholder surface when `src` is empty | Placeholder keeps the alt text as accessible name |
| `ServiceCard` | links to `/services/[slug]`; category badge, duration, price | Card link name includes service name |
| `StylistCard` | links to `/stylists/[slug]`; hover/focus overlay shows specialties | Overlay appears on focus as well as hover |
| `Stars` | filled/empty stars by rounded rating | `role="img"` with "Rated x out of 5" |
| `Skeleton`, `CardSkeleton`, `Spinner`, `SectionLoading` | loading states with stable layout | Spinner has `role="status"`, skeletons are `aria-hidden` |
| `Dialog` | sm/md/lg; title, description, footer | Focus trap, Escape, backdrop click, scroll lock, `role="dialog"`, `aria-modal`, focus returns to opener |
| `ToastProvider`, `useToast` | neutral, success, danger; auto-dismiss 5s; stack of 3 | Polite live region; danger uses `role="alert"`; dismiss button labelled |
| `Reveal` | scroll-in fade and rise once | Reduced motion: opacity only |
| `PageTransition` | route-level fade/rise | `AnimatePresence mode="wait"`, reduced motion opacity only |

### Site (`site/`)
| Component | Notes |
|---|---|
| `SiteHeader` | Fixed glass header; brand wordmark from `siteConfig.name`; six nav links with gold underline for the active route; Book CTA; mobile menu (animated overlay, first link focused, Escape closes, scroll lock, closes on link click) |
| `SiteFooter` | Dark obsidian footer: brand, Explore, The Maison, Visit (address, hours, phone, email), fictional-data notice |
| `PageIntro` | Inner-page opener built on `SectionHeading` with optional phase notice badge |
| `RoutePlaceholder` | Calm holding content for routes scheduled for later phases |
| `StyleguideDemos` | Live dialog and toast demos on `/styleguide` |

### Route groups
- `src/app/(site)/` — public site with header, footer, skip link and page transition.
- `src/app/(admin)/` — dashboard route group (placeholder shell until Phase 8).
- `src/app/not-found.tsx` — branded 404.

### Design system preview
Visit `/styleguide` (noindex) to see colour, typography, buttons, badges, loading states, form controls, cards, media frames, dialog and toast.

## 7. Cinematic intro and hero (Phase 3)

### Intro
- Surface: Deep Obsidian with a warm espresso-to-gold radial glow and the `.grain` overlay.
- Sequence: silk light sweep (1.9s, blurred champagne/gold band) → wordmark ink reveal (`clip-path` inset, 1.05s `smooth`) → antique gold rule draws (`scaleX`, 0.7s) → statement fade/rise (0.6s).
- Timing: hold 2.35s, dissolve 0.65s (`introContent.holdSeconds`, `exitSeconds`).
- Controls: pill Skip Intro button top-right (min height 44px, antique gold hover border). It takes focus on open; Enter/Space and Escape both exit.
- Session rule: `sessionStorage["maison-intro-seen-v1"]`; never replays in the same browser session.
- Reduced motion: intro does not render.
- Copy and wordmark: `src/lib/hero-content.ts` and `src/lib/site-config.ts` (placeholder identity).

### Hero
- Structure: 400svh section with a sticky `100svh` stage; four full-bleed scene layers.
- Scenes: 01 The Space (video loop + interior), 02 The Craft (gold shears/comb still life, right-aligned copy), 03 The Transformation (portrait, left copy), 04 The Invitation (still life, centred copy + two CTAs).
- Grading overlays: left/right scenes use obsidian gradients `from-obsidian/92 via-obsidian/60 to-obsidian/10` plus a top/bottom vignette; the centred scene uses a radial obsidian wash. Text is ivory/champagne and passes axe in the browser.
- Choreography: GSAP + ScrollTrigger, `scrub: 0.9`, `power2.inOut` / `power3.out`, clip-path reveal upward, media scale 1.12 → 1, word stagger 0.05s, meta stagger 0.08s. Scene 1 headline enters on mount (not scrubbed).
- Typography: display `clamp(2.6rem, 6.4vw, 5.6rem)`, weight 300, one italic accent word per headline, eyebrow `01 — The Space` style with a gold hairline.
- Chapter chrome: bottom-left `01 / 04 · Chapter` in a polite live region; bottom-right scroll label (changes to "Reserve" on the last scene) with a 96–144px gold progress line.
- Header over hero: dark glass gradient with ivory wordmark, champagne links and an ivory inverse Book button. It switches to light liquid glass once the hero leaves the viewport.
- Static fallback (SSR, no JS, reduced motion): four stacked 100svh articles, no video, no pin, no GSAP.
- Media: WebM VP9 preferred, MP4 H.264 fallback, mobile source below 768px, poster image via `<picture>` with a portrait crop for scene 1 mobile. Video is muted, loops, playsInline, decorative (`aria-hidden`, `tabIndex=-1`), pauses off-screen.
- Ownership: Motion owns the intro; GSAP owns the hero scroll timeline; CSS owns hover/opacity transitions. No overlap.

## 8. Editorial homepage and gallery (Phases 4-5)

### Chapter rhythm
- 01 Philosophy: ivory, oversized display (clamp 2.75rem to 6.6rem), one italic word, 4:5 framed image on a 12-column grid, soft champagne radial glow.
- 02 Signature services: obsidian; typographic index rows (Cormorant clamp 1.9rem to 3.15rem) beside a sticky 4:5 spotlight stage. Row hover or focus drives the stage. Numbers gold, summaries champagne.
- 03 The artists: ivory; alternating 5 + 6 column rows, 4:5 portrait or espresso monogram plate, italic serif bio, specialty dots, pill booking button, text link.
- 04 The experience: sticky ivory - champagne - espresso - obsidian gradient (300% layer translated with scroll); light beats over the gradient, dark beats on solid espresso or obsidian. Closing italic quote on obsidian.
- 05 The invitation: obsidian with 30% image wash, radial espresso glow, ivory pill CTA and outlined secondary, three-column contact grid under a gold rule.

### Surfaces and accents
- Only existing tokens. Gold is used as rules, numerals, arrows, eyebrows on light (`gold-ink`) and ornaments on dark. Small text on dark uses champagne at 75-90%, never gold below 18px.
- Scrolled header glass: ivory at 86% with 22px blur; dark header: obsidian/70 to transparent gradient.
- Spotlights: radial champagne at 24-28% behind the pointer on service rows, the service stage and gallery cards.
- No announcement strip was built (optional in the brief).

### Gallery
- Plot: obsidian band (78svh) - 3D room `#17120f` with `#1a1411` canvas - ivory masonry grid - obsidian call to action.
- 3D frame: 0.06 gold metalness box, ivory matte, photograph as basic map with dim/mid/lit colour states. Active frame lifts to 1.045 scale. Room trim: gold dado rail, skirting, pilasters, recessed panels.
- Grid: CSS columns (1 / 2 / 3), cards 4:3 (landscape), 1:1 (square) or 3:4 (portrait); every third card drops 3rem on desktop.
- Lightbox: `#17120f` full screen, contained image, serif title, champagne caption, ivory close, glass-dark arrow pills, counter in the top bar.

## 9. Accessibility baseline

- Skip link to `#main` on every public page.
- Visible gold focus ring (`:focus-visible`, 2px, offset 3px).
- Touch targets at least 40–44px (header controls 44px, buttons 40–56px).
- Reduced motion respected globally and per component.
- Verified with axe-core (WCAG 2.0 A/AA + 2.2 AA rules) on 8 routes: 0 violations.
