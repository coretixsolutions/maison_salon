# MAISON SALON — Portfolio Demonstration

A fictional ultra-luxury unisex salon website, booking experience and management dashboard, built by CORETiX Solutions as a portfolio demonstration.

> Brand name is a working placeholder. All names, prices, reviews, bookings and addresses are fictional sample data. This is not a production salon deployment.

## Quick start

```bash
npm install
npm run dev        # http://127.0.0.1:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build on 127.0.0.1:3000
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm test           # Vitest unit tests (36 tests)
npm run test:e2e   # Playwright e2e + axe checks + screenshots (after npx playwright install chromium)
```

## Current status

The project is at the end of Phase 2 (design system and foundation components). The homepage is a calm holding page; the cinematic intro and hero arrive in Phase 3. See `project_state.md` and `current_state.md`.

Design system preview: `/styleguide`. Foundation screenshots: `docs/screenshots/`.

## What is inside

- Public salon website: cinematic homepage, about, services, stylists, gallery, salon experience, contact, privacy, branded 404.
- Booking system: service → stylist (or first available) → date and time → details → review → confirmation, plus appointment lookup, cancellation and rescheduling. All state is local in the browser.
- Management dashboard: simulated role login, overview, appointments, calendar, customers, services, stylists, availability, gallery, reviews, analytics and settings.

Demo data is stored in `localStorage` under `maison-salon-demo-v1`. The dashboard has a reset function.

## Documentation

- `project_state.md` — running status, decisions, skills used, defects, next steps
- `current_state.md` — short current snapshot
- `docs/architecture.md` — stack, directory map, booking rules, motion ownership
- `docs/design-system.md` — colour, typography, spacing, materials, motion, accessibility
- `docs/testing.md` — test strategy and how to run checks
- `docs/skills-usage.md` — installed skills consulted per task and what they contributed
- `docs/screenshots/` — desktop and mobile screenshots of the current build
- `SKILLS_CATALOG.md` — catalog of the 1,537 project-local skills grouped by sector

## Skills

All 1,537 skills from the project-local skill library are installed in `.agents/skills`. Relevant skills are consulted before each task. See `project_state.md` for the running log.

## Portfolio

See `portfolio/` for the case study, screenshots, walkthrough, descriptions, highlights, handoff and scorecard.
