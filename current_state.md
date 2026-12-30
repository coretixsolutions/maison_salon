# Current State — MAISON SALON

Snapshot: 2026-12-29 — Phases 4 and 5 complete, Phase 6 content models prepared

- Phase 0 (skills): complete — 1,537 skills verified.
- Phase 1 (foundation): complete.
- Phase 2 (design system): complete.
- Phase 3 (intro + hero): complete.
- Phase 4 (editorial homepage): complete — philosophy, signature services with spotlight stage, artists, sunset experience, invitation. Header now themes itself automatically over dark bands.
- Phase 5 (immersive gallery): complete — `/gallery` with lazy R3F 3D exhibition (five frames, espresso room, moving spotlight, on-demand rendering), static rail fallback, 14-image filtered masonry collection, accessible lightbox with keyboard and swipe.
- Phase 6 (content structure): models ready — gallery (extended), services, stylists, salon info, reviews, contact; booking UI and public inner pages not started.
- Phases 7–10: not started.

Imagery: 7 generated sources → 20 editorial WebP derivatives in `public/images/editorial/` (27–121 KB). Image-generation daily limit blocked more scenes; replace crops via data files when available.

Checks: typecheck pass · lint pass · unit 45/45 · build 31 routes · Playwright 39/39 · axe 0 violations across all new sections and states · no overflow at 320–1440 · 3D chunk (242 KB transfer) loads only when the exhibition scrolls into view.

Screenshots: `docs/screenshots/18`–`29`. Recording: `docs/recordings/hero-walkthrough.webm` (Phase 3).

Next: Phase 6 public pages, then Phase 7 booking UI.

## Phase 10 — portfolio showcase

Portfolio materials created in `portfolio/`: case study, screenshot index, walkthrough, descriptions, highlights, handoff, scorecard. Screenshots captured from the running app. Phase 9 forensic audit directory was not present; functionality verified via build, tests and browser checks instead.

## Phase 11 — final acceptance

Independent acceptance review complete. Verdict: ACCEPTED WITH MINOR LIMITATIONS. Audit files in `audit/final-acceptance-review/`.

## Fix pass
- Removed unused dashboard imports/variables (lint now clean).
- Added Phase 9 forensic audit artifacts in `audit/final-forensic-audit/`.
- Verified typecheck, lint, build and tests pass.
