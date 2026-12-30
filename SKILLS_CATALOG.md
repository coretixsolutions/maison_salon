# Skills Catalog

This document lists all installed skills in this project. Each skill is in `.agents/skills/<name>`.
All skills are grouped by sector. Each sector shows its best skills first, then the full list.

Date of check: 29 December 2026.

## 1. Check Summary

| Item | Result |
|---|---|
| Installed skills | 1537 |
| Duplicate skills | 0 |
| Skills with `SKILL.md` and valid name + description | 1537 / 1537 |
| Skills that pass the structure check | 1537 / 1537 |
| Skills with broken relative links | 0 (1741 links checked) |
| Skills with `references/` folder | 716 |
| Skills with `scripts/` folder | 527 |
| Skills with `assets/` folder | 225 |
| Total files in all skills | 10669 |
| Python files checked (`ast.parse`) | 1629, 1 parser error (see below) |
| JS/MJS files checked (`node --check`) | 401, 4 errors (all not real bugs, see below) |
| Shell scripts checked (`bash -n`) | 120, 1 syntax error |

What the check covers: file structure, skill name and description, resource folders, relative links, Python syntax, JavaScript syntax and shell syntax.
What the check does not cover: running each skill's tools or third-party installs. A skill can need network, API keys or packages not installed here.

**Findings**

1. `react-three-fiber/scripts/component_generator.py` (line 149): f-string with quotes inside braces. This is valid on Python 3.12 and newer. Local Python is 3.11.9. The file is correct on Python 3.12+.
2. `github-project-automation/scripts/validate-workflows.sh` (line 70): real syntax error. The loop `for workflow in .github/workflows/*.yml .github/workflows/*.yaml 2>/dev/null; do` cannot redirect inside a `for` list. Fix: add `shopt -s nullglob` above the loop and delete `2>/dev/null`.
3. `hugo/templates/hugo-docs/themes/hugo-book/assets/search.js`, `sw-register.js`, `sw.js`: these are Hugo templates that contain `{{ }}` Go template code. They are not plain JavaScript. The `node --check` error is a false alarm.
4. `zod/references/eslint.config.js`: ES module code in a `.js` file with no `type: module` package file near it. It passes `node --check` when the file has a `.mjs` extension. This is a false alarm.

Result: 1,537 of 1,537 skills have a working structure. One shell script has a syntax bug. No source skill files were changed.

## 2. Sector Overview

| # | Sector | Skills | Top skill |
|---|---|---|---|
| 1 | Animation, Motion, Scroll and Transitions | 71 | `gsap-scrolltrigger` |
| 2 | Designing and UI/UX | 152 | `frontend-design` |
| 3 | AI, Machine Learning and Agents | 203 | `agent-eval` |
| 4 | Security and Privacy | 43 | `security-review` |
| 5 | Backend and APIs | 88 | `api-design` |
| 6 | Frontend and Web Development | 76 | `angular-developer` |
| 7 | Mobile Apps | 20 | `android-clean-architecture` |
| 8 | Databases and Data Storage | 32 | `migration-architect` |
| 9 | Testing and Quality Assurance | 83 | `test-driven-development` |
| 10 | Debugging and Troubleshooting | 34 | `systematic-debugging` |
| 11 | Code Review and Auditing | 96 | `code-review` |
| 12 | DevOps, Cloud and Deployment | 46 | `aws-solution-architect` |
| 13 | 3D and Graphics | 99 | `3d-kasumidera-ultra-realism` |
| 14 | Games and Interactive Media | 14 | `author-game-levels` |
| 15 | Video, Audio and Media | 51 | `video-director` |
| 16 | Documents, Writing and Content | 85 | `article-writing` |
| 17 | Business, Marketing and Sales | 56 | `agile-product-owner` |
| 18 | Research and Analysis | 53 | `autoresearch` |
| 19 | Productivity and Workflow | 134 | `brainstorming` |
| 20 | Running, CLI and Scripts | 71 | `ar-run` |
| 21 | General and Other | 30 | `generate-ledger-logo-register` |

Total: 1537 skills in 21 sectors. Each skill is in one sector only.

## 3. All Skills by Sector

### 1. Animation, Motion, Scroll and Transitions (71 skills)

Skills for animation, motion, scroll effects, page transitions, GSAP, ScrollTrigger, Framer Motion and other motion libraries.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `gsap-scrolltrigger` | Known top skill in this sector; has references; has scripts; has assets; 12 files | Comprehensive skill for GSAP (GreenSock Animation Platform) and ScrollTrigger plugin. |
| `gsap` | Known top skill in this sector; 9 files | Use when you need to add or debug professional web animations with GSAP (timelines, ScrollTrigger, stagger, transforms) in HTML/CSS/JS/React. |
| `cinematic-gsap-lenis-motion-system` | Known top skill in this sector; 5 files | Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis. |
| `gsap-scrolltrigger-storytelling` | Known top skill in this sector; 8 files | Build cinematic sticky product storytelling with GSAP ScrollTrigger, progressive UI reveals, scroll-synced animation, smooth interpolation, and ... |
| `animation-systems` | Known top skill in this sector; 4 files | Use when designing or implementing product-grade web motion like Stripe, Linear, Apple, and Vercel. |
| `motion-framer` | Known top skill in this sector; has references; has scripts; has assets; 15 files | Modern animation library for React and JavaScript. Create smooth, production-ready animations with motion components, variants, gestures ... |
| `better-motion` | Known top skill in this sector; 10 files | Decides what should animate and builds it, with exact values for duration, easing, scale and distance and recipes for enters, exits, icon swaps, ... |
| `scroll-reveal-libraries` | Known top skill in this sector; has references; has scripts; has assets; 6 files | Simple scroll-triggered reveal animations using AOS (Animate On Scroll). |
| `barba-js` | Known top skill in this sector; has references; has scripts; has assets; 8 files | Page transitions library for creating fluid, smooth transitions between website pages. |
| `animejs` | Known top skill in this sector; has references; has scripts; has assets; 7 files | Versatile JavaScript animation engine for DOM, CSS, SVG, and JavaScript objects. |
| `lottie-animations` | Known top skill in this sector; has references; has scripts; has assets; 7 files | After Effects animation rendering for web and React applications. |
| `locomotive-scroll` | Known top skill in this sector; has references; has scripts; has assets; 10 files | Comprehensive skill for Locomotive Scroll smooth scrolling library with parallax effects, viewport detection, and scroll-driven animations. |
| `review-animations` | Known top skill in this sector; 2 files | Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy. |
| `improve-animations` | Known top skill in this sector; 3 files | Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritized audit and self-contained implementation plans ... |
| `find-animation-opportunities` | Known top skill in this sector; 1 file | Search a codebase or UI for places that don't animate but should, and reject everything that shouldn't. |

**Best skills by need**

| Need | Best skills |
|---|---|
| GSAP and ScrollTrigger | `gsap-scrolltrigger`, `gsap`, `cinematic-gsap-lenis-motion-system`, `gsap-scrolltrigger-storytelling` |
| Scroll reveal and scroll story | `scroll-reveal-libraries`, `cinematic-scroll-storytelling`, `scroll-world-storytelling`, `horizontal-scroll-scenes`, `animation-on-scroll` |
| React and Framer Motion | `motion-framer`, `motion`, `motion-patterns`, `auto-animate` |
| Motion design rules and craft | `animation-systems`, `better-motion`, `animate`, `animation-performance`, `animation-vocabulary` |
| Review and improve existing motion | `review-animations`, `improve-animations`, `find-animation-opportunities`, `optimize-web-animations`, `remove-animations` |
| Page and scene transitions | `barba-js`, `paper-cinder-transition`, `design-motion-for-shot-transitions` |
| Other animation libraries | `animejs`, `lottie-animations`, `locomotive-scroll`, `rive-interactive` |
| Text and hover reveals | `masked-reveal`, `staggered-word-reveal`, `reveal-hover-effect`, `scroll-scrubbed-word-reveal` |

**All skills in this sector**

- `add-mouse-driven-orbit` - Add restrained mouse-driven orbit and parallax depth to a Three.js hero by damping one pointer target and splitting it across camera translation, ...
- `animate` - Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose, ...
- `animate-human-and-robot-hands` - Rig and repair believable first-person human, gloved and mechanical hand performances.
- `animate-ink-landscapes` - Reveal a landscape drawing in irregular brush passes on scroll, then settle into the finished wash. Use for illustrated hero and footer backgrounds.
- `animation-on-scroll` - Create an on-scroll animation trigger using IntersectionObserver with Tailwind-friendly animation classes and keyframes.
- `animation-performance` - Keep web animations inside the frame budget — animate composite-only properties, keep motion off the main thread when the page is busy, and find the ...
- `animation-systems` - Use when designing or implementing product-grade web motion like Stripe, Linear, Apple, and Vercel.
- `animation-vocabulary` - Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover ...
- `animejs` [refs, scripts, assets] - Versatile JavaScript animation engine for DOM, CSS, SVG, and JavaScript objects.
- `animejs-skills` [refs] - / Comprehensive skill for Anime.js v4 - a fast and flexible JavaScript animation library.
- `auto-animate` [refs, scripts, assets] - AutoAnimate (@formkit/auto-animate) zero-config animations for React.
- `barba-js` [refs, scripts, assets] - Page transitions library for creating fluid, smooth transitions between website pages.
- `beam-glow-states` - Create React loading, processing, selected, current, focus, and pressed states with the border-beam package's animated edge glow.
- `better-motion` - Decides what should animate and builds it, with exact values for duration, easing, scale and distance and recipes for enters, exits, icon swaps, ...
- `build-awwwards-quality-sites` - Art-direct and implement distinctive, motion-rich marketing, editorial, portfolio, and landing websites with original reference-inspired imagery, ...
- `build-wireframe-scan-reveal` - Reveal Three.js geometry with an expanding world-space scan whose wire cage leads the solid surface, then burns away.
- `choreograph` - Coordinate several elements that animate together — decide what moves, in what order, how much they overlap, and what stays still — so a group reads ...
- `cinematic-gsap-lenis-motion-system` - Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis.
- `cinematic-scroll-storytelling` - Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals, ...
- `design-motion-for-shot-transitions` - Design motion graphics and shot transitions driven by a prop, reflection, silhouette or gesture.
- `dither-ascii-ink-hover` - Reveal warm dither dots and ASCII marks beneath the pointer on an illustration using intersecting CSS masks.
- `endless-riding-parallax` - Use for motorcycle rides and endless runners that need nearby ground to pass quickly while a distant castle or mountain range moves slowly.
- `epic-design` [refs, scripts] - Use for any landing page, hero section or scroll-driven web design that should feel cinematic (parallax, scrollytelling, overlapping sections, text ...
- `explain-interface` - Explains how a website, a visual effect or an animation was built, from a live URL or a screenshot.
- `find-animation-opportunities` - Search a codebase or UI for places that don't animate but should, and reject everything that shouldn't.
- `game-dev-combat-animation` [refs, scripts] - Build, fix and review character combat animations (melee strikes, bow shots, spell casts, skills, monster attacks, whole move sets) so they read like ...
- `gestures` - Build drag, swipe, and sheet interactions that track the finger 1:1 and stay interruptible.
- `gsap` - Use when you need to add or debug professional web animations with GSAP (timelines, ScrollTrigger, stagger, transforms) in HTML/CSS/JS/React.
- `gsap-scrolltrigger` [refs, scripts, assets] - Comprehensive skill for GSAP (GreenSock Animation Platform) and ScrollTrigger plugin.
- `gsap-scrolltrigger-storytelling` - Build cinematic sticky product storytelling with GSAP ScrollTrigger, progressive UI reveals, scroll-synced animation, smooth interpolation, and ...
- `horizontal-scroll-scenes` - Build scene-by-scene chapters that advance left to right on one fixed stage while the user scrolls vertically, with native scroll as the only input.
- `improve-animations` - Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritized audit and self-contained implementation plans ...
- `landing` [refs, scripts] - Use when asked for a premium single-file HTML landing page with 3D CSS, GSAP scroll effects and parallax.
- `locomotive-scroll` [refs, scripts, assets] - Comprehensive skill for Locomotive Scroll smooth scrolling library with parallax effects, viewport detection, and scroll-driven animations.
- `lottie-animations` [refs, scripts, assets] - After Effects animation rendering for web and React applications.
- `marquee-loop` - Apply seamless infinite marquee loops using duplicated items.
- `masked-reveal` - Create masked staggered word reveals on scroll with GSAP ScrollTrigger.
- `modern-web-design` [refs, scripts, assets] - Modern web design trends, principles, and implementation patterns for 2024-2025.
- `motion` [refs, scripts] - - Motion (Framer Motion) React animation library. Use for drag-and-drop, scroll animations, gestures, SVG morphing, or encountering bundle size, ...
- `motion-foundations` - Motion tokens, spring presets, performance rules, device adaptation, accessibility enforcement, and SSR safety for React / Next.js using ...
- `motion-framer` [refs, scripts, assets] - Modern animation library for React and JavaScript. Create smooth, production-ready animations with motion components, variants, gestures ...
- `motion-patterns` - Production-ready animation patterns for React / Next.js — button, modal, toast, stagger, page transitions, exit animations, scroll, and layout — ...
- `optimize-web-animations` [refs] - Profile, audit, and optimize frontend page performance with emphasis on animation work, memory-leak risks, long-session slowdowns, CSS animations, ...
- `paint-ink-on-scroll` - Animate a transparent background drawing as it first enters the viewport.
- `paper-cinder-transition` - Change between pages, chapters or scenes with a paper-burn transition, a ragged ember line that sweeps across the frame, chars the old page ahead of ...
- `pointer-trail-emitter` - Build a cursor trail whose spacing stays constant at any hand speed, by emitting motes per unit of distance travelled rather than on a timer, so a ...
- `project-scan-ui` [assets] - Animate a laser-like optical scan from a Three.js subject into a glass UI, with a shared reveal edge, directional motion blur, timed words and rules, ...
- `project-surface-dot-grids` - Create perspective-correct dotted scans on windows, walls and floors in Three.js or tracked footage.
- `react-spring-physics` [refs, scripts, assets] - Physics-based animation library combining React Spring (spring dynamics, gesture integration, 60fps animations) and Popmotion (low-level composable ...
- `refract-liquid-glass` - Build sharp, draggable liquid-glass panels that bend a live backdrop through a rounded glass lip.
- `relight-windblown-portraits` - Create a portrait with Seedream 5.5, isolate a true transparent PNG, relight it on pointer movement and animate windblown strands with anchored ...
- `remove-animations` - Find the animations an interface doesn't need and remove them — motion on keyboard actions, high-frequency surfaces, functional data, and decoration ...
- `reveal-hover-effect` - Build cursor-following spotlight reveals that expose a second aligned image through a soft radial mask.
- `reveal-ink-on-hover` - Build a local ink-proof reveal under the pointer on a painting or transparent cutout, with aligned artwork, soft brush edges, touch interaction and a ...
- `review-animations` - Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy.
- `rive-interactive` [refs, scripts, assets] - State machine-based vector animation with runtime interactivity and web integration.
- `scroll-fisheye-dolly-zoom` - Use for a scroll or pinch camera that widens from a normal lens into a mild fisheye while the rider, vehicle or portrait stays framed.
- `scroll-mesh-survey` - Scrub a narrow topology scan across a visible 3D object and its companion editorial figures.
- `scroll-progress-timeline` - Turn any ordered process into a data-driven vertical or horizontal scroll story with a base line, progress fill, active step states, responsive ...
- `scroll-reveal-libraries` [refs, scripts, assets] - Simple scroll-triggered reveal animations using AOS (Animate On Scroll).
- `scroll-scrubbed-object-handoff` [refs] - Choreograph a reversible scroll handoff between layered illustrations, transforming a held object into multiple moving pieces that land in a second ...
- `scroll-scrubbed-visual-sequence` - Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG, ...
- `scroll-scrubbed-word-reveal` - Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and ...
- `scroll-world-storytelling` - Turn an article, case study, brand narrative, product journey, or long-form story into a cinematic scroll-driven landing page using one of three ...
- `scvelo` [refs, scripts] - Performs RNA velocity analysis with scVelo from spliced and unspliced single-cell RNA counts.
- `shaders-cursor-ripples` [assets] - Add cursor-following fluid WebGPU distortion over an existing image with the Shaders library's ImageTexture and CursorRipples components.
- `staggered-word-reveal` - Create subtle editorial word-by-word text reveal animations where each word fades and rises into place once it enters the viewport.
- `stitched-full-page-capture` [scripts] - Capture or repair reliable full-page screenshots for lazy-loaded, scroll-animated, Framer, WebGL/canvas, or reveal-heavy web pages.
- `tellurium` [refs, scripts, assets] - Simulates biochemical kinetic models from SBML or Antimony with Tellurium and libRoadRunner, checks model units, compares deterministic parameter ...
- `video-to-superprompt` [refs] - Turn a reference video into a super detailed recreation or inspiration prompt.
- `woodland-chapter-cameras` - Stage a live Three.js valley with a creek, instanced trees and layered fog across a hero, story chapter and footer using distinct scroll-driven ...

### 2. Designing and UI/UX (152 skills)

Skills for visual design, user interface, user experience, branding and accessibility.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `frontend-design` | Known top skill in this sector; 1 file | Create distinctive, production-grade frontend interfaces with high design quality. |
| `ui-ux-pro-max` | Known top skill in this sector; has references; has scripts; 92 files | UI/UX design intelligence for web, mobile, and desktop. |
| `brand-guidelines` | Known top skill in this sector; has references; 2 files | Use when writing or enforcing brand guidelines (colors, typography, logo rules, imagery, tone of voice), or checking an asset against them. |
| `apple-hig-expert` | Known top skill in this sector; has references; has scripts; 6 files | Use when designing or reviewing iOS, macOS, watchOS or visionOS UI against Apple's Human Interface Guidelines, including Liquid Glass, contrast and ... |
| `accessibility` | Known top skill in this sector; 1 file | Design, implement, and audit accessible UI to WCAG 2.2 Level AA across Web, iOS, and Android — semantic ARIA roles and labels, accessibility traits ... |
| `21st-ui-build` | Known top skill in this sector; 2 files | Build or substantially change production UI using the current project's design context, existing components, and grounded 21st inspiration. |
| `21st-ui-review` | Known top skill in this sector; 2 files | Review existing UI against the project's design context, accessibility expectations, responsive behavior, interaction quality, and high-confidence ... |

**All skills in this sector**

- `21st-design-sync` - - Look at the current project's design (its shadcn / Tailwind CSS variables and color tokens) and publish it to the 21st.dev community as a shareable ...
- `21st-ui-build` - Build or substantially change production UI using the current project's design context, existing components, and grounded 21st inspiration.
- `21st-ui-explore` - Explore and compare multiple meaningfully different UI directions grounded in the current project's design system and 21st inspiration.
- `21st-ui-review` - Review existing UI against the project's design context, accessibility expectations, responsive behavior, interaction quality, and high-confidence ...
- `a11y-audit` [refs, scripts, assets] - Use for any accessibility audit or a11y fix (WCAG 2.2 A/AA, color contrast, compliance report, CI check) in React, Next.js, Vue, Angular, Svelte or ...
- `accessibility` - Design, implement, and audit accessible UI to WCAG 2.2 Level AA across Web, iOS, and Android — semantic ARIA roles and labels, accessibility traits ...
- `accessibility-engineering` [refs, scripts] - Audits existing interfaces for WCAG 2.2 AA conformance and remediates the violations found.
- `adaptyv` [refs] - Uses the Adaptyv Bio Foundry API and Python SDK to design protein characterization experiments, estimate costs, submit sequences, monitor laboratory ...
- `agency-grid-layout-minimal` - Create a minimal agency design system with a disciplined editorial grid, oversized typography, quiet uppercase utility labels, restrained image ...
- `align-diagonal-guides` [assets] - Align vertical guide lines to responsive content edges.
- `alphagenome` [refs, scripts] - Looks up precomputed AlphaGenome Atlas effects for any GRCh38 single-nucleotide variant (AVI score with Phred and 18 SHAP feature attributions, plus ...
- `apple-design` - Apple's approach to interface design and fluid, physical motion, translated for the web.
- `apple-hig-expert` [refs, scripts] - Use when designing or reviewing iOS, macOS, watchOS or visionOS UI against Apple's Human Interface Guidelines, including Liquid Glass, contrast and ...
- `architecture-patterns` - Implement proven backend architecture patterns including Clean Architecture, Hexagonal Architecture, and Domain-Driven Design.
- `audit-ai-design-slop` - Audit websites, apps, screenshots, mockups, and design code for harmful AI-design clichés, generic generated defaults, and established UI defects.
- `banner-design` [refs] - Design banners for social media, ads, website heroes, creative assets, and print.
- `base-ui-react` [refs, scripts, assets] - MUI Base UI unstyled React components with Floating UI.
- `beautiful-shadows` - Apply exact Tailwind arbitrary shadow utilities for polished, layered neutral elevation.
- `better-accessibility` - Reviews and fixes keyboard and focus behavior, ARIA, accessible names, forms, screen-reader announcements, motion and zoom against WCAG 2.2.
- `better-colors` - Builds and checks color systems by generating palettes, naming semantic tokens, converting between formats and measuring contrast.
- `better-interface` - Reviews a screen, flow or whole interface across accessibility, layout, writing, typography, color, UI polish and motion, and returns one ranked ...
- `better-layout` - Sets grouping, alignment, reading order, responsive structure and room for translated text, so a layout holds up when it is resized, translated or ...
- `better-typography` - Sets and reviews how text renders, from the type scale and spacing to font features, wrapping, truncation and punctuation.
- `better-ui` - Polishes surfaces and icons with exact values for border radius, optical alignment, shadows and icon states.
- `brand` [refs, scripts] - Brand voice, visual identity, messaging frameworks, asset management, brand consistency.
- `brand-discovery` [refs] - Run a structured, resumable multi-session brand identity interview across 8 modules (purpose, positioning, audience, personality, voice, narrative, ...
- `brand-guidelines` [refs] - Use when writing or enforcing brand guidelines (colors, typography, logo rules, imagery, tone of voice), or checking an asset against them.
- `break-ui` - Try to break a piece of UI by feeding it worst-case data — long names, unbreakable emails, one-letter names, missing fields, huge counts, zero items, ...
- `build-daily-inspiration-sites` [refs, scripts] - Turn a completed daily UI inspiration capture into exactly five original landing-page builds, one per separate Codex task, using Sites.
- `build-design` - Builds UI from a Figma file or a design image so it matches the design, using the project's existing tokens and components.
- `build-game-changelog` [refs] - Design, implement, backfill, audit, and release in-game changelogs with contiguous versioning, deployment provenance, menu-state navigation, ...
- `build-lens-raindrops` [assets] - Add camera-space water drops, rain on glass and windshield beads that bend the live scene.
- `build-wayfinder-hud` [assets] - Design and implement a responsive fantasy game HUD with a compass minimap, character portrait and vitals, equipped skill icons and a transparent game ...
- `chaos-engineering` [refs, scripts, assets] - Use before running a chaos experiment, gameday or fault injection, or after one to write it up.
- `character-turnaround-sheet` [refs, assets] - Design an original game or web character and make the pictures a 3D model is built from - a written brief, a mood board made from words, a few ...
- `cirq` [refs] - Google quantum computing framework. Use when targeting Google Quantum AI hardware, designing noise-aware circuits, or running quantum ...
- `clean-minimal-beige-light-mode` - Create a clean minimal beige light-mode design system with warm neutral shells, quiet process grids, restrained accent color, and elegant ...
- `codebase-design` - Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportunities, decide ...
- `company-logos` - Use Iconify Simple Icons logos (64x64) instead of text logos.
- `compose-a-woodland-landing-page` - Compose a Sylva-style botanical landing page as a six-chapter field guide, alternating light editorial spreads, dark participation cards and live ...
- `compose-multiplatform-patterns` - Compose Multiplatform and Jetpack Compose patterns for KMP projects — state management, navigation, theming, performance, and platform-specific UI.
- `corner-diagonals` - Apply diagonal-cut corners and chamfered edges to buttons, cards, panels, and container shells.
- `cpo-advisor` [refs, scripts] - Product leadership: PMF measurement, product vision, portfolio investment, product org design, board product reporting.
- `culture-architect` [refs] - Use when defining company values, turning them into behaviors, assessing culture health or designing rituals.
- `daily-ui-inspiration-capture` - Create a recurring daily UI inspiration capture. Use when the user asks to run, refresh, package, or validate dated UI inspiration bundles, ...
- `dark-blue-contrasting-clean` - Create a dark-blue clean design system with strong contrast, cobalt gradient feature blocks, crisp framed structure, and restrained premium glow.
- `design` [refs, scripts] - Comprehensive design skill: brand identity, design tokens, UI styling, logo generation (55 styles, Gemini, Atlas Cloud, MuAPI, or UberLLM AI), ...
- `design-action-combat` - Design, implement, tune, or test readable tactical action combat for web games.
- `design-first-ui-prompting` - Use when you need design-first, spec-driven, skimmable prompts for UI generation.
- `design-game-encounters` - Design, implement, tune, or test Three.js action-game encounters.
- `design-glass-game-hud` - Design translucent toolbars, anchored inspectors and upgrade menus over moving 3D gameplay.
- `design-neoclassical-pages` - Translate painted and engraved references into responsive neoclassical landing pages with paper surfaces, editorial type and working HTML controls.
- `design-qa` [refs, scripts, assets] - Use when a UI screen, page or component is about to be called done, handed off or shipped, or when generated UI looks generic or half-finished.
- `design-review` [refs, assets] - 7-phase frontend design review with accessibility (WCAG 2.1 AA), responsive testing, visual polish.
- `design-spatial-ar-readouts` - Design augmented-reality typography, measurement brackets, reticles and status shapes for moving first-person footage.
- `design-system` - Generate a design system from an existing codebase or audit one for visual consistency: extract tokens (colors, typography, spacing, shadows) into ...
- `design-system-creation` - / Creates comprehensive design systems with typography, colors, components, and documentation for consistent UI development.
- `dev-team` - Simulate a collaborative dev team session where multiple role-based personas (PM, Architect, Developer, QA) respond to the same problem together in ...
- `dither-background` - Create a dark monochrome procedural background with enlarged square pixels and visible Bayer-style ordered dithering.
- `dither-laser-dark-mode` - Create a dark premium design system that combines near-black surfaces, subtle ordered-dither texture, and a thin accent-colored laser atmosphere.
- `emil-design-eng` - Emil Kowalski's design-engineering philosophy for UI polish, component design, animation decisions, and the invisible details that make software feel ...
- `experiment-designer` [refs, scripts] - Plan A/B tests and product experiments: hypotheses, sample size, priority, reading results.
- `experimental-design` [refs, scripts] - Designs experiments and studies BEFORE data is collected — choosing a design, randomizing, blocking, and laying out treatment combinations so results ...
- `feature-dev` - Automate 7-phase feature development with specialized agents (code-explorer, code-architect, code-reviewer).
- `form-cro` [refs, scripts] - Use when a lead, contact, demo or checkout form is underperforming or being designed, before changing fields.
- `framed-tech-dark-border-gradient` - Create a framed dark technical design system with border-gradient shells, asymmetrical grid panels, mono utility labeling, and restrained monochrome ...
- `frontend-design` - Create distinctive, production-grade frontend interfaces with high design quality.
- `frontend-design-direction` [scripts] - Set an ECC-specific frontend design direction for production UI work.
- `frontend-ui-engineering` [refs] - Builds production-quality, accessible, responsive user-facing UIs.
- `funky-purple-container-tech` - Create a dark container-led technical design system with fuchsia-purple accents, layered rounded shells, crisp frame lines, and playful futuristic ...
- `generate-reference-inspired-brand-worlds` [refs, assets] - Generate multiple original brand campaign worlds from a supplied visual reference while controlling how close the new work feels without copying ...
- `glass-dark-mode-clock` - Create a dark glass design system with frosted shells, soft beam grids, circular clock-like calibration dials, and precise sci-fi instrument framing.
- `glass-dark-ui` - Build dark-mode glassmorphism interfaces with readable contrast, frosted surfaces, and gradient borders using a pseudo-element mask.
- `grill-me` - A relentless interview to sharpen a plan or design.
- `grill-with-docs` - A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.
- `healthcare-emr-patterns` - EMR/EHR development patterns for healthcare applications.
- `high-contrast-skeuomorphic-clean` - Create a high-contrast clean skeuomorphic design system with molded dark surfaces, crisp light separation, tactile inset depth, and restrained signal ...
- `illustration-flat` [refs, scripts] - /- Draws flat vector illustrations as SVG cards (480x360): slim, long-limbed people acting out one design or coding moment with one hero prop.
- `illustration-flat-with-black` [refs, scripts] - /- Draws flat vector spot illustrations of tall, long-legged people doing design and coding things, with solid black as a main colour.
- `illustration-framed-panel` [refs, scripts] - Draws original design-and-coding scenes as SVG cards (480x360) in a framed-panel cartoon style.
- `illustration-halftone-line` [refs, scripts] - Draws hand-authored SVG spot illustrations in a halftone line style for design and coding scenes.
- `illustration-ink-sketch` [refs, scripts] - Draws hand-inked cartoon critters and living objects as SVG cards (480x360), each acting out a coding or design idea.
- `illustration-isometric-mono` [refs, scripts] - /- Draws true-isometric diorama illustrations of developer and design workspaces in one green ramp, generated as SVG with a bundled scene kit.
- `illustration-line-interior` [refs, scripts] - Draws original hand-written SVG spot scenes in the Line interior style, wide airy rooms or terraces where slim, realistic people do design and coding ...
- `illustration-one-line` [refs, scripts] - Draws original hand-written SVG spot illustrations in the One-line style, joyful action figures doing design and coding work.
- `illustration-outlined-cartoon` [refs, scripts] - /- Draws original hand-authored SVG spot illustrations in an outlined cartoon style for design and coding subjects.
- `illustration-teal-spot` [refs, scripts] - /- Draws original spot illustrations of one hero object as SVG cards (480x360) in a teal-on-white style.
- `illustration-two-colour-brush` [refs, scripts] - /- Draws original design and coding scenes as hand-authored SVG cards (480x360) in a two-colour brush-marker style.
- `illustration-vintage-emblem` [refs, scripts] - /- Draws original hand-authored SVG badge illustrations in a vintage emblem style for design and coding subjects.
- `impeccable` [scripts] - Use when the user wants to design, redesign, shape, critique, audit, polish, simplify, harden, animate, or otherwise improve a frontend interface: ...
- `improve-codebase-architecture` - Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- `infographics` [refs, scripts] - Creates and reviews infographics with Nano Banana 2 via OpenRouter.
- `interaction-design` - Creates intuitive user experiences through feedback patterns, microinteractions, and accessible interaction design.
- `interface-review` - Reviews a branch, pull request or uncommitted change for the interface problems it introduced or regressed, across accessibility, layout, writing, ...
- `interview-system-designer` [refs, scripts, assets] - Use when designing a hiring loop, competency matrix, scoring rubric or question bank, or checking interviewer calibration.
- `ios-icon-gen` [scripts] - Generate iOS app icons as PNG imagesets for Xcode asset catalogs from SF Symbols (5000+ Apple-native) or Iconify API (275k+ open source icons from ...
- `jpa-patterns` - JPA/Hibernate patterns for entity design, relationships, query optimization, transactions, auditing, indexing, pagination, and pooling in Spring ...
- `kpi-dashboard-design` - Designs effective KPI dashboards with proper metric selection, visual hierarchy, and data visualization best practices.
- `lab-hardware-cad` [refs, scripts, assets] - Designs custom laboratory hardware as parametric build123d models and exports fabrication artifacts as STEP, STL, and DXF files - microfluidic chips ...
- `landing-page` - Use when designing or rewriting a high-converting landing page (single-offer page) for SaaS/apps/services.
- `landing-page-to-tutorial` [refs, scripts] - Run the whole chain for a long YouTube tutorial (15 to 25 minutes) that starts by designing and building landing pages with a coding model and ends ...
- `learn-taste` - Turn a session's design corrections into rules, with their why, in DESIGN.md, a project skill, or a lint check.
- `light-mode-paper-technical` - Create a light-mode technical design system with warm paper surfaces, dark outer framing, subtle diagonal texture, precise bracketed geometry, and ...
- `liquid-glass-design` - iOS 26 Liquid Glass design system — dynamic glass material with blur, reflection, and interactive morphing for SwiftUI, UIKit, and WidgetKit.
- `loop-design-check` - Design a goal-oriented agent loop or review one for failure modes: spinning, Goodhart-gaming the verifier, or running a wrong answer to completion.
- `make-interfaces-feel-better` - Apply concrete design-engineering details that make interfaces feel polished.
- `maz-ui` [refs] - Maz-UI v4 - Modern Vue & Nuxt component library with 50+ standalone components, composables, directives, theming, i18n, and SSR support.
- `mobile-first-design` - Designs responsive interfaces starting from mobile screens with progressive enhancement for larger devices.
- `model-threejs-control-icons` - Model and light detailed Three.js icons for small interface controls.
- `moss-glass-controls` - Build Sylva-style dark glass action pills and woodland cards with an inset rim, pale icon well and a gradient that travels around the edge on hover.
- `neoclassical-ledger-ui` - Design parchment editorial interfaces with neoclassical object paintings, ledger typography and printed rules.
- `nested-container-clean-agency` - Create a clean agency design system built from nested containers, with an outer editorial shell, inset dark feature blocks, rounded premium cards, ...
- `no-ai-design-slop` - Prevent and remove generic AI-generated design defaults, incoherent visual choices, and established UI defects while creating, revising, or reviewing ...
- `observability-designer` [refs, scripts, assets] - Use when adding metrics, logs and traces to a service, fixing noisy alerts or designing dashboards.
- `orange-clean-paper-saas` - Create a clean paper-toned SaaS design system with warm neutrals, orange accent signals, rounded premium forms, and polished product illustration ...
- `paywall-upgrade-cro` - Use when designing or fixing an in-app paywall, upgrade modal, feature gate or trial-expiry screen.
- `pick-ui-library` - Pick the library for a frontend task from a curated list — primitives, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and ...
- `primer-design` [refs, scripts, assets] - Designs and audits PCR and RT-qPCR primers with Primer3, explicit thermodynamic conditions, reference-based off-target amplification searches, and ...
- `prototype` - Build a throwaway prototype to answer a design question.
- `pydeseq2` [refs, scripts] - Performs bulk RNA-seq differential expression analysis with PyDESeq2, including count validation, formula designs, explicit contrasts, Wald tests, ...
- `quality-manager-qms-iso13485` [refs, scripts] - Build or maintain an ISO 13485 medical device QMS: design, documentation, CAPA, audit prep.
- `rain-on-controls` [assets] - Make rain visibly hit buttons, pills and navigation, gather on curved edges and release as moving drops.
- `referral-program` [refs, scripts] - Use when designing or fixing a referral, affiliate or ambassador program, before setting rewards.
- `responsive-web-design` - Builds adaptive web interfaces using Flexbox, CSS Grid, and media queries with a mobile-first approach.
- `scientific-brainstorming` [refs, scripts] - Facilitates evidence-aware scientific ideation with independent generation, structured discussion, explicit assumptions, transparent evaluation, ...
- `scientific-critical-thinking` [refs] - Evaluates scientific claims and evidence quality. Applies to experimental design validity, biases and confounders, statistical interpretation, ...
- `scientific-visualization` [refs, scripts, assets] - Creates and audits truthful, accessible, publication-ready scientific figures with Matplotlib, Seaborn, or Plotly.
- `segmented-field-menu` - Create an inset upper-right navigation dock with compact icon-and-label segments, a pale selected segment and a matching footer dock for an editorial ...
- `senior-data-engineer` [refs, scripts] - Data pipelines: Airflow DAGs, Spark, dbt, Kafka, ETL/ELT, data quality checks.
- `sequential-thinking` - Systematic step-by-step reasoning with revision and branching.
- `shade-glass-button-press` - Add fingertip-local press deformation and a refractive release wave to a glass button.
- `signup-flow-cro` [refs, scripts] - Use when signup, registration or trial-start conversion is low or a signup flow is being designed.
- `skeuomorphic-ui` - Create skeuomorphic web UI surfaces with layered gradients, stacked inner and outer shadows, reflective gradient borders, micro texture, and embossed ...
- `software-factory` - Shared language for designing a software factory: the tasks it runs and the services it plugs into.
- `solar-duotone-bold` - Use Iconify Solar Duotone Bold icon style.
- `spline-interactive` [refs, scripts, assets] - Browser-based 3D design tool with visual editor, animation, and web export.
- `split-layout-technical` - Create a technical split-screen design system with dual panels, fine frame lines, mono metadata, quiet editorial typography, and premium inset ...
- `sylva-field-guide-layout` - Lay out a botanical editorial UI with continuous vertical rules, sparse diagonal guides, large lightweight typography and aligned chapter labels and ...
- `tailwindcss` - Use when designing/implementing UI with Tailwind CSS (layout, typography, responsive, theming, component patterns).
- `tech-green-dark-mode-modern` - Create a modern dark-mode technical design system with matte-black surfaces, emerald signal accents, mono system labeling, framed dashboard cards, ...
- `technical-specification` [refs] - Creates detailed technical specifications for software projects covering requirements, architecture, APIs, and testing strategies.
- `technical-wireframe-info-layout` - Create a monochrome technical wireframe design system with exploded 3D structure, connector annotations, sparse information labels, and precise dark ...
- `ui-canvas` - Preview a UI component mockup in a local browser canvas where the human directly edits it (move, resize, edit text, delete, restyle), switches ...
- `ui-demo` - Record polished UI demo videos using Playwright. Use when the user asks to create a demo, walkthrough, screen recording, or tutorial video of a web ...
- `ui-design-system` [refs, scripts, assets] - Use when building a design system: tokens, component docs, responsive scales or developer handoff. Generates tokens with design_token_generator.py.
- `ui-styling` [refs, scripts] - Create beautiful, accessible user interfaces with shadcn/ui components (built on Radix UI + Tailwind), Tailwind CSS utility-first styling, and ...
- `ui-to-vue` - Use when the user has UI screenshots or design exports that need batch conversion into Vue 3 components, especially with Vant, Element Plus, or Ant ...
- `ui-ux-pro-max` [refs, scripts] - UI/UX design intelligence for web, mobile, and desktop.
- `understand-figma` - Analyze a Figma file via the Figma REST API and generate an interactive design knowledge graph (pages, screens, components, component sets, ...
- `unicorn-studio` - Use when embedding and customizing Unicorn Studio interactive animations on the web (embed, responsive sizing, performance, layering with UI, ...
- `url-to-motion-design` [refs, scripts] - Turn a launch film, product video or post at a URL (an X or Twitter post, YouTube, Vimeo, a direct video link) into Fil HTML motion scenes.
- `ux-researcher-designer` [refs, scripts, assets] - UX research: personas, journey maps, usability test plans, synthesis. Use whenever the user asks who their users are or why they struggle.

### 3. AI, Machine Learning and Agents (203 skills)

Skills for AI models, prompts, agents, evaluation, data science and analytics.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `agent-eval` | Known top skill in this sector; 1 file | Head-to-head comparison of coding agents (Claude Code, Aider, Codex, etc.) on custom tasks with pass rate, cost, time, and consistency metrics. |
| `agent-memory` | Known top skill in this sector; has references; has scripts; has assets; 10 files | Use when an agent keeps relearning the same correction, CLAUDE.md has grown unreadable, or you need to trace where a remembered rule came from. |
| `agent-harness` | Known top skill in this sector; has references; has scripts; has assets; 28 files | Use when an agent should drive a goal in one of this repo's domains to a verified close, before starting the work. |
| `agent-workflow-designer` | Known top skill in this sector; has references; has scripts; 3 files | Use when architecting a multi-step LLM or agent pipeline, choosing single vs multi-agent, or fixing context bloat and broken handoffs. |
| `agentic-engineering` | Known top skill in this sector; 1 file | Operate as an agentic engineer using eval-first execution, decomposition, and cost-aware model routing. |
| `deep-learning-book` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 35 files | Use when studying or applying Goodfellow, Bengio and Courville's Deep Learning, or asking if its advice still holds. |

**All skills in this sector**

- `13c-metabolic-flux` [refs, scripts, assets] - Estimates intracellular metabolic fluxes from steady-state carbon-13 isotope-tracing measurements using validated atom maps, mfapy isotope ...
- `21st-ai` - - Generate and iterate on UI with 21st AI from the terminal via the `21st` CLI (`@21st-dev/cli`): sketch a UI from a prompt, preview the variants in ...
- `aeon` [refs] - This skill should be used for time series machine learning tasks including classification, regression, clustering, forecasting, anomaly detection, ...
- `agent-architecture-audit` - Full-stack diagnostic for agent and LLM applications.
- `agent-decision-receipts` [refs, scripts] - Use when an autonomous agent takes a side-effecting action (deploy, delete, pay, grant access) that may need proving later, or for EU AI Act Art.
- `agent-designer` [refs, assets] - Design multi-agent systems (supervisor, swarm, pipeline) and tool schemas; find bottlenecks in run logs.
- `agent-eval` - Head-to-head comparison of coding agents (Claude Code, Aider, Codex, etc.) on custom tasks with pass rate, cost, time, and consistency metrics.
- `agent-governance` [refs] - Use this skill when building AI agents that call external tools, implementing policy-based access controls, adding semantic intent classification, ...
- `agent-harness` [refs, scripts, assets] - Use when an agent should drive a goal in one of this repo's domains to a verified close, before starting the work.
- `agent-harness-construction` - Design and optimize AI agent action spaces, tool definitions, and observation formatting for higher completion rates.
- `agent-instructions` [refs] - Use when creating or updating agent instruction files (AGENTS.md for Pi, copilot-instructions.md for Copilot, per-path guides, or AGENTS.md router) — ...
- `agent-launcher-orchestrator` [scripts] - Use when someone wants to build, launch, grade or schedule a Claude Managed Agent in their own Anthropic account ('build me an agent', 'run this ...
- `agent-memory` [refs, scripts, assets] - Use when an agent keeps relearning the same correction, CLAUDE.md has grown unreadable, or you need to trace where a remembered rule came from.
- `agent-payment-x402` - Add x402 payment execution to AI agents with per-task budgets, spending controls, and non-custodial wallets.
- `agent-protocol` [refs] - Use when C-suite advisor agents need to call each other or run a multi-role meeting.
- `agent-regression-evals` [refs, scripts, assets] - Use before shipping any agent, prompt, model or tool change, or when a pass-rate drop needs a verdict.
- `agent-run-forensics` [refs, scripts, assets] - Use when asked why an agent did something, what a past session or run changed, whether tests really passed, or to verify a session summary.
- `agent-self-evaluation` [refs, scripts] - Use after completing any non-trivial task. The agent self-rates its output on 5 axes — accuracy, completeness, clarity, actionability, conciseness — ...
- `agent-sort` - Build an evidence-backed ECC install plan for a specific repo by sorting skills, commands, rules, hooks, and extras into DAILY vs LIBRARY buckets ...
- `agent-supply-chain` [refs] - Use this skill when generating SHA-256 integrity manifests for agent plugins, verifying that installed plugins match their manifests, detecting ...
- `agent-workflow-designer` [refs, scripts] - Use when architecting a multi-step LLM or agent pipeline, choosing single vs multi-agent, or fixing context bloat and broken handoffs.
- `agenthub` [refs, scripts] - Run several agents on one task in parallel and keep the best result: faster code, copy variants, research angles.
- `agentic-engineering` - Operate as an agentic engineer using eval-first execution, decomposition, and cost-aware model routing.
- `agentic-eval` [refs, assets] - Use when designing or implementing an evaluation loop for AI agent outputs — reflection loops, evaluator-optimizer pipelines, LLM-as-judge scoring, ...
- `agentic-os` - Build persistent multi-agent operating systems on Claude Code.
- `ai-act-readiness` - EU AI Act readiness: risk tier, duties, deadlines. Load whenever AI ships in the EU or the user asks if the Act applies.
- `ai-decision-authority` - Use before letting AI or an agent act on a marketing or GTM task without human review, or when writing an AI review policy.
- `ai-first-engineering` - Engineering operating model for teams where AI agents generate a large share of implementation output.
- `article-prompts-to-skills` [refs] - Convert an article, tutorial, or prompt pack into focused reusable AgentSkills, one independent capability per skill, with portable instructions, ...
- `astropy` [refs] - Core Python library for astronomy and astrophysics workflows that need Astropy APIs, including units/quantities, coordinates, FITS I/O, tables, time ...
- `autonomous-agent-harness` - Transform Claude Code into a fully autonomous agent system with persistent memory, scheduled operations, computer use, and task queuing.
- `autonomous-loops` - Patterns and architectures for autonomous Claude Code loops — from simple sequential pipelines to RFC-driven multi-agent DAG systems.
- `autoskill` [refs, scripts] - Analyzes user-requested Screenpipe history windows to detect repeated research workflows, match existing scientific skills, and stage new skill ...
- `bengali-nlp` - Bengali (Bangla) text processing patterns including Unicode normalization, script detection, tokenization, conjunct handling, and Bangla-specific NLP ...
- `board` - Use to post or read messages on the AgentHub coordination board between competing agents.
- `boardroom` - Use for /c-level-agents:boardroom, or a decision spanning several executive domains (a pricing change, raise vs cut).
- `brief` - Use for /c-level-agents:brief, or to frame a strategic question (options, assumptions, success criteria) as a one-page brief before deliberation.
- `bulk-rnaseq` [refs, scripts] - Prepares bulk RNA-seq FASTQ, Salmon, STAR or featureCounts output for gene-level differential expression.
- `c-level-agents` - Use when the founder wants a virtual executive team or a /c-level-agents command.
- `caio-review` - Use for /c-level-agents:caio-review, or to challenge a plan involving AI (no eval set, API vs fine-tune vs self-host, EU AI Act class).
- `capacity-planner` [refs, scripts, assets] - Size an ops or support team and plan headcount: Erlang C queue models, utilization risk, hiring order.
- `cellxgene-census` [refs] - Queries the CZ CELLxGENE Census programmatically for versioned public single-cell and spatial transcriptomics data.
- `chief-ai-officer-advisor` [refs, scripts] - Use for AI strategy decisions: API vs fine-tune vs build, EU AI Act or US state risk classification, when self-hosting pays off, or AI hiring order.
- `cinematic-shot-prompting` [refs, scripts] - Use when creating camera movement, cinematic angles, or motion prompts for AI video generators like Runway Gen-3, Kling, and Luma.
- `claude-coach` [refs, scripts] - Use when the user wants to get better at using Claude ('coach me', 'teach me Claude tricks', 'make me a power user').
- `claude-handoff` - Hand the current conversation off to a fresh background agent that picks up the work immediately.
- `claude-hook-writer` [refs] - Expert guidance for writing secure, reliable, and performant Claude Code hooks - validates design decisions, enforces best practices, and prevents ...
- `codebase-onboarding` - Analyze an unfamiliar codebase and generate a structured onboarding guide with architecture map, key entry points, conventions, and a starter ...
- `codex-gpt-image-2-5-flare` [scripts] - Generate or edit artwork with built-in Codex image gen, especially transparent PNG ornaments, game sprites, emblems, and UI graphics.
- `coding-agent-rollout` [refs, scripts, assets] - Roll out Claude Code to a team: shared or managed settings, MCP and plugin approval, layered CLAUDE.md, adoption.
- `collab-proof` [refs] - Use for /collab-proof or a session retrospective on what Claude contributed versus what the user drove.
- `constraint-driven-development` [refs, scripts] - Establishes a project's quality bar as a written contract and stops agents quietly lowering it.
- `context-budget` - Routes live context checks to the native Codex or Claude Code meter without scanning files, and performs a bounded static component audit only when ...
- `context-engine` [refs] - Use when starting a C-suite advisor session, when company context is missing or older than 90 days, or before company data goes to an external ...
- `context-engineering` - Optimizes agent context setup. Use when starting a new session, when agent output quality degrades, when switching between tasks, or when you need to ...
- `continuous-agent-loop` - Patterns for continuous autonomous agent loops with quality gates, evals, and recovery controls.
- `cost-aware-llm-pipeline` - Cost optimization patterns for LLM API usage — model routing by task complexity, budget tracking, retry logic, and prompt caching.
- `cost-tracking` - Track and report Claude Code token usage, spending, and budgets from the local ECC cost-tracker metrics log.
- `counterparty-channel-discipline` [refs] - Per-channel strict prompts, mention gating, silent observation, and a communication autonomy policy for agents that sit in shared channels with ...
- `cross-eval` - Use for /c-level-agents:cross-eval, or when a high-stakes memo needs independent review by several models before the boardroom.
- `cs-onboard` [refs] - Use when setting up the C-suite advisors for the first time, or when company context is missing or stale after a raise or pivot.
- `cto-advisor` [refs, scripts] - CTO decisions: tech debt, architecture direction, scaling the engineering team, technology evaluation, DORA metrics.
- `data-scraper-agent` - Build a fully automated AI-powered data collection agent for any public source — job boards, prices, news, GitHub, sports, anything.
- `decide` - Use for /c-level-agents:decide, or right after the founder approves a boardroom memo, to log it as a durable decision.
- `deep-learning-book` [refs, scripts, assets] - Use when studying or applying Goodfellow, Bengio and Courville's Deep Learning, or asking if its advice still holds.
- `deepchem` [refs, scripts] - Builds molecular property prediction and MoleculeNet workflows with DeepChem, including SMILES featurization, scaffold or grouped holdouts, masked ...
- `deepseek-harness-setup` - Install and operate Everything Claude Code (ECC) on the DeepSeek Harness (DSH): native skill roots (~/.dsh/skills, .agents/skills), the ...
- `delegate-my-work` [refs] - Interview employees to identify recurring daily work, office workflows, and repetitive tasks that can be automated, co-piloted, or supported by AI.
- `delivery-gate` - Stop hook that blocks Claude from finishing until quality checks pass.
- `devfleet` - Orchestrate multi-agent coding tasks via Claude DevFleet — plan projects, dispatch parallel agents in isolated worktrees, monitor progress, and read ...
- `dmux-workflows` - Multi-agent orchestration using dmux (tmux pane manager for AI agents).
- `energy-procurement` - Procure electricity and natural gas for commercial and industrial facilities: tariff and rate-schedule optimization, demand-charge mitigation, ...
- `esm` [refs, scripts] - Uses the Biohub esm Python SDK for ESM3 protein generation, ESMC embeddings, and ESMFold2 all-atom folding.
- `eu-ai-act-specialist` [refs, scripts] - Use for EU AI Act (Regulation 2024/1689) compliance work: classifying an AI system's risk tier, planning the Art.
- `eval` - Rank finished AgentHub agents by metric or judge. Use when asked which agent won.
- `eval-harness` - Eval-driven development (EDD) framework for AI coding sessions — define capability and regression evals before coding, grade with code-based, ...
- `exploratory-data-analysis` [refs, scripts, assets] - Performs bounded, local exploratory analysis of explicitly supported scientific files.
- `fable-goal` [refs, scripts] - Use when the user wants a /goal prompt rather than the build itself ('/fable-goal', 'turn this into a goal prompt', 'write the prompt that builds ...
- `flowio` [refs, scripts] - Reads, inspects, and writes Flow Cytometry Standard (FCS) 2.0, 3.0, and 3.1 files with FlowIO.
- `folklore-variant-evidence` [refs] - Retrieves ClinGen gene-disease validity assertions for a public gene or disease, and reviews source-linked public evidence and literature for one ...
- `foundation-models-on-device` - Apple FoundationModels framework for on-device LLM — text generation, guided generation with @Generable, tool calling, and snapshot streaming in iOS ...
- `founder-mode` - Use for /c-level-agents:founder-mode, or any founder strategy question that hasn't been routed yet.
- `freeze` - Use for /c-level-agents:freeze, or to put a cooling-off lock on an irreversible decision made under pressure.
- `gan-style-harness` - GAN-inspired Generator-Evaluator agent harness for building high-quality applications autonomously.
- `gateguard` - PreToolUse fact-forcing gate that denies the first Edit/Write/Bash (including MultiEdit and NotebookEdit) attempt until the agent presents concrete ...
- `geomaster` [refs, scripts] - Supports geospatial research workflows for remote sensing, vector and raster GIS, spatial statistics, terrain and network analysis, and machine ...
- `geopandas` [refs, scripts] - Guidance and local audit tools for Python workflows that directly use GeoPandas GeoSeries, GeoDataFrame, spatial operations, or vector-data I/O.
- `grade-iterate` [scripts] - Use when a launched managed agent needs grading against a rubric and improving ('grade my agent', 'is it good enough').
- `handoff` - Compact the current conversation into a handoff document for another agent to pick up.
- `healthcare-eval-harness` - Patient safety evaluation harness for healthcare application deployments.
- `histolab` [refs] - Extracts and preprocesses whole-slide histology image tiles with Histolab.
- `hono-routing` [refs, scripts] - Type-safe Hono APIs with routing, middleware, RPC. Use for request validation, Zod/Valibot validators, or encountering middleware type inference, ...
- `hookify-rules` - Create and configure hookify rules — markdown files with YAML frontmatter that match bash, file, prompt, or stop events by regex or conditions and ...
- `html-to-interaction-prompts` - Convert a supplied HTML page or generated HTML reference into a screenshot-backed article containing multiple reusable interaction prompts.
- `hub-init` - Use for /hub-init, or to start an AgentHub competition: task, agent count and evaluation criteria.
- `hub-status` - Use for /hub-status, or to check AgentHub agent progress, branches and DAG state.
- `hugging-science` [refs, scripts] - Discovers and evaluates scientific datasets, models, methodology posts, and Spaces through the Hugging Science catalog.
- `hypogenic` [refs, scripts, assets] - Plans and audits use of ChicagoHAI HypoGeniC/HypoRefine for LLM-assisted hypothesis generation from labeled text datasets.
- `imaging-data-commons` [refs, scripts] - Queries and downloads public cancer imaging data from NCI Imaging Data Commons.
- `inherit-legacy-style` - Prevent AI style drift on legacy projects by scanning the codebase for implicit conventions, resolving conflicts with the operator one at a time, and ...
- `interview` [scripts] - Use when someone has an agent idea to scope before launch ('help me scope an agent').
- `iso42001-specialist` [refs, scripts] - Use for ISO/IEC 42001 AI management system work: gap analysis against Clauses 4-10, the AI risk register and Annex A controls, or the internal audit ...
- `iterate-until-verified` - Apply a prompt-agnostic execution and verification loop to any substantial task while preserving the original request.
- `ito-inference` - Inspect the availability of model serving on a completed Itô compute booking and, when the canonical backend becomes available, hand off an ...
- `ito-training` - Inspect the availability of ML training on a completed Itô compute booking and, when the canonical backend becomes available, hand off an explicitly ...
- `lamindb` [refs] - Manages biological datasets and models with LaminDB, including artifact registration, lineage tracking, schema validation, Bionty ontology ...
- `lead-intelligence` - AI-native lead intelligence and outreach pipeline. Replaces Apollo, Clay, and ZoomInfo with agent-powered signal scoring, mutual ranking, warm path ...
- `linkedin-analytics` [refs, scripts, assets] - Use when someone asks why their LinkedIn reach dropped, which posts worked, whether a pattern is real or how to test one.
- `living-docs-governance` - Keep a long-lived project's documentation from rotting by assigning existing project docs clear constitution, map, status, and history roles, then ...
- `llm-cost-optimizer` - Use whenever an LLM feature is being built or its costs come up (model choice, prompt caching, token limits, per-feature spend).
- `llm-trading-agent-security` - Security patterns for autonomous trading agents with wallet or transaction authority.
- `llm-wiki` [refs, scripts, assets] - Use when building or maintaining an Obsidian second brain that an LLM keeps up to date, or when ingesting a paper, article or book into it.
- `loop-library` [refs] - Discover, find, compare, audit, repair, adapt, and design repeatable AI-agent loops with explicit triggers, actions, verification, stopping ...
- `matplotlib` [refs, scripts] - Creates and customizes scientific plots with Matplotlib.
- `mdr-745-specialist` [refs, scripts] - Use for EU MDR 2017/745 work: device classification under Annex VIII, technical file gaps (Annex II/III), clinical evaluation, PMS and PSUR cadence, ...
- `memory-engineering` [refs, scripts, assets] - Use before adding memory to an agent or when a memory store keeps growing (long context vs RAG vs graph vs agentic memory, what to expire).
- `merge` - Use to land the winning AgentHub branch, archive the others and clean up worktrees.
- `ml-adoption-playbook` - End-to-end methodology for AI agents and software engineers to add machine learning algorithms to existing non-ML codebases.
- `ml-model-training` [refs] - Train ML models with scikit-learn, PyTorch, TensorFlow.
- `modal` [refs] - Modal is a serverless cloud platform for running Python on demand, including on-demand GPUs.
- `molfeat` [refs] - Featurizes small molecules with Molfeat for QSAR/QSPR, chemical similarity, virtual screening, and molecular ML.
- `multi-ai-consultant` [refs, scripts] - Consult external AIs (Gemini 2.5 Pro, OpenAI Codex, Claude) for second opinions.
- `nano-banana-prompts` [assets] - Generate optimized prompts for Gemini 2.5 Flash Image (Nano Banana).
- `office-hours` - Founder advice after six YC-style questions. Use whenever a founder is stuck or unsure what to ask, or /c-level-agents:office-hours.
- `onboard` - Use for /cs-onboard, or when the virtual C-suite lacks company context. Interviews the founder and writes ~/.claude/company-context.md.
- `onekgpd` [refs, scripts, assets] - Queries the 1000 Genomes Project dataset (3,202 whole-genome-sequenced individuals, GRCh38) at the level of individual participants.
- `open-notebook` [refs, scripts] - Organizes research with the self-hosted Open Notebook alternative to NotebookLM.
- `openclaw-persona-forge` [refs] - 为 OpenClaw AI Agent 锻造完整的龙虾灵魂方案。根据用户偏好或随机抽卡， 输出身份定位、灵魂描述(SOUL.md)、角色化底线规则、名字和头像生图提示词。 如当前环境提供已审核的生图 skill，可自动生成统一风格头像图片。 当用户需要创建、设计或定制 OpenClaw ...
- `openpiv` [refs, scripts] - Performs Particle Image Velocimetry (PIV) analysis with OpenPIV.
- `opensource-pipeline` - Open-source pipeline: fork, sanitize, and package private projects for safe public release.
- `operational-enterprise-ai` - Create or redesign enterprise AI, automation, security, and operations product pages that explain system boundaries, approvals, auditability, ...
- `operator-approval-loop` [refs] - Operator approval contract with internal filing notices for agent-drafted outbound messages, hashed drafts, epoch-keyed decisions, durable delivery ...
- `optimize-for-gpu` [refs] - GPU-accelerates scientific Python on NVIDIA hardware and verifies that the result is correct and faster.
- `pathml` [refs, scripts] - Supports local computational pathology research with PathML: slide loading and tiling, preprocessing and QC, h5path storage, multiplex ...
- `pennylane` [refs] - Builds and differentiates PennyLane quantum circuits, hybrid PyTorch or JAX models, molecular VQE and QAOA workflows.
- `phylogenetics` [refs, scripts] - Builds and analyzes phylogenetic trees using MAFFT multiple sequence alignment, IQ-TREE maximum likelihood with ModelFinder and branch support, and ...
- `pi-agent` [refs] - Builds with and operates Pi, the minimal terminal coding harness.
- `polars` [refs] - High-performance DataFrame library for Python ETL, analytics, and pandas migration.
- `post-mortem` - Use for /c-level-agents:post-mortem, or when a decision hits its 90-day review or kill criteria.
- `product-analytics` [refs, scripts] - Use when defining product KPIs, building metric dashboards, running cohort or retention analysis, or interpreting feature adoption trends across ...
- `product-proof-saas` - Create or redesign SaaS and AI product landing pages where a real workflow, interface, or deterministic demo is the central proof.
- `promote` - Graduate a proven pattern from auto-memory (MEMORY.md) to CLAUDE.md or .claude/rules/ for permanent enforcement.
- `prompt-caching-strategy` - - Optimize LLM prompt caching hit rate to reduce API costs and improve latency.
- `prompt-engineer-toolkit` [refs, scripts] - Use when a marketing team's AI prompts need testing, versioning or governance, before shipping a prompt.
- `prompt-governance` - Use when prompts run in production and need versioning, a registry, A/B tests, regression checks or an eval pipeline.
- `prompt-optimizer` - Analyze draft prompts, detect intent and missing context, match ECC commands, skills, and agents, and output a ready-to-paste optimized prompt with ...
- `pufferlib` [refs, scripts] - Version-aware guidance for PufferLib reinforcement-learning environments, vectorization, policies, PuffeRL training, evaluation, and safe checkpoint ...
- `pydicom` [refs, scripts] - Reads, inspects, writes, transforms, and preflights local DICOM datasets and pixel data.
- `pyhealth` [refs, assets] - Builds and validates PyHealth clinical machine-learning pipelines for EHR, signals, imaging, and medical codes.
- `pymc` [refs, scripts, assets] - Builds and checks Bayesian models with PyMC, including hierarchical models, NUTS MCMC, variational inference, mutable-data predictions, posterior ...
- `pytdc` [refs, scripts] - Provides Therapeutics Data Commons workflows through PyTDC for registry discovery, dataset access, task-aware splits, evaluator metrics, benchmark ...
- `pytorch-lightning` [refs, scripts] - Deep learning framework (PyTorch Lightning / lightning package).
- `pytorch-patterns` - PyTorch deep learning patterns and best practices for building robust, efficient, and reproducible training pipelines, model architectures, and data ...
- `rag-architect` [refs] - Design a RAG pipeline: chunk size, embedding model, vector database and retrieval quality metrics.
- `recommendation-engine` [refs] - Build recommendation systems with collaborative filtering, matrix factorization, hybrid approaches.
- `regex-vs-llm-structured-text` - Decision framework for parsing structured text (quizzes, forms, invoices, receipts, tables) with a hybrid regex-first pipeline — regex extraction ...
- `relsa-severity-assessment` [refs, scripts, assets] - Supports multivariate severity assessment and exploratory endpoint-time score forecasting for laboratory animal studies using the RELSA (RELative ...
- `reverse-prompt` [refs, assets] - Rewrite a rough request into a repository-grounded execution brief before research, planning, or implementation.
- `safety-guard` - Guard against destructive operations with three modes: Careful intercepts dangerous commands (rm -rf, git push --force, DROP TABLE) for confirmation, ...
- `scholar-evaluation` [refs, scripts, assets] - Provides qualitative-first, evidence-traceable developmental review of scholarly works and audit low-stakes research-assessment rubrics with optional ...
- `scientific-schematics` [refs, scripts] - Generates scientific diagram drafts using Nano Banana 2 AI with smart iterative refinement.
- `scientific-thinking-scholar-evaluation` - Structured scholarly-work evaluation for papers, proposals, literature reviews, methods sections, evidence quality, citation support, and ...
- `scikit-bio` [refs] - Biological data toolkit. Sequence analysis, alignments, phylogenetic trees, diversity metrics (alpha/beta, UniFrac), ordination (PCoA), PERMANOVA, ...
- `scikit-learn` [refs, scripts] - Supports machine learning in Python with scikit-learn.
- `scikit-survival` [refs, scripts] - Builds, evaluates, and audits right-censored or competing-risk survival workflows with scikit-survival, including leakage-safe preprocessing, model ...
- `scrum-master` [refs, scripts, assets] - Use for sprint and team analytics: velocity forecasts, sprint health, retrospectives, burndown or blockers.
- `seaborn` [refs] - Creates Seaborn statistical visualizations with pandas integration for distributions, relationships, categorical comparisons, regression displays, ...
- `security-scan` - Scan your Claude Code configuration (.claude/ directory) for security vulnerabilities, misconfigurations, and injection risks using AgentShield.
- `self-eval` - Grade finished work honestly on two axes with a devil's-advocate pass against inflation.
- `self-improving-agent` - Curate what the agent has learned into durable project knowledge.
- `senior-computer-vision` [refs, scripts] - Computer vision models: object detection, segmentation, training a custom model, and optimizing or deploying inference (YOLO, DETR, SAM, ONNX, ...
- `senior-data-scientist` [refs, scripts] - Design experiments and analyze tabular data: A/B tests, causal inference, feature engineering, model evaluation.
- `senior-ml-engineer` [refs, scripts] - Use for putting ML models or LLM features into production: deployment, MLOps, drift monitoring, RAG pipelines, LLM API cost and retries.
- `senior-prompt-engineer` [refs, scripts] - Improve prompts and measure LLM quality: fix inconsistent prompts, build eval sets, score RAG retrieval, check agent tool configs.
- `skill-comply` [scripts] - Visualize whether skills, rules, and agent definitions are actually followed — auto-generates scenarios at 3 prompt strictness levels, runs agents, ...
- `snowflake-development` [refs, scripts] - Use for Snowflake work: SQL, Dynamic Tables, Streams and Tasks, Cortex AI functions and agents, Snowpark Python, dbt on Snowflake, or Snowflake ...
- `spawn` - Launch the competing agents in isolated worktrees. Use when an AgentHub session is set up.
- `spinning-up-deep-rl` - Learn or apply deep reinforcement learning with OpenAI Spinning Up: policy gradients, VPG, PPO, SAC, TD3, DDPG, TRPO.
- `stable-baselines3` [refs, scripts] - Trains and evaluates single-agent reinforcement learning with Stable Baselines3 (PPO, SAC, DQN, TD3, DDPG, A2C), Gymnasium custom environments, ...
- `stage-launch` [scripts] - Use when a managed-agent build sheet is ready to launch ('launch it', 'deploy the agent').
- `statistical-analyst` [refs, scripts] - Is a difference real? Significance tests, confidence intervals, sample size and test duration for A/B results. Load whenever the user asks if a lift ...
- `statistical-power` [refs, scripts] - Calculates sample sizes and statistical power for study planning.
- `statsmodels` [refs] - Fits and diagnoses Python statistical models including OLS, GLM, discrete and mixed models, ARIMA and SARIMAX.
- `tanstack-ai` [refs, scripts, assets] - TanStack AI (alpha) provider-agnostic type-safe chat with streaming for OpenAI, Anthropic, Gemini, Ollama.
- `tc-tracker` [refs, scripts] - Use when tracking technical changes as records, or handing work between AI sessions with a change record.
- `team-agent-orchestration` - Run team-based orchestration for agent squads: work items with owners and scope, agent Kanban state, branch isolation, control pane visibility, and ...
- `team-builder` - Interactive picker that discovers available agent personas via the claude agents command and agents/ markdown globs, groups them into domains, has ...
- `tiledbvcf` [refs] - Stores and retrieves genomic variant calls with TileDB-VCF.
- `timesfm-forecasting` [refs, scripts] - Performs zero-shot time-series forecasting with Google's TimesFM, including regular-grid CSV preparation, quantile forecasts, XReg covariates, and ...
- `token-card` - Render a token-usage stat card from local Claude Code, Codex, Gemini CLI, and OpenCode session logs and commit it into the repository as a file.
- `torch-geometric` [refs] - Supports PyTorch Geometric (PyG) graph neural networks — node/link/graph classification, message passing (GCN, GAT, GraphSAGE, GIN), heterogeneous ...
- `transformers` [refs] - Hugging Face Transformers for loading Hub models, running pipeline inference, text generation, and Trainer fine-tuning on NLP, vision, audio, and ...
- `triage` - Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs.
- `tune-enemy-ai` - Build, debug, balance, or test combat enemy AI for playable action games.
- `umap-learn` [refs] - Applies UMAP-learn to nonlinear dimensionality reduction, 2D/3D embeddings, clustering preprocessing, supervised or semi-supervised UMAP, DensMAP, ...
- `uncertainty-and-units` [refs, scripts] - Tracks physical units and propagates measurement uncertainty in scientific calculations using pint and uncertainties.
- `understand-knowledge` - Analyze a Karpathy-pattern LLM wiki knowledge base and generate an interactive knowledge graph with entity extraction, implicit relationships, and ...
- `vaex` [refs] - Processes large tabular scientific datasets with Vaex expressions, filtered views, streamed statistics, binned visualizations, and file conversion.
- `wayfinder` - Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a ...
- `waypoint-bio` [refs, scripts] - Supports work with Outpost Bio's open microbiome foundation models - the Waypoint checkpoints (Waypoint-6m, Waypoint-45m, Waypoint-170m), the Atlas ...
- `wrap-up` [scripts] - Use when closing out a launched managed agent ('wrap up', 'what do I own now').
- `writing-for-agents` - Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.
- `zarr-python` [refs] - Stores and queries chunked N-D scientific arrays with Zarr-Python 3, including codecs, sharding, S3/GCS storage, and NumPy/Dask/Xarray integration.

### 4. Security and Privacy (43 skills)

Skills for finding weakness, hardening systems and protecting data.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `security-review` | Known top skill in this sector; 2 files | Security review checklist and patterns for adding authentication, handling user input, managing secrets, creating API endpoints, or implementing ... |
| `vulnerability-scanning` | Known top skill in this sector; 1 file | Automated security scanning for dependencies, code, containers with Trivy, Snyk, npm audit. |
| `xss-prevention` | Known top skill in this sector; has references; 3 files | XSS attack prevention with input sanitization, output encoding, Content Security Policy. |
| `web-perimeter-owasp-2025-audit` | Known top skill in this sector; 1 file | Passive, non-destructive web perimeter security auditing mapped to OWASP Top 10:2025 surface leads, CDN Unkeyed Header Web Cache Poisoning ... |
| `ai-security` | Known top skill in this sector; has references; has scripts; 3 files | Use when assessing an AI/ML system or LLM agent for prompt injection, jailbreaks, model inversion, data poisoning or tool abuse. |
| `incident-commander` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 23 files | Use when declaring or running a production incident or outage, or writing its post-incident review. |

**All skills in this sector**

- `agent-security-hardening` - Security hardening guidance for AI agent frameworks that process untrusted content, invoke tools, write workspace files, manage runtime identifiers, ...
- `ai-security` [refs, scripts] - Use when assessing an AI/ML system or LLM agent for prompt injection, jailbreaks, model inversion, data poisoning or tool abuse.
- `api-security-hardening` [refs] - REST API security hardening with authentication, rate limiting, input validation, security headers.
- `atlassian-admin` [refs, scripts, assets] - Use for Atlassian org administration: Jira or Confluence users and groups, permissions, SSO, marketplace apps or security policy.
- `ciso-advisor` [refs, scripts] - Use for security leadership decisions: a security program, budget justification in dollars, SOC 2 vs ISO 27001 vs HIPAA roadmap, or board security ...
- `commit-craft` [refs, scripts, assets] - Turn a mix of changes into clean, reviewable commits with good messages, blocking staged secrets and .env files.
- `csrf-protection` [refs] - Implements CSRF protection using synchronizer tokens, double-submit cookies, and SameSite attributes.
- `cybersecurity` [refs] - OSS-only security for OWASP Top 10, pentest, vuln testing (XSS, SSRF, CSRF, business-logic, Host header), threat modeling (STRIDE, ATT&CK), Sigma ...
- `defi-amm-security` - Security checklist for Solidity AMM contracts, liquidity pools, and swap flows.
- `dependency-upgrade` [refs, scripts] - Secure dependency upgrades with supply chain protection, cooldowns, and staged rollout.
- `django-security` - Django security best practices, authentication, authorization, CSRF protection, SQL injection prevention, XSS prevention, and secure deployment ...
- `env-secrets-manager` [refs, scripts] - Use when auditing .env files, planning credential rotation, chasing a missing env var in production or hardening a repo against leaked secrets.
- `gdpr-dsgvo-expert` [refs, scripts] - Use for GDPR or DSGVO work: scanning a codebase for privacy risks, writing a DPIA or tracking data subject requests against the Art.
- `general-counsel-advisor` [refs, scripts] - Legal review of contracts and term sheets (MSA, SaaS, NDA, DPA, employment), IP strategy and regulatory exposure (HIPAA, GDPR, FDA, fintech).
- `homelab-vlan-segmentation` - Segmenting home networks into VLANs for IoT, guest, trusted, and server traffic using UniFi, pfSense/OPNsense, and MikroTik — including switch trunk ...
- `incident-commander` [refs, scripts, assets] - Use when declaring or running a production incident or outage, or writing its post-incident review.
- `incident-response` [refs, scripts] - Handle a suspected security breach: triage, SEV1-SEV4 severity, escalation and forensic evidence, per NIST SP 800-61.
- `information-security-manager-iso27001` [refs, scripts] - Use when designing or running an ISO 27001 ISMS in HealthTech or MedTech: risk assessment, control implementation, certification or security ...
- `laravel-security` - Laravel security best practices — authentication, authorization, Eloquent safety, CSRF, XSS prevention, API security, and secure deployment ...
- `network-config-validation` - Pre-deployment checks for router and switch configuration, including dangerous commands, duplicate addresses, subnet overlaps, stale references, ...
- `perl-security` - Comprehensive Perl security covering taint mode, input validation, safe process execution, DBI parameterized queries, web security (XSS/SQLi/CSRF), ...
- `quarkus-security` - Quarkus security implementation patterns: JWT and OIDC authentication, @RolesAllowed RBAC and SecurityIdentity checks, Bean Validation and custom ...
- `rails-security` - Ruby on Rails security practices for Rails 7.1+ and 8.x apps.
- `rfp-responder` [refs, scripts, assets] - Use when an RFP, RFI, RFQ or security or vendor questionnaire arrives.
- `secret-scan-triage` [refs] - Use when secret scanning with gitleaks reports findings that need fast triage, containment, and false-positive adjudication before code changes or ...
- `secrets-vault-manager` [refs, scripts] - Use when setting up HashiCorp Vault, AWS Secrets Manager, Azure Key Vault or GCP Secret Manager, rotating secrets or auditing secret access.
- `security-and-hardening` [refs] - Hardens code against vulnerabilities. Use when auditing an input handler for vulnerabilities, when handling user input, authentication, data storage, ...
- `security-basics` [refs] - Apply security and privacy guardrails to application code.
- `security-bounty-hunter` - Hunt for exploitable, bounty-worthy security issues in repositories.
- `security-guidance` [refs] - Use when installing or tuning the PreToolUse security hook that warns before Claude writes command injection, XSS, SQL injection, unsafe ...
- `security-headers-configuration` [refs] - Configures HTTP security headers to protect against XSS, clickjacking, and MIME sniffing attacks.
- `security-pen-testing` [refs, scripts] - Authorized penetration testing of an app or API: vulnerability scans, OWASP Top 10 checks, dependency audits and a pentest report.
- `security-review` - Security review checklist and patterns for adding authentication, handling user input, managing secrets, creating API endpoints, or implementing ...
- `senior-secops` [refs, scripts] - Find and fix application security problems: security reviews, CVE remediation, hardening, secrets and auth, SOC 2, PCI-DSS, HIPAA and GDPR checks.
- `senior-security` [refs, scripts] - Check if a design or code is secure: STRIDE threat model, DREAD risk scores, leaked secret scan.
- `soc2-audit-prep` - Use for /compliance-os:soc2-audit-prep, or before or during a SOC 2 Type II observation period.
- `springboot-security` - Spring Security best practices for authn/authz, validation, CSRF, secrets, headers, rate limiting, and dependency security in Java Spring Boot ...
- `threat-detection` [refs, scripts] - Use when hunting threats, sweeping IOCs or looking for anomalies in logs and telemetry.
- `tsconfig-hardening` [refs] - Tighten and rationalize TypeScript configuration safely, especially when enabling stricter compiler checks incrementally.
- `vulnerability-scanning` - Automated security scanning for dependencies, code, containers with Trivy, Snyk, npm audit.
- `web-perimeter-owasp-2025-audit` - Passive, non-destructive web perimeter security auditing mapped to OWASP Top 10:2025 surface leads, CDN Unkeyed Header Web Cache Poisoning ...
- `wordpress-plugin-core` [refs, scripts, assets] - WordPress plugin development with hooks, security, REST API, custom post types.
- `xss-prevention` [refs] - XSS attack prevention with input sanitization, output encoding, Content Security Policy.

### 5. Backend and APIs (88 skills)

Skills for servers, API design, authentication and service logic.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `api-design` | Known top skill in this sector; 1 file | REST API design patterns including resource naming, status codes, pagination, filtering, error responses, versioning, and rate limiting for ... |
| `api-design-principles` | Known top skill in this sector; 1 file | Master REST and GraphQL API design principles to build intuitive, scalable, and maintainable APIs that delight developers. |
| `backend-patterns` | Known top skill in this sector; 1 file | Backend architecture patterns, API design, database optimization, and server-side best practices for Node.js, Express, and Next.js API routes. |
| `api-versioning-strategy` | Known top skill in this sector; 1 file | Implements API versioning using URL paths, headers, or query parameters with backward compatibility and deprecation strategies. |
| `websocket-implementation` | Known top skill in this sector; has references; 2 files | Implements real-time WebSocket communication with connection management, room-based messaging, and horizontal scaling. |
| `session-handoff` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 15 files | Write a handoff document so a fresh session or another agent can pick up exactly where this one left off: goal, current state, decisions, next steps ... |

**All skills in this sector**

- `api-and-interface-design` - Guides stable API and interface design. Use when designing APIs, module boundaries, or any public interface. Use when creating REST or GraphQL ...
- `api-authentication` [refs] - Secure API authentication with JWT, OAuth 2.0, API keys.
- `api-changelog-versioning` - Creates comprehensive API changelogs documenting breaking changes, deprecations, and migration strategies for API consumers.
- `api-connector-builder` - Build a new API connector or provider by matching the target repo's existing integration pattern exactly.
- `api-contract-testing` [refs] - Verifies API contracts between services using consumer-driven contracts, schema validation, and tools like Pact.
- `api-design` - REST API design patterns including resource naming, status codes, pagination, filtering, error responses, versioning, and rate limiting for ...
- `api-design-principles` - Master REST and GraphQL API design principles to build intuitive, scalable, and maintainable APIs that delight developers.
- `api-design-reviewer` [refs, scripts] - Use for any PR or spec that adds or changes REST endpoints, before approving it.
- `api-error-handling` [refs] - Implements standardized API error responses with proper status codes, logging, and user-friendly messages.
- `api-filtering-sorting` - Builds flexible API filtering and sorting systems with query parameter parsing, validation, and security.
- `api-gateway-configuration` - Configures API gateways for routing, authentication, rate limiting, and request transformation in microservice architectures.
- `api-pagination` - Implements efficient API pagination using offset, cursor, and keyset strategies for large datasets.
- `api-rate-limiting` - Implements API rate limiting using token bucket, sliding window, and Redis-based algorithms to protect against abuse.
- `api-reference-documentation` - Creates professional API documentation using OpenAPI specifications with endpoints, authentication, and interactive examples.
- `api-response-optimization` - Optimizes API performance through payload reduction, caching strategies, and compression techniques.
- `api-smoke-validation` [refs] - Use when running quick, repeatable API smoke tests after changes with hurl, including auth, status-code, response-shape, endpoint sanity, and ...
- `api-test-suite-builder` [refs] - Use when asked to write API, integration or contract tests for REST endpoints.
- `api-versioning-strategy` - Implements API versioning using URL paths, headers, or query parameters with backward compatibility and deprecation strategies.
- `backend-patterns` - Backend architecture patterns, API design, database optimization, and server-side best practices for Node.js, Express, and Next.js API routes.
- `benchling-integration` [refs] - Benchling Python SDK and REST API integration for registry entities, inventory, ELN entries, workflows, Benchling Apps, and Data Warehouse queries.
- `benchmark` - Measure performance baselines and detect regressions across browser Core Web Vitals (LCP, INP, CLS, page weight), API endpoint latency percentiles, ...
- `bun-hono-integration` - Use when building APIs with Hono framework on Bun, including routing, middleware, REST APIs, context handling, or web framework features.
- `bun-hot-reloading` - Use when implementing hot reloading with Bun (--hot, --watch), HMR, or automatic code reloading during development.
- `bun-http-server` - Use when building HTTP servers with Bun.serve, handling requests/responses, implementing routing, creating REST APIs, or configuring fetch handlers.
- `bun-redis` - Use when working with Redis in Bun (ioredis, Upstash), caching, pub/sub, session storage, or key-value operations.
- `bun-tanstack-start` - TanStack Start full-stack React framework with Bun runtime.
- `bun-websocket-server` - This skill should be used when the user asks about "WebSocket in Bun", "real-time communication", "Bun.serve websocket", "ws server", "socket ...
- `chief-of-staff` - Delegate the work to fresh subagents and remember what it taught you in a dated wiki, so the next session picks up the thread.
- `ck` - Persistent per-project memory for Claude Code (Context Keeper) driven by deterministic Node.js /ck commands: init, save, resume, info, list, forget, ...
- `clinical-research` [refs, scripts, assets] - Use when designing a prospective clinical study: choosing primary and secondary endpoints, estimating sample size and power, or scoring feasibility ...
- `continuous-learning` - [DEPRECATED - use continuous-learning-v2] Legacy v1 stop-hook skill extractor.
- `continuous-learning-v2` [scripts] - Instinct-based learning system that observes sessions via hooks, creates atomic instincts with confidence scoring, and evolves them into ...
- `contract-first` - Coordinate frontend/backend or service-to-service work through one authoritative machine-checkable contract (OpenAPI, AsyncAPI, Protocol Buffers, or ...
- `django-patterns` - Django architecture patterns, REST API design with DRF, ORM best practices, caching, signals, middleware, and production-grade Django apps.
- `fastapi-patterns` - FastAPI best practices covering project structure, Pydantic v2 schemas, dependency injection, async handlers, authentication, authorization, ...
- `genomic-intelligence` [refs] - Predicts regulatory features, gene structure, and expression directly from DNA sequence using Genomic Intelligence's hosted transformer DNA language ...
- `graphql-implementation` [refs] - Builds GraphQL APIs with schema design, resolvers, error handling, and performance optimization using Apollo or Graphene.
- `health-check-endpoints` [refs] - Health check endpoints for liveness, readiness, dependency monitoring.
- `homelab-wireguard-vpn` - WireGuard VPN server setup, peer configuration, key generation, split tunneling vs full tunnel routing, and remote access to a home network from ...
- `http-api` [refs] - Keep HTTP APIs honest: sync OpenAPI contracts with handler behavior, and write or debug end-to-end HTTP integration tests for handlers, middleware, ...
- `idempotency-handling` - Idempotent API operations with idempotency keys, Redis caching, DB constraints.
- `internationalization-i18n` [refs] - Implements multi-language support using i18next, gettext, or Intl API with translation workflows and RTL support.
- `java-coding-standards` - Java coding standards for Spring Boot and Quarkus services: naming, immutability, Optional usage, streams, exceptions, generics, CDI, reactive ...
- `kotlin-ktor-patterns` - Ktor server patterns including routing DSL, plugins, authentication, Koin DI, kotlinx.serialization, WebSockets, and testApplication testing.
- `labarchive-integration` [refs, scripts] - Integrates with the official LabArchives ELN REST-like API and Inventory API v1.
- `laravel-patterns` - Laravel architecture patterns, routing/controllers, Eloquent ORM, service layers, queues, events, caching, and API resources for production apps.
- `laravel-plugin-discovery` - Discover and evaluate Laravel packages via LaraPlugins.io MCP.
- `latency-critical-systems` - Optimize and verify latency-sensitive systems — realtime dashboards, market data feeds, streaming agents, execution gateways, queues, and caches — by ...
- `mcp-server-builder` [refs, scripts] - Use when exposing an API as an MCP server or scaffolding a new MCP server in Python or TypeScript, before hand-writing tool wrappers.
- `mcp-server-patterns` - Build MCP servers with Node/TypeScript SDK — tools, resources, prompts, Zod validation, stdio vs Streamable HTTP.
- `microservices-patterns` - Design microservices architectures with service boundaries, event-driven communication, and resilience patterns.
- `mybatis-patterns` - MyBatis and MyBatis-Spring patterns for mapper design, XML and annotation SQL, result mapping, dynamic SQL safety, transactions, batching, ...
- `nanoclaw-repl` - Operate and extend NanoClaw, ECC's zero-dependency session-aware REPL, with persistent markdown-backed sessions and slash commands for model ...
- `ncats-arax` [refs, scripts] - Queries the NCATS Translator ARAX production API for bounded, typed, provenance-rich one-hop and endpoint-pinned two-hop biomedical knowledge-graph ...
- `nestjs-patterns` - NestJS architecture patterns for modules, controllers, providers, DTO validation, guards, interceptors, config, and production-grade TypeScript ...
- `nodejs-keccak256` - Prevent Ethereum hashing bugs in JavaScript and TypeScript.
- `nuxt-server` [refs] - / Nuxt 4 server-side development with Nitro: API routes, server middleware, database integration, and backend patterns.
- `oauth-implementation` [refs] - OAuth 2.0 and OpenID Connect authentication with secure flows.
- `payment-gateway-integration` [refs] - Integrates payment processing with Stripe, PayPal, or Square including subscriptions, webhooks, and PCI compliance.
- `pybamm` [refs, scripts, assets] - Simulates lithium-ion battery charge, discharge and rest experiments with PyBaMM, records parameter-set provenance, checks mesh and solver ...
- `quarkus-patterns` - Quarkus 3.x LTS architecture patterns with Camel for messaging, RESTful API design, CDI services, data access with Panache, and async processing.
- `rails-patterns` - Ruby on Rails framework patterns for Rails 7.1+ and 8.x apps.
- `redis-patterns` - Redis data structure patterns, caching strategies, distributed locks, rate limiting, pub/sub, and connection management for production applications.
- `resolve-open-loops` [refs] - Use when the stabilisation-guard blocks the session because of active open_loop or assistant_goal memories, or when the user explicitly asks to ...
- `rest-api-design` - Designs RESTful APIs with proper resource naming, HTTP methods, status codes, and response formats.
- `retro` - Conduct a retrospective on a coding session.
- `rust-patterns` - Idiomatic Rust patterns, ownership, error handling, traits, concurrency, and best practices for building safe, performant applications.
- `scientific-db-openalex-database` - OpenAlex REST API workflows for cross-disciplinary literature search, DOI/PMID lookup, open-access links, citation counts, and reproducible search ...
- `senior-architect` [refs, scripts] - System architecture decisions with a written rationale: monolith vs microservices, database choice, scaling limits, ADRs, Mermaid diagrams.
- `senior-backend` [refs, scripts] - Build and fix backend services: REST or GraphQL APIs, auth, microservices, PostgreSQL queries, migrations and load tests.
- `senior-fullstack` [refs, scripts] - Start a fullstack project or audit a codebase: pick a stack (Next.js, FastAPI, MERN, Django), scaffold it and score code quality.
- `session-handoff` [refs, scripts, assets] - Write a handoff document so a fresh session or another agent can pick up exactly where this one left off: goal, current state, decisions, next steps ...
- `session-management` - Implements secure session management with JWT tokens, Redis storage, refresh flows, and proper cookie configuration.
- `session-store-history` [refs] - Search and summarize past work from the `session_store` database when the user asks what they worked on before, how a similar problem was handled, or ...
- `spec-to-repo` [refs, scripts] - Use when the user says 'build me an app', 'create a project from this spec', 'scaffold a new repo', 'generate a starter', 'turn this idea into code', ...
- `springboot-patterns` - Spring Boot architecture patterns, REST API design, layered services, data access, caching, async processing, and logging.
- `stripe-integration-expert` - Use for any Stripe integration: subscriptions, trials, proration, checkout, usage billing, webhooks, customer portal or invoicing in Next.js, Express ...
- `tamarind` [refs] - Provides access to a collection of open-source molecular design and structural biology tools on the Tamarind Bio platform, via its REST API or MCP ...
- `tanstack-table` [refs] - TanStack Table v8 headless data tables with server-side features for Cloudflare Workers + D1.
- `tinystruct-patterns` [refs] - Expert guidance for developing with the tinystruct Java framework.
- `token-budget-advisor` - Offer a choice of response depth (25%/50%/75%/100%) with token estimates before answering, then answer at that level.
- `universal-scraping-architect` [refs, scripts] - Build a scraper or extractor for sites, PDFs or paginated APIs and validate the fields (Firecrawl or local Python).
- `usfiscaldata` [refs] - Queries the U.S. Treasury Fiscal Data REST API for federal financial data. No API key required. Use for national debt (Debt to the Penny), Daily ...
- `websocket-implementation` [refs] - Implements real-time WebSocket communication with connection management, room-based messaging, and horizontal scaling.
- `woocommerce-backend-dev` - Add or modify WooCommerce backend PHP code following project conventions.
- `x-api` - X/Twitter API integration for posting tweets, threads, reading timelines, search, and analytics.
- `x-bookmark-quote-posts` - Check a user's latest X/Twitter bookmarks and turn recent saved posts into source-backed quote-post drafts calibrated against the user's latest 100 ...
- `zero-hallucination-coder` - Use before high-stakes or multi-file coding (auth, databases, migrations), or when asked to plan carefully and avoid invented APIs.

### 6. Frontend and Web Development (76 skills)

Skills for web pages, interfaces and browser code.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `angular-developer` | Known top skill in this sector; has references; 36 files | Generates Angular code and provides architectural guidance. |
| `vue-patterns` | Known top skill in this sector; 1 file | Vue.js 3 Composition API patterns, component architecture, reactivity best practices, Pinia state management, Vue Router navigation, and Nuxt SSR ... |
| `vite-patterns` | Known top skill in this sector; 1 file | Vite build tool patterns including config, plugins, HMR, env variables, proxy setup, SSR, library mode, dependency pre-bundling, and build ... |
| `zustand-state-management` | Known top skill in this sector; has references; has scripts; has assets; 20 files | Zustand state management for React with TypeScript. Use for global state, Redux/Context API migration, localStorage persistence, slices pattern, ... |
| `zod` | Known top skill in this sector; has references; 13 files | TypeScript-first schema validation and type inference. |
| `astro-seo` | Known top skill in this sector; has references; 6 files | Audit and improve SEO for Astro sites, including metadata, structured data, sitemaps, indexing, Open Graph images, schema endpoints, and related ... |

**All skills in this sector**

- `aceternity-ui` [refs] - 100+ animated React components (Aceternity UI) for Next.js with Tailwind.
- `angular-developer` [refs] - Generates Angular code and provides architectural guidance.
- `animated-component-libraries` [refs, scripts, assets] - Pre-built animated React component collections combining Magic UI (150+ TypeScript/Tailwind/Motion components) and React Bits (90+ minimal-dependency ...
- `ask-sonner` - Guide to Sonner, the React toast library — install and wire up the Toaster, pick the right toast() call, promise and loading toasts, updating, ...
- `astro-seo` [refs] - Audit and improve SEO for Astro sites, including metadata, structured data, sitemaps, indexing, Open Graph images, schema endpoints, and related ...
- `bioservices` [refs, scripts] - Provides a Python interface to bioinformatics services including UniProt, KEGG, ChEMBL, Reactome, QuickGO, and UniChem.
- `browser-automation` [refs, scripts] - Automate a browser: scrape websites, fill forms, pull structured data from web pages.
- `browser-testing-with-devtools` - Tests in real browsers via Chrome DevTools MCP. Use when building or debugging anything that runs in a browser. Use when you need to inspect the DOM, ...
- `browserstack` - Use when running Playwright tests on BrowserStack or across a browser matrix ('browserstack', 'cross-browser', 'test on safari or firefox', 'browser ...
- `build-elemental-spells` [assets] - Implement fireballs, chain lightning and frost bolts that hit enemies and react to the world.
- `build-first-person-spellblade` [assets] - Build or repair first-person sword and spell controls in a Three.js game.
- `build-isometric-arpg` - Build or extend a playable isometric action RPG in Three.js, React, or similar web technology.
- `bun-bundler` [refs] - This skill should be used when the user asks about "bun build", "Bun.build", "bundling with Bun", "code splitting", "tree shaking", "minification", ...
- `bun-nextjs` - This skill should be used when the user asks about "Next.js with Bun", "Bun and Next", "running Next.js on Bun", "Next.js development with Bun", ...
- `bun-nuxt` - Use when running Nuxt 3 with Bun runtime, building Vue/Nuxt apps with Bun, or configuring Nuxt projects to use Bun for development and production.
- `bun-react-ssr` - Use when building server-rendered React with Bun, including streaming SSR, hydration, renderToString, or custom SSR without a framework.
- `bun-sveltekit` - Use when building or running SvelteKit apps on Bun, including SSR, adapters, and Bun-specific APIs
- `cantera` [refs, scripts, assets] - Runs Cantera homogeneous chemical reactors and evaluates ignition delay with mechanism provenance, conservation checks, and numerical refinement.
- `cobejs` - Use when adding a lightweight interactive globe with cobe (canvas setup, markers, interaction, performance, integration with React/Next.js).
- `css-alpha-masking` - Apply CSS alpha masking with linear-gradient for horizontal or vertical edge fades (mask-image and -webkit-mask-image).
- `css-border-gradient` - Apply subtle gradient-border treatments for premium web surfaces.
- `documentation-lookup` - Use up-to-date library and framework docs via Context7 MCP instead of training data.
- `fallow` [refs] - Use when auditing JS/TS code health with Fallow - dead code, duplication, boundaries, or cleanup; not for debugging failures.
- `frontend-a11y` - Accessibility patterns for React and Next.js — semantic HTML, ARIA attributes, form labeling, keyboard navigation, focus management, and screen ...
- `frontend-patterns` - Frontend development patterns for React, Next.js, state management, performance optimization, and UI best practices.
- `html-demo` [refs, scripts] - Show an app working on a web page by drawing it live in HTML instead of recording it.
- `html-reel` [refs, scripts] - Turn a tweet, a video, a YouTube video or a landing page into a 9:16 reel (Instagram Reels, TikTok, Shorts) that says what the source says and looks ...
- `inspira-ui` [refs, scripts] - 120+ Vue/Nuxt animated components with TailwindCSS v4, motion-v, GSAP, Three.js.
- `knip` [refs] - Use when a JavaScript or TypeScript project needs Knip to find unused dependencies, exports, files, or unresolved imports; not for runtime failures ...
- `landing-page-generator` [refs, scripts] - Use when asked for a landing, marketing or campaign page as a Next.js TSX component with Tailwind.
- `modern-web-guidance` [refs] - Modern web platform API guidance for avoiding legacy HTML, CSS, and JavaScript patterns.
- `nextjs` [refs, scripts] - Next.js 16 with App Router, Server Components, Server Actions, Cache Components.
- `nextjs-turbopack` - Next.js 16+ and Turbopack guidance — incremental Rust bundling, file-system caching, faster dev startup and HMR, Turbopack vs webpack tradeoffs, and ...
- `nuxt-core` - / Nuxt 4 core framework fundamentals: project setup, configuration, routing, SEO, error handling, and directory structure.
- `nuxt-data` [refs] - / Nuxt 4 data management: composables, data fetching with useFetch/useAsyncData, and state management with useState and Pinia.
- `nuxt-studio` [refs, scripts] - This skill should be used when the user asks to "set up Nuxt Studio", "configure Studio OAuth", "deploy Studio to Cloudflare", "add visual editor to ...
- `nuxt-ui-v4` [refs, scripts] - Nuxt UI v4 component library for building Nuxt v4 applications.
- `nuxt4-patterns` - Nuxt 4 app patterns for hydration safety, performance, route rules, lazy loading, and SSR-safe data fetching with useFetch and useAsyncData.
- `painted-product-showcase` [refs] - Build interactive HTML product demos over expansive painted landscapes, with translucent neutral panels, sample data, and stateful charts, invoices ...
- `pinia-colada` [refs] - Pinia Colada data fetching for Vue/Nuxt with useQuery, useMutation.
- `pinia-v3` [refs, scripts, assets] - Pinia v3 Vue state management with defineStore, getters, actions.
- `progressive-blur` - Create a layered CSS progressive blur (top or bottom) using multiple backdrop-filter masks for depth and softness.
- `progressive-web-app` - Progressive Web Apps with service workers, web manifest, offline support, installation prompts.
- `publish-project-to-github` [refs, scripts, assets] - Package a finished local project into an intentional GitHub repository, create a strong README and visual preview, push it safely, configure a public ...
- `pycalphad` [refs, scripts, assets] - Computes finite-temperature CALPHAD equilibria, phase fractions, and phase compositions from thermodynamic TDB databases using pycalphad.
- `rdkit` [refs, scripts] - Cheminformatics toolkit for fine-grained molecular control.
- `react-best-practices` - React and Next.js performance optimization guidelines from Vercel Engineering.
- `react-bits` [refs, scripts] - Use when adding an animated UI component, text effect, cursor/hover effect, or WebGL/canvas background to a React project via React Bits ...
- `react-composition-patterns` - React composition patterns that scale. Use when refactoring components with boolean prop proliferation, building flexible component libraries, or ...
- `react-hook-form-zod` [refs, scripts] - Type-safe React forms with React Hook Form and Zod validation.
- `react-native-patterns` - React Native and Expo app patterns — Expo Router navigation, state separation (server/client/route/form), TanStack Query data fetching with Zod, ...
- `react-patterns` - React 18/19 patterns including hooks discipline, server/client component boundaries, Suspense + error boundaries, form actions, data fetching, state ...
- `react-performance` - React and Next.js performance optimization patterns adapted from Vercel Engineering's React Best Practices ...
- `react-three-fiber` [refs, scripts, assets] - Build declarative 3D scenes with React Three Fiber (R3F) - a React renderer for Three.js.
- `refract-rain-glass` [assets] - Build liquid glass buttons and panels over a moving scene with wet edges, chromatic refraction, press response and legible HTML labels.
- `saas-scaffolder` [refs, scripts] - Use when starting a new SaaS app with auth, database, Stripe billing and a dashboard (Next.js App Router, TypeScript, Tailwind, shadcn/ui, Drizzle).
- `senior-frontend` [refs, scripts] - Build and review React, Next.js, TypeScript or Tailwind frontends: components, scaffolding, performance and bundle size.
- `shadcn-vue` [refs, scripts, assets] - shadcn-vue for Vue/Nuxt with Reka UI components and Tailwind.
- `state-machine` - Renders every state of a component you choose on a throwaway page, with mock data and a switcher, so you can work on each state.
- `tailwind-v4-shadcn` [refs] - / Production-tested setup for Tailwind CSS v4 with shadcn/ui, Vite, and React.
- `tanstack-query` [refs, scripts, assets] - TanStack Query v5 (React Query) server state management.
- `tanstack-router` [refs] - TanStack Router type-safe file-based routing for React.
- `tanstack-start` [refs, scripts] - TanStack Start (RC) full-stack React with server functions, SSR, Cloudflare Workers.
- `templ-templates` [refs] - Edit and troubleshoot server-side HTML templates (.templ files for Go's templ framework), including regeneration and handler wiring.
- `thesys-generative-ui` [refs, scripts] - - > Generate, modify, and style React components from natural language using the Thesys SDK.
- `typescript-any-eliminator` [refs] - Use when TypeScript source contains explicit `any` in application code, shared helpers, DTOs, or API layers that should be narrowed without changing ...
- `typescript-migration` [refs, scripts] - TypeScript version migration guide (5.x to 6 to 7, tsgo native port).
- `typescript-patterns` - TypeScript patterns for strict, type-safe, maintainable code in modern TypeScript and JavaScript applications.
- `understand` - Analyze a codebase to produce an interactive knowledge graph for understanding architecture, components, and relationships
- `understand-diff` - Use when you need to analyze git diffs or pull requests to understand what changed, affected components, and risks
- `vantajs` - Use when adding animated WebGL background effects with Vanta.js (setup, parameters, resizing, performance, integration in React/Next.js).
- `variant` - Builds multiple variants of a component you're working on and helps you iterate and pick one.
- `vite-patterns` - Vite build tool patterns including config, plugins, HMR, env variables, proxy setup, SSR, library mode, dependency pre-bundling, and build ...
- `vue-patterns` - Vue.js 3 Composition API patterns, component architecture, reactivity best practices, Pinia state management, Vue Router navigation, and Nuxt SSR ...
- `zod` [refs] - TypeScript-first schema validation and type inference.
- `zustand-state-management` [refs, scripts, assets] - Zustand state management for React with TypeScript. Use for global state, Redux/Context API migration, localStorage persistence, slices pattern, ...

### 7. Mobile Apps (20 skills)

Skills for iOS, Android and cross-platform mobile apps.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `android-clean-architecture` | Known top skill in this sector; 1 file | Clean Architecture patterns for Android and Kotlin Multiplatform projects — module structure, dependency rules, UseCases, Repositories, and data ... |
| `write-swift` | Known top skill in this sector; 1 file | How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, ... |
| `animate-expo` | Known top skill in this sector; 2 files | Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which ... |
| `app-store-optimization` | Known top skill in this sector; has references; has scripts; has assets; 17 files | Use for any App Store or Google Play listing, keyword, ranking or review question, before writing metadata. |
| `mobile-release` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 9 files | Use when shipping an iOS or Android app update to the App Store or Google Play - Apple or Google rejected or warned about a build (ITMS-91053 privacy ... |
| `code-reviewer` | Rich skill in this sector: best match by topic and resources; has scripts; has assets; 31 files | Use for any code review: a pull request, a diff, a commit, or a pasted function, handler or file in TypeScript, JavaScript, Python, Go, Swift, ... |

**All skills in this sector**

- `android-clean-architecture` - Clean Architecture patterns for Android and Kotlin Multiplatform projects — module structure, dependency rules, UseCases, Repositories, and data ...
- `animate-expo` - Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which ...
- `app-store-optimization` [refs, scripts, assets] - Use for any App Store or Google Play listing, keyword, ranking or review question, before writing metadata.
- `build-mobile-threejs-games` - Build, tune, or test a Three.js game for mobile web.
- `cisco-ios-patterns` - Cisco IOS and IOS-XE review patterns for show commands, config hierarchy, wildcard masks, ACL placement, interface hygiene, and safe change-window ...
- `code-reviewer` [scripts, assets] - Use for any code review: a pull request, a diff, a commit, or a pasted function, handler or file in TypeScript, JavaScript, Python, Go, Swift, ...
- `dart-flutter-patterns` - Production-ready Dart and Flutter patterns covering null safety, immutable state with Freezed, async composition, widget architecture, state ...
- `flutter-dart-code-review` - Library-agnostic Flutter/Dart code review checklist covering widget best practices, state management patterns (BLoC, Riverpod, Provider, GetX, MobX, ...
- `kotlin-coroutines-flows` - Kotlin Coroutines and Flow patterns for Android and KMP — structured concurrency, Flow operators, StateFlow, error handling, and testing.
- `kotlin-exposed-patterns` - JetBrains Exposed ORM patterns including DSL queries, DAO pattern, transactions, HikariCP connection pooling, Flyway migrations, and repository ...
- `kotlin-patterns` - Idiomatic Kotlin patterns, best practices, and conventions for building robust, efficient, and maintainable Kotlin applications with coroutines, null ...
- `mobile-native` - Make a web app feel native on a phone — the small CSS and meta-tag fixes that separate "a website in a browser" from something that feels installed.
- `mobile-offline-support` [refs] - Offline-first mobile apps with local storage, sync queues, conflict resolution.
- `mobile-release` [refs, scripts, assets] - Use when shipping an iOS or Android app update to the App Store or Google Play - Apple or Google rejected or warned about a build (ITMS-91053 privacy ...
- `push-notification-setup` - Implements push notifications across iOS, Android, and web using Firebase Cloud Messaging and native services.
- `react-native-skills` - React Native and Expo best practices for building performant mobile apps.
- `swift-actor-persistence` - Thread-safe data persistence in Swift using actors — in-memory cache with file-backed storage, eliminating data races by design.
- `swift-concurrency-6-2` - Swift 6.2 Approachable Concurrency — single-threaded by default, @concurrent for explicit background offloading, isolated conformances for main actor ...
- `swiftui-patterns` - SwiftUI architecture patterns, state management with @Observable, view composition, navigation, performance optimization, and modern iOS/macOS UI ...
- `write-swift` - How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, ...

### 8. Databases and Data Storage (32 skills)

Skills for schemas, queries, migrations and data stores.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `migration-architect` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 20 files | Plan a migration with zero or minimal downtime: phased plan, compatibility check, rollback scripts, for schemas, databases and services. |
| `tech-stack-evaluator` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 15 files | Compare frameworks or tech stacks before committing: side-by-side scoring, total cost of ownership, ecosystem health and migration risk. |
| `drizzle-orm-d1` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 20 files | / Type-safe ORM for Cloudflare D1 databases using Drizzle. |
| `pysam` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 14 files | Provides Python/HTSlib workflows for genomic files. Used when reading, querying, filtering, or writing SAM/BAM/CRAM, VCF/BCF, FASTA/FASTQ, or tabix ... |
| `database-designer` | Rich skill in this sector: best match by topic and resources; has references; has assets; 15 files | Design a database schema: tables, relationships, indexes, normalization, SQL vs NoSQL, migration plans. |
| `code-generation` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 7 files | Run and troubleshoot repository code generation after detecting the generator contract. |

**All skills in this sector**

- `architecture-decision-records` - Capture architectural decisions as numbered ADR markdown files in docs/adr/ with context, alternatives considered, consequences, and an index README.
- `book-serif-index` - Create an archival book-reader design system with serif-led pages, mono index navigation, aged paper surfaces, margin notes, and a premium catalog ...
- `bun-drizzle-integration` - Use when integrating Drizzle ORM with Bun's SQLite driver for type-safe schema definitions and migrations.
- `bun-package-manager` [refs] - Bun package manager commands (install, add, remove, update), workspaces, lockfiles, npm/yarn/pnpm migration. Use for dependency management with Bun.
- `bun-sqlite` - Use for bun:sqlite, SQLite operations, prepared statements, transactions, and queries.
- `change-impact` - - Perform evidence-backed impact analysis before changing code, data, interfaces, or governance documents, then compare the planned impact with the ...
- `clickhouse-io` - ClickHouse database patterns, query optimization, analytics, and data engineering best practices for high-performance analytical workloads.
- `code-generation` [refs, scripts] - Run and troubleshoot repository code generation after detecting the generator contract.
- `database-designer` [refs, assets] - Design a database schema: tables, relationships, indexes, normalization, SQL vs NoSQL, migration plans.
- `database-lookup` [refs] - Queries documented public database APIs with explicit endpoints, filters, pagination, and provenance.
- `database-migrations` - Safe, reversible database migration patterns: forward-only production changes, expand-contract zero-downtime renames, concurrent indexes, batched ...
- `database-schema-designer` [refs] - Use when asked for an ERD, table relationships, normalization or a schema migration plan. Produces the ERD and normalized DDL with migration steps.
- `deprecation-and-migration` - Manages deprecation and migration. Use when removing old systems, APIs, or features. Use when migrating users from one implementation to another. Use ...
- `drizzle-orm-d1` [refs, scripts] - / Type-safe ORM for Cloudflare D1 databases using Drizzle.
- `leanrea` - Reverse engineers shipped software with bounded local CLI inspection.
- `migration-architect` [refs, scripts, assets] - Plan a migration with zero or minimal downtime: phased plan, compatibility check, rollback scripts, for schemas, databases and services.
- `mocha-to-jest-migration` [refs] - Use when a JavaScript or TypeScript suite still depends on Mocha, Chai, or Sinon and needs an incremental Jest migration.
- `mysql-patterns` - MySQL and MariaDB schema, query, indexing, transaction, replication, and connection-pool patterns for production backends.
- `polars-bio` [refs] - Performs genomic interval overlap, nearest, merge, coverage, complement and subtraction on Polars DataFrames, and reads or writes BED, VCF, BCF, BAM, ...
- `postgres-patterns` - PostgreSQL database patterns for query optimization, schema design, indexing, and security.
- `prisma-patterns` - Prisma ORM patterns for TypeScript backends — schema design, query optimization, transactions, pagination, and critical traps like updateMany ...
- `project-references-migration` [refs] - Use when a layered TypeScript workspace needs an incremental project-references migration without breaking package boundaries or editor resolution.
- `pysam` [refs, scripts] - Provides Python/HTSlib workflows for genomic files. Used when reading, querying, filtering, or writing SAM/BAM/CRAM, VCF/BCF, FASTA/FASTQ, or tabix ...
- `repository-adapters` [refs] - Implement or modify database repository adapters. Use when adding adapter methods, changing queries, or mapping database errors while preserving ...
- `roundhouse-x402` - Discover x402-paid services and ERC-8004 agent identity via Roundhouse (open catalog, paid SQL, MCP server, rh-x402 CLI), and optionally settle ...
- `schema-boundary-typing` [refs] - Introduce or refine runtime schema validation at untrusted boundaries so static TypeScript types stay truthful.
- `schema-markup` [refs, scripts] - Use for any JSON-LD, schema.org, rich-result or structured-data request, before writing markup.
- `scientific-db-pubmed-database` - Direct PubMed and NCBI E-utilities search workflows for biomedical literature, MeSH queries, PMID lookup, citation retrieval, and API-backed ...
- `scientific-db-uspto-database` - USPTO patent and trademark data workflow for official record lookup, PatentSearch queries, TSDR checks, assignment data, and reproducible IP research ...
- `scientific-pkg-gget` - gget CLI and Python workflow for quick genomic database queries, sequence lookup, BLAST-style searches, enrichment checks, and reproducible ...
- `sql-database-assistant` [refs, scripts] - Write, fix and speed up SQL: slow queries, EXPLAIN plans, indexes, ORM migrations (Prisma, Drizzle, SQLAlchemy).
- `tech-stack-evaluator` [refs, scripts, assets] - Compare frameworks or tech stacks before committing: side-by-side scoring, total cost of ownership, ecosystem health and migration risk.

### 9. Testing and Quality Assurance (83 skills)

Skills for unit, integration and end-to-end tests and for proof of work.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `test-driven-development` | Known top skill in this sector; has references; 2 files | Drives development with tests using the red-green-refactor loop. |
| `vitest-testing` | Known top skill in this sector; 1 file | Modern TypeScript/JavaScript testing with Vitest. Fast unit and integration tests, native ESM support, Vite-powered HMR, and comprehensive mocking. ... |
| `verification-before-completion` | Known top skill in this sector; 1 file | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and ... |
| `verification-loop` | Known top skill in this sector; 1 file | Run a six-phase verification of a Claude Code session's work — build, type check, lint, tests with coverage, security grep, and diff review — then ... |
| `api-testing` | Known top skill in this sector; 1 file | HTTP API testing for TypeScript (Supertest) and Python (httpx, pytest). |
| `interview-mapper` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 97 files | Use when coding or making sense of one interview transcript (customer, JTBD, expert, usability, exit). |

**All skills in this sector**

- `ab-test-setup` [refs, scripts] - Use before planning or launching any A/B, split or multivariate test, or when asked if a result is significant.
- `agent-runtime-gateway-smoke-test` - Verify a local agent API, temporary gateway tunnel, and remote sandbox callback with a tool-free task, then restore the original app connection.
- `ai-regression-testing` - Regression testing strategies for AI-assisted development.
- `analytical-method-validation` [refs, scripts, assets] - Plans, executes, and documents validation, verification, and transfer of analytical procedures under the governing framework - ICH Q2(R2) and Q14, ...
- `api-testing` - HTTP API testing for TypeScript (Supertest) and Python (httpx, pytest).
- `ast-grep` [refs, scripts, assets] - Use when you need ast-grep structural search, linting, or safe codemod rewrites, especially for requests that mention ast-grep, sg, codemod, rule ...
- `benchmark-optimization-loop` [refs] - - Turn a user's improvement goal into a bounded benchmark-guided loop: define success and hard constraints, establish a baseline, test one-hypothesis ...
- `browser-qa` - Run automated post-deploy UI verification with a browser automation MCP (claude-in-chrome, Playwright, or Puppeteer): console-error and Core Web ...
- `bun-jest-migration` - Use when migrating from Jest to Bun's test runner, import compatibility, mocks, and config.
- `bun-test-basics` - Use for bun:test syntax, assertions, describe/it, test.skip/only/each, and basic patterns.
- `bun-test-coverage` - Use for test coverage with Bun, --coverage flag, lcov reports, thresholds, and CI integration.
- `bun-test-lifecycle` - Use for test lifecycle hooks: beforeAll, afterAll, beforeEach, afterEach, fixtures, preload.
- `bun-test-mocking` - Use for mock functions in Bun tests, spyOn, mock.module, implementations, and test doubles.
- `changelog-generator` [refs, scripts, assets] - Write release notes and CHANGELOG.md from commits and pick the next semver version.
- `ci-cd-pipeline-builder` [refs, scripts] - Generate a CI/CD workflow for a repo from its detected stack: lint, test, build, deploy.
- `context-map` [refs, assets] - Use when the user explicitly wants a pre-edit scoping pass — mapping candidate files, tests, and reference patterns before implementation.
- `coverage` - Find what is not tested: map untested pages and flows and coverage gaps.
- `cpp-testing` - Use only when writing/updating/fixing C++ tests, configuring GoogleTest/CTest, diagnosing failing or flaky tests, or adding coverage/sanitizers.
- `csharp-testing` - C# and .NET testing patterns with xUnit, FluentAssertions, mocking, integration tests, and test organization best practices.
- `django-tdd` - Django testing strategies with pytest-django, TDD methodology, factory_boy, mocking, coverage, and testing Django REST Framework APIs.
- `django-verification` - Run the full Django verification loop — environment check, mypy/ruff/black linting, migration safety, pytest with coverage targets, pip-audit and ...
- `doubt-driven-development` [refs] - Subjects every non-trivial decision to a fresh-context adversarial review before it stands.
- `e2e-testing` - Playwright E2E testing patterns, Page Object Model, configuration, CI/CD integration, artifact management, and flaky test strategies.
- `finishing-a-development-branch` - Use when implementation is complete, all tests pass, and you need to decide how to integrate the work
- `fsharp-testing` - F# testing patterns with xUnit, FsUnit, Unquote, FsCheck property-based testing, integration tests, and test organization best practices.
- `generate` - Use when asked to write Playwright or e2e tests for a page, component or feature ('write tests', 'add tests for', 'e2e test').
- `godot-testing` - Testing Godot 4 GDScript projects - a zero-dependency headless check scene, gdUnit4 and GUT suites, scene-runner tests, signal assertions, and CI ...
- `golang-testing` - Go testing patterns including table-driven tests, subtests, benchmarks, fuzzing, and test coverage.
- `grilling` - Grill the user relentlessly about a plan, decision, or idea.
- `idea-refine` [scripts] - Refines raw ideas into sharp, actionable concepts through structured divergent and convergent thinking.
- `interview-mapper` [refs, scripts, assets] - Use when coding or making sense of one interview transcript (customer, JTBD, expert, usability, exit).
- `interview-me` - Extracts what the user actually wants instead of what they think they should want.
- `jest-generator` - Generate Jest unit tests for JavaScript/TypeScript with mocking, coverage.
- `kotlin-testing` - Kotlin testing patterns with Kotest, MockK, coroutine testing, property-based testing, and Kover coverage.
- `laravel-tdd` - Laravel testing strategies with PHPUnit, Pest, model factories, HTTP tests, Sanctum authentication testing, mocking, and coverage.
- `laravel-verification` - Verification loop for Laravel projects: env checks, linting, static analysis, tests with coverage, security scans, and deployment readiness.
- `migrate` - Use when moving tests from Cypress or Selenium to Playwright ('migrate tests', 'convert tests', 'replace selenium').
- `migrate-to-shoehorn` - Migrate test files from `as` type assertions to @total-typescript/shoehorn.
- `mobile-app-testing` - Mobile app testing with unit tests, UI automation, performance testing.
- `module-regression` - - Govern cross-module regression in large repositories with a REGRESSION.md ledger that records each module's downstream consumers and executable ...
- `mutation-testing` - Validate test effectiveness with mutation testing using Stryker (TypeScript/JavaScript with Vitest or bun test via @hughescr/stryker-bun-runner) and ...
- `neovim` [refs] - Edit, debug, and validate Neovim Lua configurations, and develop, test, and release Neovim Lua plugins.
- `ontology-term-resolution` [refs, scripts] - Resolves free-text scientific labels to ontology term IDs and validates existing CURIEs against the EBI Ontology Lookup Service (OLS4).
- `orch-change-feature` - Orchestrate altering an existing, working feature to new desired behavior — update its tests to the new spec, change the implementation to match, ...
- `passive-deal-screener` [refs, scripts] - Use when a passive investor shares a private deal (syndication, preferred equity, bridge fund, private credit) to screen as an LP.
- `perl-testing` - Perl testing patterns using Test2::V0, Test::More, prove runner, mocking, coverage with Devel::Cover, and TDD methodology.
- `playwright` [refs] - Browser automation and E2E testing with Playwright. Auto-detects dev servers, writes clean test scripts. Test pages, fill forms, take screenshots, ...
- `pw` - Use for any Playwright or end-to-end browser testing work: writing tests, fixing flaky ones, migrating from Cypress or Selenium, CI setup, TestRail ...
- `pw-init` - Use when setting up Playwright in a project ('set up playwright', 'add e2e tests', 'configure playwright', 'init playwright').
- `python-testing` - Python testing strategies using pytest, TDD methodology, fixtures, mocking, parametrization, and coverage requirements.
- `quarkus-tdd` - Test-driven development for Quarkus 3.x LTS using JUnit 5, Mockito, REST Assured, Camel testing, and JaCoCo.
- `quarkus-verification` - Verification loop for Quarkus projects: build, static analysis (Checkstyle, PMD, SpotBugs), tests with JaCoCo coverage, OWASP dependency and ...
- `ralphinho-rfc-pipeline` - Split an RFC into a multi-agent execution DAG — decompose into work units with dependencies and acceptance tests, run research, plan, implement, ...
- `react-testing` - React component testing with React Testing Library, Vitest/Jest, MSW for network mocking, accessibility assertions with axe, and the decision ...
- `report` - Summarize Playwright results. Use whenever the user asks how tests went, for a test report or status.
- `rust-testing` - Rust testing patterns including unit tests, integration tests, async testing, property-based testing, mocking, and coverage.
- `scaffold-exercises` - Create exercise directory structures with sections, problems, solutions, and explainers that pass linting.
- `senior-qa` [refs, scripts] - Write and improve tests for React or Next.js apps: Jest, React Testing Library, MSW mocks, Playwright E2E, coverage gaps.
- `setup-pre-commit` - Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo.
- `ship-web-games` - Package, deploy, and verify a playable Three.js or web game.
- `short-twin-camera` [scripts] - Recut a finished vertical short with the creator’s trained HeyGen Avatar 6 twin below the demo.
- `source-driven-development` - Grounds every implementation decision in official documentation.
- `spec-driven-workflow` [refs, scripts] - Use when a feature should be specified before coding (acceptance criteria, spec-first, tests from specs).
- `springboot-tdd` - Test-driven development for Spring Boot using JUnit 5, Mockito, MockMvc, Testcontainers, and JaCoCo.
- `springboot-verification` - Run the full Spring Boot verification loop — Maven or Gradle build, SpotBugs, PMD, and Checkstyle static analysis, unit and Testcontainers ...
- `stress-test` - Stress-test a plan built on untested assumptions. Use whenever the user bets on a hockey-stick model or long pilot.
- `swift-protocol-di-testing` - Protocol-based dependency injection for testable Swift code — mock file system, network, and external APIs using focused protocols and Swift Testing.
- `taste-application` [scripts] - Generate new video against a distilled style pack and cut it into a finished piece - plan takes from the reference's cut rhythm, generate on fal, ...
- `tdd` - Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests.
- `tdd-guide` [refs, scripts, assets] - Test-first development and test generation for Jest, Pytest, JUnit, Vitest or Mocha: red-green-refactor, fixtures and mocks, coverage gaps.
- `tdd-workflow` - Test-driven development workflow: write a failing test first, watch it fail, implement the smallest change to green, then refactor with 80%+ coverage ...
- `test-collaboration` - Inventory and govern a project's test assets. Connect requirements, business rules, risks, bugs, and cross-boundary contracts to stable TEST-IDs and ...
- `test-driven-development` [refs] - Drives development with tests using the red-green-refactor loop.
- `test-playable-web-games` - Test a playable browser game end to end with deterministic fixtures and real browser evidence.
- `test-quality-analysis` - Detect test smells, overmocking, flaky tests, and coverage issues.
- `testing-workflows` [refs] - Write, run, and debug Go tests, unit and integration, and diagnose Go build, toolchain, and CI-parity failures (GOROOT/GOTOOLDIR overrides, ...
- `testrail` - Use when syncing Playwright tests with TestRail ('testrail', 'sync test cases', 'push results to testrail', 'import from testrail').
- `type-test-authoring` [refs] - Write compile-time type tests that protect public TypeScript APIs, inference behavior, and negative cases.
- `verification-before-completion` - Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and ...
- `verification-loop` - Run a six-phase verification of a Claude Code session's work — build, type check, lint, tests with coverage, security grep, and diff review — then ...
- `vitest-testing` - Modern TypeScript/JavaScript testing with Vitest. Fast unit and integration tests, native ESM support, Vite-powered HMR, and comprehensive mocking. ...
- `windows-desktop-e2e` - E2E testing for Windows native desktop apps (WPF, WinForms, Win32/MFC, Qt) using pywinauto and Windows UI Automation.
- `yoruba-localization-testing` - Test Yoruba (yo) and English bilingual interfaces for tone marks, underdots, Unicode normalization, translation fallback, and accessibility.

### 10. Debugging and Troubleshooting (34 skills)

Skills for finding the cause of errors, crashes and slow code.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `systematic-debugging` | Known top skill in this sector; 6 files | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| `agent-introspection-debugging` | Known top skill in this sector; 1 file | Structured self-debugging workflow for AI agent failures using capture, diagnosis, contained recovery, and introspection reports. |
| `acquire-codebase-knowledge` | Known top skill in this sector; has references; has scripts; has assets; 14 files | Use this skill when the user explicitly asks to map, document, or onboard into an existing codebase. |
| `deeptools` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 10 files | NGS analysis toolkit. BAM to bigWig conversion, QC (correlation, PCA, fingerprints), heatmaps/profiles (TSS, peaks), for ChIP-seq, RNA-seq, ATAC-seq ... |
| `slo-architect` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 10 files | Use when defining or reviewing SLOs, SLIs, error budgets or burn-rate alerts. |
| `linkedin-profile` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 8 files | Use when auditing or rewriting a LinkedIn profile (headline, About, experience, Featured). |

**All skills in this sector**

- `acquire-codebase-knowledge` [refs, scripts, assets] - Use this skill when the user explicitly asks to map, document, or onboard into an existing codebase.
- `agent-introspection-debugging` - Structured self-debugging workflow for AI agent failures using capture, diagnosis, contained recovery, and introspection reports.
- `data-quality-auditor` [refs, scripts] - Use before analysis or model training on any dataset, or when asked to profile data or hunt missing values and outliers.
- `debugging-and-error-recovery` - Guides systematic root-cause debugging. Use when tests fail, builds break, something that worked yesterday broke, behavior doesn't match ...
- `deeptools` [refs, scripts, assets] - NGS analysis toolkit. BAM to bigWig conversion, QC (correlation, PCA, fingerprints), heatmaps/profiles (TSS, peaks), for ChIP-seq, RNA-seq, ATAC-seq ...
- `defense-in-depth-validation` - Validate at every layer data passes through to make bugs impossible.
- `dhdna-profiler` [refs] - Applies the DHDNA framework as an exploratory rubric for reasoning and writing patterns in supplied text.
- `diagnosing-bugs` [scripts] - Diagnosis loop for hard bugs and performance regressions.
- `error-handling` - Patterns for robust error handling across TypeScript, Python, and Go.
- `fictiv` [refs, scripts] - Operates Fictiv (app.fictiv.com), the on-demand manufacturing platform, end to end in the user's browser.
- `fix` - Diagnose and fix a failing or flaky Playwright test. Use whenever a test fails, passes only sometimes, breaks intermittently or needs fixing.
- `fix-layout-shift` [scripts] - Find and fix every layout shift in an app — content that jumps when fonts, images, or data arrive, buttons that move right before you click them, ...
- `focused-fix` - Use when a whole feature or module is broken and needs fixing end to end ('make X work', 'the Y module is broken').
- `git-signing-troubleshoot` [refs] - Use when commits, tags, or pushes are blocked by GPG or SSH signing failures — including 1Password op-ssh-sign errors, failed to fill whole buffer, ...
- `go-error-patterns` [refs] - Use when Go error-handling design or function-type mismatches surface — including `func(string) error` vs concrete constructors, package-local type ...
- `growth-log` - Write growth log entries that extract reusable patterns from completed work — root cause, transferable rule, and a recognizable signal — instead of ...
- `intent-driven-development` - Turn ambiguous or high-impact product and engineering changes into scoped, verifiable acceptance criteria before or alongside implementation.
- `linkedin-profile` [refs, scripts, assets] - Use when auditing or rewriting a LinkedIn profile (headline, About, experience, Featured).
- `mobile-app-debugging` - Mobile app debugging for iOS, Android, cross-platform frameworks.
- `module-governance` - - Establish or maintain a business module's local agent instructions, domain-context links, and interface ownership when implementing a new module or ...
- `network-bgp-diagnostics` - Diagnostics-only BGP troubleshooting patterns for neighbor state, route exchange, prefix policy, AS path inspection, and safe evidence collection.
- `network-interface-health` - Diagnose interface errors, drops, CRCs, duplex mismatches, flapping, speed negotiation issues, and counter trends on routers, switches, and Linux ...
- `orch-fix-defect` - Orchestrate fixing a bug — reproduce it as a failing regression test, fix to green, review, and gated commit — by delegating each phase to the ...
- `page-cro` [scripts] - Fix a page that is not converting: section by section audit with fixes ranked by impact.
- `pathway-enrichment` [refs, scripts] - Performs pathway and gene-set enrichment analysis on gene lists or ranked gene data and interprets the results.
- `performance-optimization` [refs] - Optimizes application performance across frontend, backend, queries, and databases.
- `performance-profiler` [refs, scripts] - Use for a slow endpoint, memory leak, CPU spike, large bundle or performance budget in Node.js, Python or Go, before optimizing.
- `performance-profiling` [refs] - Guide performance profiling for Apple platform apps with Instruments, Xcode diagnostics, and MetricKit.
- `popup-cro` [refs] - Use when creating or fixing a popup, modal, exit-intent, slide-in or banner meant to convert.
- `red-green-proof` [scripts] - Turns a suspected bug into a proven one. Verify the cause against reality before claiming it, write a test that FAILS on the current code, apply the ...
- `root-cause-tracing` - Systematically trace bugs backward through call stack to find original trigger.
- `slo-architect` [refs, scripts, assets] - Use when defining or reviewing SLOs, SLIs, error budgets or burn-rate alerts.
- `systematic-debugging` - Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes
- `tsc-error-triage` [refs] - Diagnose and resolve TypeScript compiler errors by finding the smallest root-cause fix before editing call sites.

### 11. Code Review and Auditing (96 skills)

Skills for review, audit, refactoring and quality checks.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `code-review` | Known top skill in this sector; 2 files | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented ... |
| `requesting-code-review` | Known top skill in this sector; 2 files | Use when completing tasks, implementing major features, or before merging to verify work meets requirements |
| `receiving-code-review` | Known top skill in this sector; 1 file | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires ... |
| `adversarial-reviewer` | Known top skill in this sector; 1 file | Tough, critical review of a diff or PR before merge, through hostile reviewer personas that catch shared blind spots. |
| `vpe-review` | Known top skill in this sector; 1 file | Challenge a plan on delivery speed, eng hiring, team structure or on-call. Use when asked or /c-level-agents:vpe-review. |
| `audit` | Known top skill in this sector; 1 file | a user-authored audit skill |

**All skills in this sector**

- `adversarial-reviewer` - Tough, critical review of a diff or PR before merge, through hostile reviewer personas that catch shared blind spots.
- `aims-audit` - ISO 42001 AI readiness check. Use before a stage 1 or internal audit, or /compliance-os:aims-audit.
- `audit` - a user-authored audit skill
- `audit-reference-originality` [refs, scripts] - Audit a website or digital experience against its supplied source references for originality and plagiarism risk.
- `audit-verify-explain-grade-5` - Audit work, verify claims with concrete evidence, and explain the result in simple grade-5 language.
- `build-game-monster-system` [refs] - Build, integrate, audit, or refactor rigged monsters for Three.js and web action games.
- `build-vesperfall-review-assets` [refs, scripts] - Build truthful Vesperfall asset-library review pairs from transparent PNG references and live Three.js, FBX, or img2threejs models.
- `cco-review` - Challenge a churn, retention, segment or CS hiring plan. Use whenever asked or /c-level-agents:cco-review.
- `cdo-review` - Use for /c-level-agents:cdo-review, or to challenge a plan touching training-data rights, data architecture or data monetization.
- `cfo-review` - Challenge a plan that spends real money: hiring wave, raise, channel budget. Use whenever asked or /c-level-agents:cfo-review.
- `channel-economics` [refs, scripts, assets] - Use for a direct vs partner channel review: fully loaded cost to serve, channel ROI and the best channel mix under constraints.
- `ciso-review` - Challenge a plan touching customer data, compliance or prod access. Use when asked or /c-level-agents:ciso-review.
- `click-path-audit` - Trace every user-facing button/touchpoint through its full state change sequence to find bugs where functions individually work but cancel each other ...
- `cmo-review` - Use for /c-level-agents:cmo-review, or to challenge positioning, ICP, messaging or channel mix before a launch.
- `code-review` - Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented ...
- `code-review-and-quality` [refs] - Conducts multi-axis code review. Use before merging any change. Use when reviewing code written by yourself, another agent, or a human. Use when you ...
- `code-simplification` - Simplifies code for clarity. Use when refactoring code for clarity without changing behavior. Use when code works but is harder to read, maintain, or ...
- `codehealth-mcp` - Real-time structural Code Health via CodeScene MCP — review before edits, verify score deltas after changes, gate commits and PRs.
- `coding-standards` - Baseline cross-project coding conventions for naming, readability, immutability, and code-quality review.
- `company-os` [refs] - Use when choosing or setting up how the company runs: EOS, Scaling Up or OKRs, accountability chart, scorecard, meeting rhythm, quarterly rocks.
- `compliance-os` [refs, scripts, assets] - Use when running several compliance frameworks at once: which apply, where controls overlap, a mock audit or one evidence checklist.
- `compliance-readiness` - Use for /compliance-os:compliance-readiness, or before adding a framework or planning the annual audit calendar.
- `confluence-expert` [refs, scripts] - Use when building or restructuring a Confluence space: page hierarchy, permissions, templates, Jira macros or a content audit.
- `connections-optimizer` - Reorganize the user's X and LinkedIn network with review-first pruning, add/follow recommendations, and channel-specific warm outreach drafted in the ...
- `conventional-commit-review` - Reviews staged changes and drafts a Conventional Commits-compliant commit message with the right type, scope, and length.
- `council-multi-model` [scripts] - Add one optional external Codex critique after the existing council has produced a decision draft.
- `cpo-review` - Challenge a roadmap, PMF claim or feature kill. Use whenever asked or /c-level-agents:cpo-review.
- `cpp-coding-standards` - C++ coding standards based on the C++ Core Guidelines (isocpp.github.io).
- `cro-review` - Challenge a forecast, win-rate drop or sales hires. Use whenever asked or /c-level-agents:cro-review.
- `cto-review` - Challenge an architecture bet, 10x scaling plan or rebuild vs buy. Use whenever asked or /c-level-agents:cto-review.
- `customs-trade-compliance` - Codified customs and trade compliance expertise — HS/HTS tariff classification with GRI rules, commercial invoices and entry documentation, Incoterms ...
- `decision-logger` [scripts] - Use when logging a decision after a board meeting, reviewing past decisions or checking overdue actions.
- `dependency-auditor` [refs, scripts, assets] - Audit project dependencies for CVEs and licenses and plan safe upgrades.
- `dotnet-patterns` - Idiomatic C# and .NET patterns, conventions, dependency injection, async/await, and best practices for building robust, maintainable .NET ...
- `ecc-contribution-review` [refs, scripts] - Prepare an ECC skill contribution for review by organizing repository, install-surface, cross-harness, validation, security, and commit observations ...
- `ecc-conventions` - Development conventions and patterns for ECC. JavaScript project with conventional commits.
- `fda-qsr-audit-prep` - Use for /compliance-os:fda-qsr-audit-prep, or before an FDA inspection, QMSR internal audit or Form 483 response.
- `feature-flags-architect` [refs, scripts, assets] - Use before adding, rolling out or retiring a feature flag or kill switch, or when flag debt piles up.
- `fluidsim` [refs, scripts] - Plans, configures, inspects, restarts, and analyzes bounded FluidSim computational-fluid-dynamics simulations with explicit numerical-validity and ...
- `founder-coach` [refs] - Use when a founder is the bottleneck, can't delegate, is burning out or is moving from IC to CEO.
- `gc-review` - Use for /c-level-agents:gc-review, or to challenge a term sheet, customer MSA, IP assignment or regulatory exposure before signing.
- `gdpr-audit-prep` - Use for /compliance-os:gdpr-audit-prep, or before a GDPR review, post-breach audit or DPA investigation.
- `genomic-coordinates` [refs, scripts] - Converts genomic intervals between coordinate conventions, normalises and compares variant representations, and detects assembly or contig-naming ...
- `golang-patterns` - Idiomatic Go patterns, best practices, and conventions for building robust, efficient, and maintainable Go applications.
- `healthcare-phi-compliance` - Protected Health Information (PHI) and PII compliance patterns for healthcare applications: data classification, row-level access control, ...
- `hexagonal-architecture` - Design, implement, and refactor Ports & Adapters systems with clear domain boundaries, dependency inversion, and testable use-case orchestration ...
- `hipaa-compliance` - HIPAA-specific entrypoint for healthcare privacy and security work.
- `homelab-network-readiness` - Readiness checklist for homelab VLAN segmentation, local DNS filtering (Pi-hole, AdGuard Home), and WireGuard-style remote access.
- `human-gate` [refs, scripts, assets] - Use before shipping anything that needs human sign-off (a plan, spec, report, page, migration or irreversible action).
- `implementation-review` [refs] - Review completed code changes, diffs, and implementation revisions for merge readiness, or draft and harden an implementation plan before work starts ...
- `isms-audit-expert` [refs, scripts] - Use for ISO 27001 audit work: internal or surveillance audits, Annex A control evidence, Statement of Applicability, nonconformities, Stage 1 and 2 ...
- `iso-standards-readiness` [refs, scripts, assets] - Prepares and structurally reviews readiness evidence for ISO management-system and laboratory-competence standards - ISO 13485 medical device QMS, ...
- `iso13485-audit-prep` - Use for /compliance-os:iso13485-audit-prep, or before an ISO 13485 internal audit or DHF closure.
- `iso27001-audit-prep` - Use for /compliance-os:iso27001-audit-prep, or before an ISO 27001 internal, surveillance or stage 1 audit.
- `issue-review` - Review a GitHub issue the way /code-review reviews a PR.
- `karpathy-guidelines` - Behavioral guidelines to reduce common LLM coding mistakes.
- `master-agreement-generator` [refs, scripts] - Generate review drafts of counterparty master agreements from one template plus a JSON spec, with role-selected clauses and a Schedule A workflow ...
- `mcp-dependency-review` - Statically review MCP configuration for mutable package references before approval or CI, without executing discovered MCP servers.
- `md-review` [refs, scripts, assets] - Use when converting a markdown code review with diff blocks and severity callouts into a two-column HTML review.
- `memory-review` - Review what the agent has learned in auto-memory: what to promote to permanent rules, stale entries to prune, duplicates to merge.
- `ms365-tenant-manager` [refs, scripts] - Use for Microsoft 365 tenant administration (Entra ID users, Exchange Online, Teams, licenses, Conditional Access, compliance reports).
- `named-persona-adversarial-review` [refs] - Use when a PR has architectural or UX impact, or automated review feels generic, and you want it reviewed through named engineers' documented views ...
- `orch-refine-code` - Orchestrate a behavior-preserving refactor — confirm tests are green, restructure without changing behavior, keep tests green, review, and gated ...
- `org-health-diagnostic` [refs, scripts] - Use for a whole-company health check before a board review or when functions seem at risk.
- `peer-review` [refs, scripts, assets] - Prepares evidence-bounded, constructive peer-review drafts and structured manuscript assessments.
- `perl-patterns` - Modern Perl 5.36+ idioms, best practices, and conventions for building robust, maintainable Perl applications.
- `plankton-code-quality` - Write-time code quality enforcement using Plankton — auto-formatting, linting, and Claude-powered fixes on every file edit via hooks.
- `ponytail` - Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read.
- `ponytail-audit` - Quality audit of a whole repo: bugs, security holes, what breaks under real load, risky code without tests, slow paths, and what to delete, merge or ...
- `ponytail-review` - Quality review of a change: is the logic right, is it safe, does it hold under real load, is risky code tested, is it fast enough, and is every line ...
- `pr-review-expert` - File-by-file pull request review for bugs, security and quality, with a merge verdict.
- `prediction-market-risk-review` - Review prediction-market, basket, oracle, and trading-agent workflows for compliance, safety, data-quality, privacy, and execution risk.
- `procurement-optimizer` [refs, scripts, assets] - Cut spend on software and suppliers: SaaS audit, category spend review, slow purchasing cycles, supplier consolidation.
- `product-lens` - Validate the why before building through four product diagnostics — a YC-style product diagnostic that produces PRODUCT-BRIEF.md with a go/no-go ...
- `production-audit` - Local-evidence production readiness audit for shipped apps, pre-launch reviews, post-merge checks, and "what breaks in prod?" questions without ...
- `pw-review` - Use when reviewing Playwright tests for quality ('review tests', 'audit tests', 'playwright best practices check').
- `python-patterns` - Pythonic idioms, PEP 8 standards, type hints, and best practices for building robust, efficient, and maintainable Python applications.
- `qms-audit-expert` [refs, scripts] - Use for ISO 13485 internal audits: planning the program, running an audit, classifying findings or preparing for an external audit.
- `quality-manager-qmr` [refs, scripts] - Use for QMR duties under ISO 13485 5.5.2: management review, quality policy and objectives, quality KPIs and cost of quality.
- `qutip` [refs, scripts] - Simulate and audit closed and open quantum-system models with QuTiP 5, including deterministic, trajectory, steady-state, spectral, and phase-space ...
- `receiving-code-review` - Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires ...
- `requesting-code-review` - Use when completing tasks, implementing major features, or before merging to verify work meets requirements
- `review-comment-resolution` [refs] - Apply pull request review feedback by assessing comments, fixing valid concerns, pushing the branch, and waiting for checks.
- `santa-method` - Multi-agent adversarial verification: two independent reviewers with the same rubric must both pass before output ships, with a fix-and-re-review ...
- `seo-audit` [refs, scripts] - Find why a site is not ranking: technical SEO, on-page issues, meta tags, site health.
- `shap` [refs, scripts] - Explain and audit machine-learning predictions with SHAP.
- `soc2-compliance` [refs, scripts] - Use when the user asks to prepare for SOC 2 audits, map Trust Service Criteria, build control matrices, collect audit evidence, perform gap analysis, ...
- `source-audit` [refs, scripts] - Use before publishing a draft that cites links: verify that each claim is actually supported by the source it points to, link by link.
- `tech-debt` [refs] - Use when reworking a change to prevent tech debt, or auditing existing debt to categorize, score, and prioritize the refactor backlog.
- `tech-debt-tracker` [refs, scripts, assets] - Find, rank and track tech debt in a codebase. Use whenever the user asks what to refactor first, plans a cleanup sprint, modernizes legacy code or ...
- `vendor-management` [refs, scripts, assets] - Use when scoring or auditing vendors: scorecards, SLA compliance and service credits, third-party risk tier or a tier-1 vendor review.
- `vpe-review` - Challenge a plan on delivery speed, eng hiring, team structure or on-call. Use when asked or /c-level-agents:vpe-review.
- `web-performance-audit` - Web performance audits with Core Web Vitals, bottleneck identification, optimization recommendations.
- `weekly-review` [refs, scripts, assets] - Use when someone wants to run a weekly review, close open loops, audit stalled projects and commitments, get their system back to trusted, restart a ...
- `woocommerce-code-review` - Review WooCommerce code changes for coding standards compliance.
- `workspace-surface-audit` - Audit the active repo, MCP servers, plugins, connectors, env surfaces, and harness setup, then recommend the highest-value ECC-native skills, hooks, ...

### 12. DevOps, Cloud and Deployment (46 skills)

Skills for build, release, cloud, containers and operations.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `aws-solution-architect` | Known top skill in this sector; has references; has scripts; has assets; 9 files | Use when designing or costing an AWS architecture (serverless, Lambda, API Gateway, DynamoDB, ECS, Aurora, CloudFormation, migration to AWS). |
| `azure-cloud-architect` | Known top skill in this sector; has references; has scripts; 7 files | Use when designing or costing an Azure architecture (AKS, App Service, Functions, Cosmos DB, Bicep or ARM, Azure DevOps, migration to Azure). |
| `aws-lambda-go-deployment` | Known top skill in this sector; has references; 5 files | Use when deploying or debugging Go-based AWS Lambda packaging, bootstrap, runtime, or handler issues — not when the main failure is SAM stack wiring, ... |
| `app-store-deployment` | Known top skill in this sector; 1 file | Publishes mobile applications to iOS App Store and Google Play with code signing, versioning, and CI/CD automation. |
| `pkpd-modeling` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 28 files | Pharmacokinetic and pharmacodynamic modelling and simulation - non-compartmental analysis, compartmental and population PK, PK/PD and ... |
| `cmmc-readiness` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 11 files | Use when a defense contractor or subcontractor is preparing for a CMMC 2.0 Level 2 self-assessment or C3PAO assessment, calculating or checking an ... |

**All skills in this sector**

- `app-store-deployment` - Publishes mobile applications to iOS App Store and Google Play with code signing, versioning, and CI/CD automation.
- `aws-lambda-go-deployment` [refs] - Use when deploying or debugging Go-based AWS Lambda packaging, bootstrap, runtime, or handler issues — not when the main failure is SAM stack wiring, ...
- `aws-sdk-v2-to-v3-migration` [refs] - Use when the codebase still imports from 'aws-sdk' v2, uses new AWS.*() constructors, .promise() calls, AWS.config.update(), DocumentClient, or ...
- `aws-solution-architect` [refs, scripts, assets] - Use when designing or costing an AWS architecture (serverless, Lambda, API Gateway, DynamoDB, ECS, Aurora, CloudFormation, migration to AWS).
- `azure-cloud-architect` [refs, scripts] - Use when designing or costing an Azure architecture (AKS, App Service, Functions, Cosmos DB, Bicep or ARM, Azure DevOps, migration to Azure).
- `blue-cloudy-clean-modern` - Create a clean modern design system with a luminous blue sky atmosphere, soft drifting cloud light, minimal white framing, and serene premium ...
- `bun-cloudflare-workers` - This skill should be used when the user asks about "Cloudflare Workers with Bun", "deploying Bun to Workers", "wrangler with Bun", "edge deployment", ...
- `bun-docker` - Use for Docker with Bun, Dockerfiles, oven/bun image, containerization, and deployments.
- `canary-watch` - Monitors and verifies deployed URLs after releases by checking HTTP endpoints, SSE streams, static assets, console errors, and performance ...
- `clefcut-cloudflare-remotion-video` [refs, scripts] - Remotion video QA with Cloudflare CLEF and CLAIRIC. Use when rendering, checking, fixing, or delivering a Remotion video in any project.
- `cloud-finops` [refs, scripts, assets] - Use for any cloud cost question on AWS, Azure or Google Cloud - a bill that jumped or one service that spiked (NAT gateway, egress, storage), cost ...
- `cloud-security` [refs, scripts] - Use when checking AWS, Azure or GCP for security misconfigurations: IAM privilege escalation, public buckets, open security groups, IaC gaps.
- `cloudflare-d1-query-tuning` [refs] - Tune slow Cloudflare D1 queries and D1-backed repository access without schema or migration changes.
- `cmmc-readiness` [refs, scripts, assets] - Use when a defense contractor or subcontractor is preparing for a CMMC 2.0 Level 2 self-assessment or C3PAO assessment, calculating or checking an ...
- `dashboard-builder` - Build monitoring dashboards that answer real operator questions for Grafana, SigNoz, and similar platforms.
- `deployment-patterns` - Deployment workflows, CI/CD pipeline patterns, Docker containerization, health checks, rollback strategies, and production readiness checklists for ...
- `docker-compose-dev` [refs] - Run a service stack locally using Docker Compose for prod-like development (e.g.
- `docker-development` [refs, scripts] - Use for any Dockerfile or docker-compose file to write, optimize or review, before editing it.
- `docker-patterns` - Docker and Docker Compose patterns for local development, hardened CLI installer harnesses, container security, networking, volumes, and ...
- `enterprise-agent-ops` - Operational controls for long-lived or cloud-hosted agent systems — runtime lifecycle (start, pause, stop, restart), observability (logs, metrics, ...
- `gcp-cloud-architect` [refs, scripts] - Design, deploy and cut the cost of Google Cloud setups: Cloud Run, GKE, Functions, Cloud SQL, BigQuery, moving to GCP.
- `ginkgo-cloud-lab` [refs] - Guides protocol selection, input preparation, pricing checks, and browser ordering on Ginkgo Bioworks Cloud Lab (cloud.ginkgo.bio).
- `go-docker-builds` [refs] - Containerize Go services with production-ready multi-stage Docker builds.
- `goreleaser-release-pipeline` [refs] - Use when setting up, debugging, or fixing a GoReleaser v2 release pipeline — especially Release Please tag issues, missing release assets, or publish ...
- `helm-chart-builder` [refs, scripts] - Use for any Helm chart to create, review or harden (values.yaml, templates, subcharts, RBAC, pod security), before editing it.
- `hugo` [refs] - Hugo static site generator with Tailwind v4, headless CMS (Sveltia/Tina), Cloudflare deployment.
- `kubernetes-operator` [refs, scripts, assets] - Use when building a Kubernetes operator or CRD (controller-runtime, kubebuilder, operator-sdk, KOPF), before writing the controller.
- `kubernetes-patterns` - Kubernetes workload patterns, resource management, RBAC, probes, autoscaling, ConfigMap/Secret handling, and kubectl debugging for production-grade ...
- `logging-best-practices` [refs] - Structured logging with proper levels, context, PII handling, centralized aggregation.
- `model-deployment` [refs] - Deploy ML models with FastAPI, Docker, Kubernetes. Use for serving predictions, containerization, monitoring, drift detection, or encountering ...
- `nextflow` [refs] - Builds, runs, and debugs Nextflow DSL2 pipelines and nf-core workflows.
- `nuxt-production` [refs] - / Nuxt 4 production optimization: hydration, performance, testing with Vitest, deployment to Cloudflare/Vercel/Netlify, and v4 migration.
- `observability-and-instrumentation` [refs] - Instruments code so production behavior is visible and diagnosable.
- `observability-metrics` [refs] - Validate and operate application /health, /metrics, and logging behavior.
- `pkpd-modeling` [refs, scripts, assets] - Pharmacokinetic and pharmacodynamic modelling and simulation - non-compartmental analysis, compartmental and population PK, PK/PD and ...
- `recommendation-system` [refs] - Deploy production recommendation systems with feature stores, caching, A/B testing.
- `release-threeui-demo` [refs, scripts] - Release an interactive web project on ThreeUI with a direct HTML preview, a verified 4K60 MP4, open-source technique skills, and one Fil post with ...
- `sam-cloudformation` [refs] - Use when AWS SAM templates, CloudFormation stacks, or SAM deploys fail on YAML, transforms, resource wiring, or rollback state, or when the deploy ...
- `senior-devops` [refs, scripts] - Set up CI/CD pipelines, infrastructure as code, containers and deployments on AWS, GCP or Azure.
- `ship-gate` [refs, scripts] - Use before deploying or going live ('am I ready to ship', 'can I deploy', 'preflight check').
- `shipping-and-launch` [refs] - Prepares production launches. Use when preparing to deploy to production, or when asking what needs to be in place before shipping. Use when you need ...
- `short-release` - Release a finished 9:16 short on Instagram, YouTube Shorts and TikTok and close the release out.
- `terraform-patterns` - Terraform and OpenTofu infrastructure-as-code patterns for project layout, remote state, modules, variables, secrets, safe plan/apply workflows, and ...
- `terraform-skill` [refs] - Use when writing, reviewing, or debugging Terraform/OpenTofu — modules, tests, CI/CD, security scans, or state operations.
- `uncloud` - Use when managing an Uncloud cluster — deploying services, configuring Caddy ingress, adding static proxy routes for non-cluster devices, publishing ...
- `web-performance-optimization` [refs] - Optimizes web application performance through code splitting, lazy loading, caching strategies, and Core Web Vitals monitoring.

### 13. 3D and Graphics (99 skills)

Skills for 3D scenes, shaders, textures, canvas and visual rendering.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `3d-kasumidera-ultra-realism` | Known top skill in this sector; has references; 18 files | Build or art-direct walkable Three.js environments in Kasumidera’s painterly ultra-realism style. |
| `3d-high-poly-models` | Known top skill in this sector; 3 files | Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare ... |
| `web3d-integration-patterns` | Known top skill in this sector; 1 file | Meta-skill for combining Three.js, GSAP ScrollTrigger, React Three Fiber, Motion, and React Spring for complex 3D web experiences. |
| `babylonjs-engine` | Known top skill in this sector; has references; has scripts; has assets; 11 files | Comprehensive skill for Babylon.js 3D web rendering engine. |
| `aframe-webxr` | Known top skill in this sector; has references; has scripts; has assets; 11 files | Declarative web framework for building browser-based 3D, VR, and AR experiences using HTML and entity-component architecture. |
| `3d-cloth-material` | Known top skill in this sector; 5 files | Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the ... |

**All skills in this sector**

- `3d-cloth-material` - Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the ...
- `3d-construction-sequence` - Animate existing Three.js architecture or equipment assembling from a structural wireframe into finished solids.
- `3d-falling-leaves` - Build recognizable falling leaves in world space using instanced geometry, independent tumble, coupled sideways drift, shared wind, scene occlusion, ...
- `3d-feature-objects` - Build a responsive feature grid with individual lit 3D objects that turn on hover and ease back into their composed poses.
- `3d-four-seasons` - Add coordinated spring, summer, fall, and winter states to a 3D scene, blending foliage, sunlight, sky, ground materials, snow, and particles without ...
- `3d-harbour-water` - Build sheltered waterfronts in Three.js with depth-aware reflections of docks and signs, rain rings, boats that ride the swell, and wakes that follow ...
- `3d-high-poly-models` - Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare ...
- `3d-high-resolution-textures` - Build sharp, physically coherent high-resolution materials for 3D rendering with appropriate PBR maps, texel density, UV direction, mipmaps, ...
- `3d-kasumidera-ultra-realism` [refs] - Build or art-direct walkable Three.js environments in Kasumidera’s painterly ultra-realism style.
- `3d-metal-material` - /- Build hyperrealistic PBR metal in Three.js: steel, brass, gold, copper and iron as true conductors (metalness 1, measured F0 tint, no albedo) with ...
- `3d-modular-buildings` - Model human-scale buildings for a real-time 3D environment.
- `3d-orbit-inspect-demo` - Make a 3D object lean around on hover and open a full inspect view on click.
- `3d-paper-material` - Build a paper sheet in Three.js that reads as paper up close — washi, cotton rag or kraft with baked fibre and tooth relief, laid and chain lines, a ...
- `3d-retina-resolution` - Render a 3D canvas sharply on Retina and HiDPI displays, including explicit 200 percent resolution, synchronized renderer and post-processing sizes, ...
- `3d-sky-background` - Create a camera-correct sky background for a 3D scene with a procedural atmosphere or panorama, horizon haze, aligned sunlight, and coherent ...
- `3d-sky-rays` - Add sun shafts and crepuscular rays to a Three.js or equivalent 3D scene, using scene occlusion, a projected sun position, controlled foreground ...
- `3d-survey-scan` - Add a replayable world-space survey pulse to an existing Three.js scene.
- `3d-ultra-realistic-water` [refs, assets] - Build an ultra-realistic open ocean in Three.js with a deep-water Gerstner spectrum shaded per pixel from analytic derivatives, each wave faded at ...
- `3d-underwater-god-rays` [assets] - Add volumetric underwater god rays to a Three.js scene, marching one drifting swell field along every view ray at half resolution so the light shafts ...
- `3d-virtual-tour` - Build guided and interactive virtual tours through a 3D environment with authored camera paths, room and floor-plan navigation, orbit inspection, ...
- `3d-wood-lighting-scorecard` [refs] - Light carved wood in a dark room in three.js, with procedural grain and pores, one warm key through a window, soft shadows that touch, light shafts, ...
- `3d-wood-material` - Build convincing timber for Three.js as one procedural MeshPhysicalMaterial with growth rings, cathedral figure, pores, medullary rays, checks, tool ...
- `add-shader-cursor-trail` [refs, scripts, assets] - Add the Shaders WebGPU mouse effect used for the Tidal Commons hero: a white twinkling halftone cursor trail driven by ChromaFlow, masked through a ...
- `aframe-webxr` [refs, scripts, assets] - Declarative web framework for building browser-based 3D, VR, and AR experiences using HTML and entity-component architecture.
- `ambient-section-particles` - Add a restrained particle atmosphere inside one section with configurable shapes, density, gravity, wind, sway, rotation, recycling or settling, ...
- `animate-3d-construction` - Animate the assembly of placeable structures and upgrades in a 3D game.
- `animate-procedural-birds` [refs] - Build and animate a small bird in Three.js with a recognizable species silhouette, folding wings, independent head and tail motion, grounded toes and ...
- `babylonjs-engine` [refs, scripts, assets] - Comprehensive skill for Babylon.js 3D web rendering engine.
- `background-grid-webgl` - Create a perspective WebGL background grid with fading lines, subtle particle haze, slow forward drift, and gentle camera parallax.
- `blender-motion-state-inspection` - Inspects Blender characters, rigs, poses, animation retargeting, ground contact, facing direction, or model-vs-motion alignment where screenshots ...
- `blender-web-pipeline` [refs, scripts, assets] - Blender to web export workflows for 3D models and animations.
- `block-first-person-camera-motion` - Animate a first-person Three.js camera for motivated head turns, tabletop push-ins and precise landings.
- `bright-green-tech-system-webgl` - Create a bright-green technical design system with structured split layouts, hard-framed dark surfaces, mono utility labels, and a prominent WebGL ...
- `build-3d-character-selector` [refs, assets] - Make an original 3D cast from identity and full-body references, prepare textured GLBs for the browser, and build a full-body character selection ...
- `build-hybrid-game-assets` - Plan, create, integrate, or audit a hybrid asset pipeline for a Three.js or web game.
- `build-interactive-particle-trail` - Build a cursor or touch particle interaction that emits by distance along the traveled segment into a recycled GPU point pool, with optional ...
- `build-point-cloud-scan` [assets] - Build animated 3D scans from actual mesh topology in Three.js or WebGL.
- `build-retrofuturistic-3d-worlds` [scripts, assets] - Build a realistic retrofuturistic Three.js district from code, from reference and road layout to period architecture, wet materials, lighting, ...
- `build-threejs-enemy-systems` - Build or refactor reusable, data-driven enemy archetype and moveset systems for Three.js action games.
- `build-threejs-scroll-worlds` [refs] - Build rich, scroll-controlled real-time Three.js experiences as one persistent 3D world whose camera, lighting, atmosphere, materials, objects, DOM ...
- `build-ultra-realistic-game-interiors` [refs, assets] - Build or refine photoreal, walkable first-person interiors in Three.js.
- `create-game-vfx` - Create readable, performance-safe Three.js game visual effects.
- `datamol` [refs] - Pythonic wrapper around RDKit with simplified interface and sensible defaults.
- `falling-leaves` - Build falling leaves that read as leaves, with each one tumbling on its own axis so it presents a face, thins to an edge, and opens out again, and ...
- `fire-paper-loader` - Build a burning-paper ring loader whose GLSL flame is drawn by a Worker on an OffscreenCanvas started from the head, so a main thread blocked by the ...
- `forest-floor-specimen` - Model an animated 3D botanical study with fern fronds, folded pinnae, a moss cushion and grounded stones for a light editorial Journey section.
- `framed-grid-layout` - Create minimal framed grid layouts with thin visible boundary lines, L-shaped corner brackets, subtle diagonal line texture, and strict section ...
- `game-dev-character-model` [scripts, assets] - Create a realistic, AAA-looking 3D character model for a game or web scene, from a description or a reference video/image, as a textured, rigged GLB ...
- `game-universe-studio` [refs, scripts] - Use when building a browser game prototype (Canvas, WebGL, Three.js, PixiJS, Babylon) and its character turnaround sheet, sprite set, procedural Web ...
- `genjutsu-scene` [refs, scripts] - Make a scene of Meng To himself inside any world, saying his line with his own face, voice and mouth, from his HeyGen Avatar 6 twin to Genjutsu.
- `globe-gl` - Use when implementing globe.gl (Globe.GL) for 3D globe data visualization with WebGL/ThreeJS, including setup, data layers (points, arcs, polygons, ...
- `globe-particles` - Create a globe-like 3D particle visualization with a dense luminous spherical core and thinner orbital ring or flattened disc.
- `gooey-blob-system` - Create a gooey blob system using SVG filters where multiple shapes merge into a single fluid form.
- `hover-particle-dissolve` - Make a hovered 3D surface break into grains around the actual pointer hit and reassemble when the pointer leaves.
- `ice-frost-skill-vfx` [refs, assets] - /- Build the effects of an ice and frost skill as one visual language in Three.js.
- `illustration-bold-pop` [refs, scripts] - /- Draws hand-authored SVG spot illustrations in a bold pop-geometric style for design and coding scenes.
- `illustration-grainy-gouache` [refs, scripts] - Draws original cosy animal scenes as hand-authored SVG cards (480x360) in a grainy gouache, risograph-like style.
- `image-to-3d-character` [scripts, assets] - Turn an approved character image into a consistent multiview reference, a textured Tripo master, and a grounded, rigged character with a verified ...
- `image-to-rigged-character` [refs, scripts, assets] - Turn a character's front (and back) view into a textured, rigged, animated 3D model that plays idle, walk and run in three.js.
- `implement-fog-of-war` [refs] - Implement, tune, debug, or validate soft wall-aware fog of war and gameplay perception in Three.js action games.
- `interactive-topography` - Create thin elevation contours for a historical map and a raised relief view with interactive years, localized hover highlights and a press-triggered ...
- `investor-materials` - Create and update pitch decks, one-pagers, investor memos, accelerator applications, financial models, and fundraising materials.
- `light-a-threejs-workspace` - Construct a procedural Three.js desk interior with textured furniture, a window and blinds, shadowed volumetric daylight, and coupled lighting ...
- `light-photorealistic-threejs-sets` - Bring a Three.js film set toward photographic realism through scale, geometry, material wear, grounding and lighting.
- `light-threejs-backgrounds` - Build a real Three.js background with directional light, atmospheric depth and restrained pointer parallax while keeping live foreground headings and ...
- `lightning-energy-skill-vfx` [refs, assets] - /- Build the effects of a close-combat energy skill as one visual language in Three.js.
- `lightweight-3d-effects` [refs, scripts, assets] - Lightweight 3D effects for decorative elements and micro-interactions using Zdog, Vanta.js, and Vanilla-Tilt.js.
- `liquid-metal-border` - Add and tune animated liquid-metal WebGL borders with the React `metal-fx` package.
- `matterjs` - Use when implementing 2D physics interactions with Matter.js, including Engine/World setup, Render/Runner configuration, adding bodies and ...
- `mesh-gradient-dark-blue-clean` - Create a futuristic, premium, clean dark-blue mesh-gradient design system across background rendering, hero shell, navigation, floating nodes, framed ...
- `model-procedural-3d-cars` [scripts, assets] - Model a playable fleet directly in Three.js from front, side and rear references.
- `motion-advanced` - Advanced motion patterns for React / Next.js — drag & drop, gestures, text animations, SVG path drawing, custom hooks, imperative sequences ...
- `optimize-threejs-games` - Profile, diagnose, and improve Three.js or WebGL game performance without regressing gameplay.
- `perching-butterfly` - Animate a small 3D butterfly that banks in flight, approaches an actual plant surface, settles with hinged wings and takes off when disturbed.
- `pixijs-2d` [refs, scripts, assets] - Fast, lightweight 2D rendering engine for creating interactive graphics, particle effects, and canvas-based applications using WebGL/WebGPU.
- `playcanvas-engine` [refs, scripts, assets] - Lightweight WebGL/WebGPU game engine with entity-component architecture and visual editor integration.
- `pollen-pointer-trail` - Emit a sparse, distance-spaced trail of airborne pollen from the pointer over a woodland scene, with depth drift, short lives and bounded particles.
- `pymatgen` [refs, scripts] - Analyzes, validates, converts, and transforms materials structures and computed materials data with pymatgen.
- `relight-painted-surfaces` [scripts, assets] - Add pointer-driven lighting to a 2D painting, sprite, or holographic card using separate depth, normal, and roughness maps.
- `relion` [refs, scripts] - Validates and executes RELION single-particle cryo-EM refinement and half-map postprocessing.
- `render-depth-snow` [assets] - Build small, windblown Three.js snow with optical depth, irregular translucent ice, bokeh and shutter trails.
- `render-eyewear-and-lens-distortion` - Build and animate first-person spectacles, refractive glass and peripheral vision effects.
- `ride-particles-and-clouds` - Use for forward motion through pollen, seeds or rain below moving 3D cloud layers. Tie the atmosphere to the terrain and the light.
- `rig-modular-characters` [scripts] - Turn an existing character design into a modular, animated 3D character with separate face and hair, fitted armor, a Blender control rig, baked hair ...
- `site-3d-game-structures` - Build placeable houses, castles, walls and bridges for a 3D game.
- `substance-3d-texturing` [refs, scripts, assets] - Comprehensive skill for Adobe Substance 3D Painter texturing and material creation workflow.
- `taste-distillation` [scripts] - Measure a set of reference videos into a reusable style pack - colour grade as a 3D LUT, cut rhythm as a shot-length distribution, hero stills, ...
- `texture-3d-game-landscapes` - Texture navigable 3D landscapes with grounded transitions between meadow, gravel, rock, water margins and snow.
- `thinking-orbs` - Add accessible animated AI loading and agent-status indicators with the React thinking-orbs library.
- `threejs` - Use when building or debugging interactive 3D scenes on the web with Three.js (scene/camera/renderer, lights/materials, GLTF loading, controls, ...
- `threejs-landscape` - Build a live Three.js landscape that stays quiet behind a subject — a noise heightfield on a polar grid so resolution follows the lens, ground ...
- `threejs-towers` - Generate architecture procedurally in Three.js and film it assembling — a small geometry vocabulary that builds pagodas, castles, domes and spires ...
- `threejs-weather` - Put weather into a Three.js scene that reads as weather — rain anchored inside the frustum, a storm that is the rain leaned on rather than a second ...
- `threejs-webgl` [refs, scripts, assets] - Comprehensive skill for Three.js 3D web development.
- `water-crystal-skill-vfx` [refs, assets] - /- Build the effects of a water and crystal skill as one visual language in Three.js.
- `web3d-integration-patterns` - Meta-skill for combining Three.js, GSAP ScrollTrigger, React Three Fiber, Motion, and React Spring for complex 3D web experiences.
- `webgl-3d-object` - Create a real 3D WebGL object with geometric mesh depth, physically based material, directional and ambient lighting, perspective camera, subtle ...
- `webgl-landing-steering` - Use when creating or refining WebGL-heavy landing pages and you need to steer toward a specific visual outcome (premium, technical, playful, ...
- `webgl-laser` - Create a fixed full-screen WebGL laser background effect with a thin white-hot vertical core, restrained brand-colored halo, and soft smoky fog ...

### 14. Games and Interactive Media (14 skills)

Skills for game level, sound and gameplay work.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `author-game-levels` | Known top skill in this sector; 2 files | Author or revise readable, flat-world Three.js game levels. |
| `author-game-foley` | Known top skill in this sector; 2 files | Design and integrate short, synchronized gameplay sound effects for actions such as building, harvesting and mining. |
| `build-rigged-game-assets` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 7 files | Create, integrate, or audit production-ready rigged 3D characters and monsters with a main model, skeleton, animation library, sockets, collision ... |
| `fda-consultant-specialist` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 9 files | Use for FDA medical device questions: 510(k) vs De Novo vs PMA, predicates and substantial equivalence, QMSR (21 CFR 820), HIPAA or device ... |
| `scenario-war-room` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 3 files | Use for compound what-if questions ('what if X and Y both happen?') with major downside across functions. |
| `build-game-cooking` | Rich skill in this sector: best match by topic and resources; has scripts; 5 files | Build a cooking system for a village builder, survival game or RPG. |

**All skills in this sector**

- `author-game-foley` - Design and integrate short, synchronized gameplay sound effects for actions such as building, harvesting and mining.
- `author-game-levels` - Author or revise readable, flat-world Three.js game levels.
- `board-prep` - Use before a board meeting, investor update or fundraising pitch where the numbers will be challenged.
- `build-game-camera-controls` - Implement or tune Three.js game cameras. Use for isometric framing, follow behavior, orbit/zoom limits, occlusion, lock-on, camera shake, touch ...
- `build-game-cooking` [scripts] - Build a cooking system for a village builder, survival game or RPG.
- `build-game-farming` [scripts] - Build or improve farming in a village builder or life simulation game.
- `build-game-fishing` [scripts] - Build or improve fishing in a video game. Use for shore casting, believable bites, fish species, rod upgrades, catch journals, keep or release ...
- `build-game-inventory` - Build or repair game inventory, loot, equipment, tooltips, drag-and-drop, persistence, and progression systems.
- `build-rigged-game-assets` [refs, scripts, assets] - Create, integrate, or audit production-ready rigged 3D characters and monsters with a main model, skeleton, animation library, sockets, collision ...
- `fda-consultant-specialist` [refs, scripts] - Use for FDA medical device questions: 510(k) vs De Novo vs PMA, predicates and substantial equivalence, QMSR (21 CFR 820), HIPAA or device ...
- `godot-patterns` - Idiomatic Godot 4 GDScript patterns - static typing, scene and node design, signals, resources, autoloads, input, and lifecycle safety.
- `scenario-war-room` [refs, scripts] - Use for compound what-if questions ('what if X and Y both happen?') with major downside across functions.
- `to-questionnaire` - Turn a decision you can't fully answer into a questionnaire for someone else to fill in.
- `understand-chat` - Use when you need to ask questions about a codebase or understand code using a knowledge graph

### 15. Video, Audio and Media (51 skills)

Skills for video, sound, images, captions and transcription.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `video-director` | Known top skill in this sector; has references; has scripts; 3 files | Use whenever the user asks you to make, plan or produce a whole video - a launch teaser, promo, explainer, trailer, social clip or short film - from ... |
| `video-editing` | Known top skill in this sector; has assets; 13 files | AI-assisted video editing workflows for cutting, structuring, and augmenting real footage. |
| `video-conform` | Known top skill in this sector; has references; has scripts; 3 files | Use when finishing a video for delivery - mix voice-over and music, normalize loudness, add or burn in captions, and export a checked MP4 that plays ... |
| `video-animatic` | Known top skill in this sector; has references; has scripts; 7 files | Use when building an animation, motion graphic, kinetic type, animated chart from data, or animatic with code and rendering it to MP4 frame-exact. |
| `making-of-film` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 39 files | Make Meng To's 4–5 minute "how I made X" YouTube film from a finished project or a brief, as the Greymourn Castle tutorial was made (Nov 2026) and as ... |
| `room-short-9x16` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 15 files | Make a 60-second 9:16 short from a finished long video, set in the creator's own 3D room. |

**All skills in this sector**

- `arboreto` [refs, scripts] - Infers candidate gene regulatory networks from bulk or single-cell expression data using AertsLab Arboreto GRNBoost2 and GENIE3.
- `aura-asset-images` - Use when you need high-quality stock-style images from Aura Assets (aura.build/assets) similar to Unsplash for design mockups and marketing: ...
- `behuman` [refs] - Reply like a real person, direct and warm, without lists or hedging.
- `brand-voice` [refs] - Build a source-derived writing style profile from real posts, essays, launch notes, docs, or site copy, then reuse that profile across content, ...
- `browser-video-recording` [scripts] - Create polished 60 fps 4:3 4K browser screen-recording style videos from Codex in-app browser captures, with browser-only crop, natural macOS cursor ...
- `build-game-audio-feedback` - Design or implement responsive audio feedback for a Three.js or web game.
- `ci-images` [refs, scripts] - Validate CI checks locally and manage Docker image publishing workflows.
- `clefcut-cloudflare-video` [refs, scripts] - Cut long videos into clips for YouTube, YouTube Shorts, TikTok, Instagram Reels, X (Twitter), and similar creator platforms.
- `cobrapy` [refs] - Performs constraint-based metabolic modeling with COBRApy, including FBA, pFBA, FVA, gene knockouts, flux sampling, growth media, production ...
- `content-humanizer` [refs, scripts] - Make a draft sound less like AI: fix generic, robotic text with rhythm, specifics, personality and brand voice.
- `control-camera-lenses` [refs] - Add photographic focal length, sensor fit, subject tracking and depth-aware shallow focus to a Three.js scene.
- `council` - Convene a four-voice council for ambiguous decisions, tradeoffs, and go/no-go calls.
- `create-ai-avatar` [refs, scripts] - Make an AI avatar of yourself that looks and sounds like you.
- `create-photo-grid-ripples` - Give a flat photograph a 3D appearance using a depth-warped triangular grid, hover highlights and a click or tap that scatters dots and refracts the ...
- `deepspot-m` [refs] - Generates transcriptome-wide virtual spatial transcriptomics from H&E histology with DeepSpot-M.
- `demo-video` [refs] - Use when asked for a demo video, product walkthrough, feature showcase or GIF from screenshots or scene descriptions.
- `digital-twin` [refs, scripts] - Build a digital twin of yourself, meaning photoreal stills of you in your own real room, talking video clips of you, and lines in your own cloned ...
- `direct-procedural-short-films` - Plan and edit a code-rendered 3D short around character intent, visual motifs, shot order and sound.
- `elevenlabs-tts` [scripts] - Generate ElevenLabs text-to-speech audio from scripts or inline text using local voice profiles.
- `fal-ai-media` - Unified media generation via fal.ai MCP — image, video, and audio.
- `full-page-screenshot` [scripts] - Use when asked for a full-page or long screenshot of a web page.
- `generate-image` [refs, scripts] - Generates or edits images with AI models through the OpenRouter Image API (Gemini, Seedream, Recraft, GPT-Image, Riverflow).
- `graphify` - Use for any question about a codebase, its architecture, file relationships, or project content — especially when graphify-out/ exists, where the ...
- `html-explainer-video` [refs, scripts] - Turn a product, a feature or an idea into a finished one-minute explainer video in any look: a script (hook, benefit, quick tutorial, try it), a ...
- `humanize-writing` [refs] - Rewrites AI-sounding text so it reads like a human wrote it.
- `image-first-grid-layout` - Create an image-led grid design system with full-bleed photography, structural guide lines, anchored content blocks, and restrained technical ...
- `image-optimization` - Optimizes images for web performance using modern formats, responsive techniques, and lazy loading strategies.
- `image-to-code` - Elite website image-to-code skill for Codex. For visually important web tasks, it must first generate the design image(s) itself, deeply analyze ...
- `long-video-to-short` [refs, scripts] - Turn a finished long video (a tutorial, a making-of, a first impression) into a 60-second 9:16 short for Instagram Reels, YouTube Shorts and TikTok, ...
- `making-of-film` [refs, scripts, assets] - Make Meng To's 4–5 minute "how I made X" YouTube film from a finished project or a brief, as the Greymourn Castle tutorial was made (Nov 2026) and as ...
- `manim-video` [assets] - Build reusable Manim explainers for technical concepts, graphs, system diagrams, and product walkthroughs, then hand off to the wider ECC video stack ...
- `project-to-tutorial-film` [refs, scripts] - Turn a finished project (a landing page, game, app, 3D piece, plugin or any demo) and its history of prompts, commits, images, video, 3D files and ...
- `remotion-cinematic-product-video` [refs] - Build premium, kinetic product/brand videos in Remotion — like the Teamble/zelios/Linear aesthetic.
- `remotion-video-creation` - Best practices for Remotion - Video creation in React.
- `room-short-9x16` [refs, scripts, assets] - Make a 60-second 9:16 short from a finished long video, set in the creator's own 3D room.
- `short-video-distribution` - Ship a finished vertical video to TikTok, YouTube Shorts, and Instagram Reels.
- `social-media-analyzer` [refs, scripts, assets] - Score social performance: engagement rate, reach, ROI per platform, benchmarks.
- `sponsored-tutorial-film` [refs] - Make a long-form sponsored YouTube tutorial (20 to 30 minutes, 4K60) the way Meng To made one for a sponsor.
- `taste` [refs] - Creative-direction layer for music videos and short-form edits in the angelcore / cloud-trance / hyperpop family — a named-genre aesthetic ...
- `tasteforge-video` - Use for file-driven multimodal image, video, and 3D-asset discovery; taste interviews; distill or apply workflows; style-pack validation; editable ...
- `techniques-short` [refs, scripts] - /- Make a 9:16 "how I made this" short that shares the techniques behind something you built (a landing page, an app, a 3D scene, a film, a ...
- `tiktok-post` - Post or schedule a video on TikTok through TikTok Studio on the web, in the built-in browser pane, so it goes out public with its caption, the ...
- `unsplash-asset-images` - Use when you need to pick high-quality Unsplash images for product/design assets (avatars, headshots, portraits, large website backgrounds, and ...
- `video-animatic` [refs, scripts] - Use when building an animation, motion graphic, kinetic type, animated chart from data, or animatic with code and rendering it to MP4 frame-exact.
- `video-beat-board` [refs, scripts] - Use whenever the user asks "will this voice-over fit in 30 seconds?", "is my reel script too long?", "what should I cut?", or wants a video script ...
- `video-conform` [refs, scripts] - Use when finishing a video for delivery - mix voice-over and music, normalize loudness, add or burn in captions, and export a checked MP4 that plays ...
- `video-director` [refs, scripts] - Use whenever the user asks you to make, plan or produce a whole video - a launch teaser, promo, explainer, trailer, social clip or short film - from ...
- `video-editing` [assets] - AI-assisted video editing workflows for cutting, structuring, and augmenting real footage.
- `videodb` [scripts] - Ingest, index, search, edit, and monitor video and audio with the VideoDB Python SDK — upload from files, URLs, or RTSP feeds, build spoken and scene ...
- `workflow-progress-screenshots` [scripts] - Show the user real screenshots of the work as it progresses, without being asked.
- `youtube-full` - Use for any YouTube URL, video ID or @handle, or a request for transcripts, video search, channel, playlist or new-upload monitoring.

### 16. Documents, Writing and Content (85 skills)

Skills for documents, slides, sheets, copy and editing.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `article-writing` | Known top skill in this sector; 1 file | Write articles, guides, blog posts, tutorials, newsletter issues, and other long-form content in a distinctive voice derived from supplied examples ... |
| `writing-and-editing` | Known top skill in this sector; has references; has assets; 14 files | Draft, co-author, and edit documents, audit prose readability, and review short audience-facing metadata strings. |
| `internal-comms` | Known top skill in this sector; has references; has scripts; has assets; 8 files | Use when announcing a reorg, tool rollout, policy change, leadership change, layoff or acquisition internally. |
| `book-to-skill` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 28 files | Use when turning a book, docs folder or spec collection (PDF, EPUB, DOCX, HTML, Markdown) into an agent skill, before summarizing it by hand. |
| `clinical-reports` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 36 files | Creates safety-bounded draft structures and runs local deterministic checks for clinical case, diagnostic, trial, safety, and aggregate research ... |
| `market-research-reports` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 26 files | Builds evidence-traceable market research reports and assumption-driven market sizing or forecast scenarios. |

**All skills in this sector**

- `aeo` [refs, scripts] - Use when content should be cited by ChatGPT, Perplexity, Claude or Gemini (answer engine optimization), before rewriting it.
- `afk` - Works through a project while you're away, finding improvements and new ideas, building the best of them on a local branch and leaving a report for ...
- `arquiteto-de-empresa` [refs, scripts, assets] - Use when a founder wants to document or design a whole company as version-controlled markdown (company as code, a company wiki agents can read, an ...
- `article-writing` - Write articles, guides, blog posts, tutorials, newsletter issues, and other long-form content in a distinctive voice derived from supplied examples ...
- `better-writing` - Writes and reviews interface copy, from labels and errors to empty states and confirmations, so it matches the product's voice and tells people what ...
- `book-to-skill` [refs, scripts, assets] - Use when turning a book, docs folder or spec collection (PDF, EPUB, DOCX, HTML, Markdown) into an agent skill, before summarizing it by hand.
- `build-game-map-editor` [refs] - Build, extend, or audit production-linked browser map editors for Three.js and isometric games.
- `bun-file-io` - Use for Bun file I/O: Bun.file, Bun.write, streams, directories, glob patterns, metadata.
- `caveman` [refs, scripts] - Terse mode: drop filler, articles and pleasantries, keep technical accuracy, about 75% fewer tokens, and stay in it.
- `clinical-reports` [refs, scripts, assets] - Creates safety-bounded draft structures and runs local deterministic checks for clinical case, diagnostic, trial, safety, and aggregate research ...
- `code-to-prd` [refs, scripts, assets] - Use when asked to write a PRD or product spec from an existing codebase (reverse-engineer requirements, document pages, fields, routes and ...
- `commercial-policy` [refs, scripts, assets] - Use when writing or revising discount rules: discount matrix, approver thresholds, exception flows and the deal framework sales works under.
- `competitive-report-structure` - Assemble scored competitor profile cards (from benchmark-methodology) into a decision-grade competitive report with landscape map, competitor tiers, ...
- `container-lines` - Add vertical container-size guide lines with mini corner squares for precise, structured web layouts.
- `content-creator` [refs, assets] - Use when someone asks for 'content creator' by name. Deprecated alias: hands writing to content-production and planning to content-strategy.
- `content-engine` - Create platform-native content systems for X, LinkedIn, TikTok, YouTube, newsletters, and repurposed multi-platform campaigns.
- `content-hash-cache-pattern` - Cache expensive file processing results using SHA-256 content hashes — path-independent, auto-invalidating, with service layer separation.
- `content-production` [refs, scripts] - Write a blog post, article or guide end to end: research, outline, draft, SEO pass and quality gates.
- `content-strategy` [refs, scripts] - Use when deciding what content to create (topics, clusters, a blog or content plan), before listing ideas.
- `contract-and-proposal-writer` - Use when drafting a freelance contract, proposal, SOW, NDA or MSA for US, EU, UK or DACH jurisdictions.
- `copy-editing` [refs, scripts] - Edit, proofread and tighten existing marketing copy in focused passes: clarity, voice, proofreading, specificity, readability and AI tells.
- `copywriting` [refs, scripts] - Use for any headline, tagline, CTA, landing, pricing or about-page copy request, before drafting.
- `cra-readiness` [refs, scripts, assets] - Use when a company that sells software, connected devices or firmware in the EU asks whether the Cyber Resilience Act (CRA, Regulation 2024/2847) ...
- `crosspost` - Multi-platform content distribution across X, LinkedIn, Threads, and Bluesky.
- `documentary-brutalist-agency` - Create or redesign creative agency, production studio, architecture, culture, and portfolio websites with billboard typography, hard black-and-white ...
- `documentation-and-adrs` - Records decisions and documentation, and detects when documentation has drifted from the code it describes.
- `domain-modeling` - Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ...
- `dora-readiness` [refs, scripts, assets] - Use when a bank, payment or e-money institution, investment firm, insurer, crypto-asset service provider or fund manager in the EU faces DORA ...
- `dossier` [refs, scripts] - Use for diligence or meeting prep on a specific company, person or organization ('prep me for a meeting with X', 'due diligence on Y').
- `editorial-portfolio-chapters` [assets] - Create or redesign creative-studio, agency, photographer, artist, and portfolio websites where project work leads the story.
- `editorial-service-booking` - Create or redesign appointment-based service websites for salons, barbers, spas, wellness studios, clinics, and hospitality brands.
- `editorial-tech` - Blend editorial magazine composition with precision product-tech detailing using asymmetrical grids, cinematic media bands, mono utility labels, and ...
- `frontend-slides` [scripts] - Create stunning, animation-rich HTML presentations from scratch or by converting PowerPoint files.
- `google-workspace-ops` - Operate across Google Drive, Docs, Sheets, and Slides as one workflow surface for plans, trackers, decks, and shared documents.
- `grants` [refs, scripts] - Use for any NIH funding question ('find grants for my research', 'which NIH institute').
- `i18n-localization` [refs, scripts, assets] - Use when adding UI text, adding or shipping a language, reviewing translation files, or building i18n into an app.
- `i18n-sync` - Translate and synchronize application JSON locale files using source-key usage, project terminology, and focused validation.
- `internal-comms` [refs, scripts, assets] - Use when announcing a reorg, tool rollout, policy change, leadership change, layoff or acquisition internally.
- `intl-expansion` [refs] - Use when expanding to a new country: market selection, entry mode, localization, regulation and regional go-to-market.
- `latex-posters` [refs, scripts, assets] - Creates research posters in LaTeX using beamerposter, tikzposter, or baposter.
- `linkedin-content` [refs, scripts, assets] - Write, edit or review a LinkedIn post: story, how-to, carousel, video script or poll.
- `linkedin-strategy` [refs, scripts, assets] - Build a LinkedIn plan rather than a post: content pillars, positioning, a sustainable cadence, whether to start a newsletter.
- `liteparse` [refs, scripts] - Local document and PDF parsing that returns spatial text with bounding boxes.
- `local-seo-manager` [refs, scripts] - Use for any local business's Google Business Profile, Maps ranking, service-area pages, citations or review replies, before writing.
- `markdown-html-orchestrator` [refs, scripts] - Use when the user wants a markdown file turned into a single-file interactive HTML page (document, code review or slide deck).
- `markdown-mermaid-writing` [refs, assets] - Writes scientific Markdown documentation and Mermaid diagrams for workflows, relationships, timelines, and schemas.
- `market-research-reports` [refs, scripts, assets] - Builds evidence-traceable market research reports and assumption-driven market sizing or forecast scenarios.
- `markitdown` [refs, scripts] - Converts heterogeneous documents and selected URIs to Markdown with Microsoft MarkItDown for text analysis, search, and LLM/RAG ingestion.
- `md-document` [refs, scripts, assets] - Use when converting long-form markdown (spec, RFC, report, plan) into a single-file HTML page with sticky TOC, search and code-copy.
- `md-slides` [refs, scripts, assets] - Turn a markdown file into a single-file HTML slide deck with keyboard navigation, presenter notes and print-to-PDF.
- `networkx` [refs] - Creates, analyzes, and visualizes complex networks and graphs in Python with NetworkX.
- `nis2-readiness` [refs, scripts, assets] - Use when a cyberattack, ransomware or outage hits a hospital, utility, transport, digital-infrastructure or other EU company and it must report under ...
- `nutrient-document-processing` - Process, convert, OCR, extract, redact, sign, and fill documents using the Nutrient DWS API.
- `nuxt-content` [refs, scripts, assets] - Nuxt Content v3 Git-based CMS for Markdown/MDC content sites.
- `nuxt-seo` [refs, scripts, assets] - Nuxt SEO v5 modules (robots, sitemap, og-image, schema-org, link-checker, seo-utils, site-config).
- `paperzilla` [refs] - Reads projects, searches project feeds, and retrieves recommendations and canonical papers in Paperzilla through the pz CLI.
- `patent` [refs, scripts] - Use for prior-art search, freedom-to-operate, patent landscape, acquisition diligence or litigation prior art.
- `pathogen-variant-surveillance` [refs, scripts] - Queries public GenSpectrum LAPIS data for pathogen genomic surveillance, current lineage nomenclature, weekly sequence proportions, reporting delays, ...
- `ponytail-debt` - List every `shortcut:` comment (and older `ponytail:` ones) as a debt ledger.
- `pptx-posters` [refs, scripts, assets] - Creates and audits editable scientific posters in macro-free PowerPoint (.pptx) from author-approved local content and assets.
- `pr` - Use when writing a PR body.
- `pricing-page` - Use when designing or rewriting a high-converting SaaS pricing page (structure, plan design, copywriting, SEO/AEO, FAQs, layout patterns, ...
- `programmatic-seo` [scripts] - Use when building many SEO pages from a template and data (location, integration, comparison or directory pages), before generating them.
- `pyzotero` [refs] - - Manages Zotero reference libraries using the pyzotero Python client: retrieves, creates, updates, and deletes items, collections, tags, and ...
- `quality-documentation-manager` [refs, scripts] - Use for QMS document control: numbering, versioning, change control or 21 CFR Part 11 e-signatures.
- `scientific-slides` [refs, scripts, assets] - Builds slide decks and presentations for research talks.
- `scientific-writing` [refs, scripts, assets] - Drafts, revises, and audits scientific manuscripts or reports with explicit evidence provenance, reporting-guideline coverage, authorship ...
- `senior-pm` [refs, scripts, assets] - Project and portfolio management for multi-workstream programs: plans, status reports, risk registers, capacity, executive reporting.
- `seo` - Audit, plan, and implement SEO improvements across technical SEO, on-page optimization, structured data, Core Web Vitals, and content strategy.
- `seo-keyword-cluster-builder` - SEO keyword clustering with topic organization, content hub architecture, internal linking strategies.
- `seo-optimizer` [refs] - SEO optimization with keyword analysis, readability assessment, technical validation, content quality.
- `site-architecture` [refs, scripts] - Use for URL structure, navigation, internal linking, hub pages or orphan pages, or when SEO problems are structural.
- `slides` [refs] - Create strategic HTML presentations with Chart.js, design tokens, responsive layouts, copywriting formulas, and contextual slide strategies.
- `social-content` [refs] - Write a LinkedIn post, X thread, Instagram, TikTok or Facebook post with each platform's hook, length and format.
- `spec-driven-development` - Creates specs before coding. Use when starting a new project, feature, or significant change and no specification exists yet. Use when drafting a PRD ...
- `syllabus` [refs, scripts] - Use when the user shares a course syllabus or outline and wants supplementary readings.
- `team-communications` [refs] - Use for any internal communication: 3P updates, weekly or status reports, newsletters, FAQs, incident reports, leadership updates ('write my ...
- `venue-templates` [refs, scripts, assets] - Prepares journal manuscripts, conference papers, research posters, and grant documents using venue-specific formatting guidance and bundled LaTeX ...
- `video-content-strategist` - Use for video strategy, scripts, YouTube SEO, short-form pipelines (Reels, TikTok, Shorts) or turning long content into video, before scripting.
- `visa-doc-translate` - Translate visa document images (bank deposit, employment, income, and retirement certificates; HEIC, PNG, or JPG) into English via OCR and produce a ...
- `write-like-meng-on-x` [refs, scripts] - Write, rewrite, review, or continuously refine X/Twitter posts in Meng To's current voice using his deduplicated authored-post corpus, personal and ...
- `writing-and-editing` [refs, assets] - Draft, co-author, and edit documents, audit prose readability, and review short audience-facing metadata strings.
- `writing-beats` - Writing, exploit; assemble raw material into a journey of beats, grounding each term before a beat leans on it.
- `writing-fragments` - Writing, explore: mine raw fragments, no structure yet.
- `writing-shape` - Writing, exploit: shape raw material into an article, paragraph by paragraph.

### 17. Business, Marketing and Sales (56 skills)

Skills for growth, sales, product, finance and customers.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `agile-product-owner` | Known top skill in this sector; has references; has scripts; has assets; 6 files | Use for backlog work: writing user stories and acceptance criteria, splitting epics, estimating or prioritizing for a sprint. |
| `x-twitter-growth` | Known top skill in this sector; has references; has scripts; 8 files | Use for growing on X/Twitter: tweets, threads, profile audit, competitors or posting plan. |
| `webinar-marketing` | Known top skill in this sector; has references; has scripts; 7 files | Use when planning, promoting or fixing a webinar or virtual event (registrations, show-up, follow-up, conversion). |
| `analytics-tracking` | Known top skill in this sector; has references; has scripts; 5 files | Use for any GA4, Google Tag Manager, event-tracking or conversion-tracking setup, audit or broken-event debug, before touching tags. |
| `ad-creative` | Known top skill in this sector; has references; has scripts; 4 files | Use for any ad copy request (RSA headlines, Meta, LinkedIn or TikTok ads, bulk variations), before writing. |
| `clinical-decision-support` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 28 files | Prepares and validates research-only clinical decision-support evaluation, evidence-profile, cohort, survival, biomarker/model, privacy, and ... |

**All skills in this sector**

- `access-lifecycle` [refs, scripts, assets] - Use when preparing or running a user access review, checking that leavers lost their access, finding orphaned or ownerless service accounts, ...
- `ad-creative` [refs, scripts] - Use for any ad copy request (RSA headlines, Meta, LinkedIn or TikTok ads, bulk variations), before writing.
- `agile-product-owner` [refs, scripts, assets] - Use for backlog work: writing user stories and acceptance criteria, splitting epics, estimating or prioritizing for a sprint.
- `analytics-tracking` [refs, scripts] - Use for any GA4, Google Tag Manager, event-tracking or conversion-tracking setup, audit or broken-event debug, before touching tags.
- `business-growth-skills` - Use when a growth request needs routing between customer-success-manager, sales-engineer, revenue-operations, contract-and-proposal-writer and ...
- `business-investment-advisor` - Use when deciding whether a capital expense is worth it (equipment, property, an acquisition, hiring, technology), or for ROI, IRR, NPV, payback, ...
- `business-name-fit` [refs] - Use when naming a company, brand or product, or checking whether a name works abroad, before committing to one.
- `campaign-analytics` [refs, scripts, assets] - Analyze campaign performance on the user's numbers: ROAS, CPA, ROI, multi-touch attribution and funnel drop-off.
- `carrier-relationship-management` - Manage truckload, LTL, and intermodal carrier portfolios: sourcing and FMCSA vetting, freight rate and fuel-surcharge negotiation, RFPs and routing ...
- `ceo-advisor` [refs, scripts] - Advice for a CEO or founder on running the company: board and investor trouble, raise or cut, strategy bets, org and culture.
- `cfo-advisor` [refs, scripts] - Startup finance: runway and burn, unit economics (LTV, CAC, payback), fundraising and dilution.
- `chief-customer-officer-advisor` [refs, scripts] - Use for retention strategy, customer segmentation or CS team sizing decisions (GRR vs NRR, churn causes, pooled vs named CSMs).
- `chief-data-officer-advisor` [refs, scripts] - Use for data strategy decisions: training models on customer data, warehouse vs lakehouse vs mesh, valuing data for a raise or M&A, or data hiring ...
- `chro-advisor` [refs, scripts] - People strategy: hiring plans, comp bands, org structure, performance, retention.
- `churn-prevention` [refs, scripts] - Use when designing a cancel flow, save offers, exit surveys or dunning emails, or cutting failed-payment churn.
- `clinical-decision-support` [refs, scripts, assets] - Prepares and validates research-only clinical decision-support evaluation, evidence-profile, cohort, survival, biomarker/model, privacy, and ...
- `cmo-advisor` [refs, scripts] - Marketing leadership: positioning, product-led vs sales-led vs community-led growth, budget split across channels, marketing team design.
- `commercial-forecaster` [refs, scripts, assets] - Use when building a bookings, ARR, pipeline or NRR forecast, or a commit, best-case and pipeline board number.
- `cro-advisor` [refs, scripts] - Use for B2B revenue leadership: forecasting, quotas, sales model, NRR and churn, pricing or sales capacity.
- `customer-billing-ops` - Operate customer billing workflows such as subscriptions, refunds, churn triage, billing-portal recovery, and plan analysis using connected billing ...
- `customer-success-manager` [refs, scripts, assets] - Use when reviewing customer accounts for health, churn risk or expansion.
- `data-throughput-accelerator` - Diagnose and accelerate large data movement — ingestion, backfill, export, ETL, warehouse loading, manifest catch-up, and table synchronization — by ...
- `finance-billing-ops` - Evidence-first revenue, pricing, refunds, team-billing, and billing-model truth workflow for ECC.
- `finance-skills` - Pick the right finance skill: ratios, DCF, forecasts (financial-analyst), ARR, churn, CAC, LTV (saas-metrics-coach), month-end-close.
- `financial-analyst` [refs, scripts, assets] - Analyze financial statements, value a company with a DCF, explain budget variance, build rolling forecasts.
- `free-tool-strategy` [refs, scripts] - Use when considering a free calculator, grader, checker or generator as a marketing asset, before building it.
- `healthcare-cdss-patterns` - Clinical Decision Support System (CDSS) development patterns.
- `investor-outreach` - Draft cold emails, warm intro blurbs, follow-ups, update emails, and investor communications for fundraising.
- `marketing-campaign` - End-to-end marketing campaign planning and execution.
- `marketing-context` [scripts] - Use at the start of any marketing project, or when ICP, positioning or brand voice are missing, before other marketing skills.
- `marketing-demand-acquisition` [refs, scripts] - Use when planning demand generation, paid acquisition across Google, LinkedIn and Meta, or a marketing budget, before allocating spend.
- `marketing-ideas` [refs] - Use when asked for marketing or growth ideas for a SaaS or software product.
- `marketing-ops` [scripts] - Use when a marketing request spans several skills (a campaign across content, SEO, CRO and channels) or it is unclear which skill fits.
- `marketing-psychology` [refs] - Apply persuasion and behavioral science ethically to a page, offer or campaign, from 70+ mental models.
- `marketing-strategy-pmm` [refs] - Use for product positioning, ICP, competitive battlecards or a go-to-market plan, before drafting.
- `nwb-conversion` [refs, scripts, assets] - Converts neuroscience acquisition data to Neurodata Without Borders files with NeuroConv and PyNWB, preserves metadata and timebases, checks ...
- `paid-ads` [refs, scripts] - Use for paid campaign strategy on Google, Meta, LinkedIn or X: structure, targeting, bids, retargeting and budgets.
- `pricing-strategist` [refs, scripts, assets] - Use when choosing or revisiting pricing: seat, usage, value-based, freemium or hybrid, Van Westendorp willingness-to-pay analysis, or ...
- `pricing-strategy` [refs, scripts] - Use for SaaS pricing tiers, value metric, packaging, a pricing page or a price increase, before proposing numbers.
- `product-manager-toolkit` [refs, scripts, assets] - PM toolkit: RICE prioritization, customer interview synthesis, PRDs and go-to-market.
- `product-strategist` [refs, scripts, assets] - Head of Product: quarterly OKRs cascaded from company to team, product vision, roadmap, team structure.
- `research-finance` [refs, scripts, assets] - Use for R&D program money: multi-period budgets with indirect cost split, burn and runway against milestones, or capitalize vs expense routing.
- `revenue-operations` [refs, scripts, assets] - Check sales pipeline and forecasts: pipeline coverage, forecast accuracy, magic number, CAC payback.
- `roast` [refs, scripts, assets] - Roast an idea: a 5-angle panel (Critic, Champion, Analyst, Investigator, Customer) attacks it, then a Judge returns one GO / RESHAPE / KILL verdict ...
- `saas-metrics-coach` [refs, scripts, assets] - Use when someone shares SaaS revenue or customer numbers, or asks about ARR, MRR, churn, LTV, CAC, NRR or how their SaaS is doing.
- `sales-engineer` [refs, scripts, assets] - Use for pre-sales work: RFP coverage gaps, competitive feature matrices or planning and scoring a proof of concept.
- `social-media-manager` [scripts] - Plan social media: strategy, content calendar, community management, follower growth.
- `social-publisher` - Agent-driven scheduling and publishing of social media posts across 13 platforms via SocialClaw.
- `strategic-alignment` [refs, scripts] - Use when teams pull in different directions, OKRs don't connect or departments optimize locally.
- `strategic-compact` - Suggests manual context compaction at logical intervals to preserve context through task phases rather than arbitrary auto-compaction.
- `support-ops` [refs, scripts, assets] - Use for any customer support operations question - SLA attainment and breaches (first response, resolution, business hours, weekends, tickets about ...
- `understand-domain` - Extract business domain knowledge from a codebase and generate an interactive domain flow graph.
- `webinar-marketing` [refs, scripts] - Use when planning, promoting or fixing a webinar or virtual event (registrations, show-up, follow-up, conversion).
- `woocommerce-copy-guidelines` - Guidelines for UI text and copy in WooCommerce. Use when writing user-facing text, labels, buttons, messages, or documentation in WooCommerce ...
- `woocommerce-dev-cycle` - Run tests, linting, and quality checks for WooCommerce development.
- `x-twitter-growth` [refs, scripts] - Use for growing on X/Twitter: tweets, threads, profile audit, competitors or posting plan.

### 18. Research and Analysis (53 skills)

Skills for search, investigation and analysis of information.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `autoresearch` | Known top skill in this sector; has references; has assets; 6 files | Use when running autonomous iterative experiments to optimize a measurable metric on an existing codebase — not for writing tests or diagnosing a ... |
| `autoresearch-agent` | Known top skill in this sector; has references; has scripts; 6 files | Make a file measurably better by trial: faster code, smaller bundle, higher pass rate or prompt score. |
| `citation-management` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 22 files | Comprehensive citation management for academic research. |
| `hypothesis-generation` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 27 files | Formulates evidence-bounded scientific questions, candidate hypotheses, rival explanations, causal or associational claims, discriminating ... |
| `unknowns-discovery` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 26 files | Discover and reduce task unknowns — blindspots, missing context, and unknown unknowns — before committing to a plan, implementation, review, or merge. |
| `neuropixels-analysis` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 19 files | Analyzes Neuropixels extracellular recordings end-to-end with SpikeInterface. |

**All skills in this sector**

- `autoresearch` [refs, assets] - Use when running autonomous iterative experiments to optimize a measurable metric on an existing codebase — not for writing tests or diagnosing a ...
- `autoresearch-agent` [refs, scripts] - Make a file measurably better by trial: faster code, smaller bundle, higher pass rate or prompt score.
- `benchmark-methodology` - Score a scoped competitor set into comparable profile cards: nine weighted dimensions (positioning, voice, visual craft, offer packaging, evidence, ...
- `bgpt-paper-search` - Searches BGPT scientific papers by topic or DOI and retrieves claim-level evidence extracted from full text, including experiments, reported ...
- `capa-officer` [refs, scripts] - Use for CAPA work in a medical device QMS: root cause analysis (5-Why, fishbone), corrective action plans, effectiveness checks or CAPA metrics.
- `citation-management` [refs, scripts, assets] - Comprehensive citation management for academic research.
- `competitive-intel` [refs] - Use for competitor analysis, battlecards, win/loss review or positioning against alternatives.
- `competitive-platform-analysis` - Use when scoping a competitive landscape — identifying, categorising, and score-filtering a competitor set before any benchmarking begins.
- `competitive-teardown` [refs, scripts] - Deep competitor teardown: pricing, reviews, hiring, SEO, UX, scored across 12 dimensions with SWOT and positioning maps.
- `consciousness-council` [refs] - Structures a multi-perspective council exercise for decisions, research trade-offs, and creative challenges.
- `deep-research` - Produce cited research reports from multiple web sources using firecrawl and exa MCP tools — plan sub-questions, search and deep-read sources, then ...
- `depmap` [refs, scripts] - Retrieves and analyzes Cancer Dependency Map (DepMap) release data, including CRISPR Chronos gene effects, cancer model annotations, omics ...
- `etetoolkit` [refs, scripts] - Analyzes, manipulates, compares, annotates, and visualizes phylogenetic or other hierarchical trees with ETE 4.
- `exa-search` - Neural search via Exa MCP for web, code, and company research.
- `flowkit` [refs, scripts] - Analyzes flow cytometry data with FlowKit, including spillover compensation, logicle and biexponential transforms, hierarchical gating, GatingML ...
- `gget` [refs, scripts] - Queries 20+ bioinformatics resources through CLI/Python.
- `glycoengineering` [refs, scripts] - Analyzes and engineers protein glycosylation by scanning canonical N-glycosylation sequons, describing S/T-rich regions, checking curated glycan ...
- `hypothesis-generation` [refs, scripts, assets] - Formulates evidence-bounded scientific questions, candidate hypotheses, rival explanations, causal or associational claims, discriminating ...
- `literature-review` [refs, scripts, assets] - Conducts systematic, scoping, and narrative literature reviews using PubMed, arXiv, bioRxiv, Semantic Scholar, and other appropriate sources.
- `litreview` [refs, scripts] - Use when starting a literature review or a literature-based project.
- `mageck` [refs, scripts] - Analyzes pooled CRISPR screen FASTQ reads and guide-count matrices with MAGeCK, validates guide libraries and contrasts, measures replicate and ...
- `marine-carbonate-chemistry` [refs, scripts] - Solves seawater carbonate chemistry with PyCO2SYS for chemical oceanography, ocean acidification, and marine carbon-cycle research.
- `market-research` - Conduct market research, competitive analysis, investor due diligence, and industry intelligence with source attribution and decision-oriented ...
- `matchms` [refs, scripts] - Processes, cleans, compares, and searches tandem mass spectra with matchms.
- `meta-research` [refs] - Use when a wrong answer is expensive: strategy research, comparing several products or markets, validating a hypothesis with outside data.
- `neurokit2` [refs, scripts] - Builds and audits reproducible NeuroKit2 research workflows for physiological time-series preprocessing, event/interval analysis, multimodal ...
- `neuropixels-analysis` [refs, scripts, assets] - Analyzes Neuropixels extracellular recordings end-to-end with SpikeInterface.
- `osint-investigation` - Sparse-clue OSINT investigation methodology for extracting overlooked leads, connecting fragmented evidence, and testing explanations across sources.
- `paper-lookup` [refs, scripts] - Searches 18 scholarly APIs for papers, preprints, citations, open-access full text, repository records, and journal OA status, and returns results ...
- `paperclip` [refs] - Searches and reads biomedical papers, FDA/PMDA/EMA documents, clinical trials, and protein records with the GXL Paperclip CLI and Python SDK.
- `parallel-web` [refs] - Uses Parallel CLI for web search, URL extraction, deep research, structured data enrichment, entity discovery, and recurring web monitoring.
- `prediction-market-oracle-research` - Research prediction markets as data sources or oracle signals for products, agents, dashboards, and corporate decision intelligence.
- `product-discovery` [refs, scripts] - Validate product ideas: map assumptions, plan discovery sprints, test problem-solution fit. Use whenever the user asks if an idea is worth building.
- `product-research` [refs, scripts, assets] - Use when planning or synthesizing user research: choosing the method, deciding how many participants, or turning coded notes into insights.
- `pymoo` [refs, scripts] - Solves and validates single-, multi-, and many-objective optimization with pymoo, including NSGA-II, NSGA-III, MOEA/D, constraints, Pareto ...
- `quality-nonconformance` - Quality control and non-conformance management for regulated manufacturing (FDA 21 CFR 820, IATF 16949, AS9100): NCR lifecycle and disposition, ...
- `recursive-decision-ledger` - Run repeated rollouts ("Prime Gauss" style recursive prompting) while keeping an append-only decision ledger of trials, marks, coherence checks, and ...
- `research` - Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo.
- `research-grants` [refs, assets] - Supports research proposal preparation and review for NSF, NIH, DOE, DARPA, and Taiwan NSTC, including opportunity-specific requirements, aims, ...
- `research-lookup` [refs, scripts] - Compiles current scholarly evidence for a scientific manuscript or research brief when the user explicitly asks to gather literature, references, ...
- `research-ops` - Evidence-first current-state research workflow for ECC.
- `research-ops-skills` - Use when an enterprise research request needs routing (clinical study design, R&D finance, market sizing, user research): 'what sample size', 'R&D ...
- `research-summarizer` [refs, scripts] - Use when summarizing a research paper, article or report, comparing several sources or extracting citations into a brief.
- `risk-management-specialist` [refs, scripts] - Use for ISO 14971 medical device risk management: hazard analysis, FMEA, fault trees, risk controls, benefit-risk or residual risk.
- `scientific-thinking-literature-review` - Systematic literature-review workflow for academic, biomedical, technical, and scientific topics, including search planning, source screening, ...
- `search-first` - Research-before-coding workflow: search npm/PyPI, MCP servers, skills, and GitHub for existing tools before writing custom code, then adopt, extend, ...
- `simpy` [refs, scripts] - Builds, inspects, tests, and analyzes bounded process-based discrete-event simulations with SimPy.
- `social-graph-ranker` - Weighted social-graph ranking for warm intro discovery, bridge scoring, and network gap analysis across X and LinkedIn.
- `statistical-analysis` [refs, scripts] - Guided statistical analysis for research data - test selection, assumption checking, effect sizes, power analysis, Bayesian alternatives, and ...
- `stock-analysis` [refs, scripts] - Analyze, research or value a listed stock or company (US, global, NSE or BSE) with verified data, ratios, scores and valuation.
- `to-issues` [refs, assets] - Use when the user wants to turn a plan, spec, PRD, or approved idea into independently grabbable issue-tracker slices, or first needs a PRD ...
- `unknowns-discovery` [refs, scripts, assets] - Discover and reduce task unknowns — blindspots, missing context, and unknown unknowns — before committing to a plan, implementation, review, or merge.
- `what-if-oracle` [refs] - Supports structured what-if scenario analysis for research planning, experimental contingencies, and scientific project decisions.

### 19. Productivity and Workflow (134 skills)

Skills for planning, automation, notes and team workflow.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `brainstorming` | Known top skill in this sector; has scripts; 8 files | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything ... |
| `writing-plans` | Known top skill in this sector; 1 file | Use when you have a spec or requirements for a multi-step task, before touching code |
| `executing-plans` | Known top skill in this sector; has scripts; 3 files | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no ... |
| `dispatching-parallel-agents` | Known top skill in this sector; 1 file | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies |
| `subagent-driven-development` | Known top skill in this sector; has references; has scripts; 15 files | Use when executing implementation plans with independent tasks in the current session |
| `using-superpowers` | Known top skill in this sector; has references; 8 files | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying ... |
| `skill-creator` | Known top skill in this sector; has references; has scripts; has assets; 35 files | Build, upgrade, or standardise a specific skill package in the current catalog. |
| `writing-skills` | Known top skill in this sector; has references; 10 files | Use when creating new skills, editing existing skills, or verifying skills work before deployment |

**All skills in this sector**

- `andreessen` [refs, scripts, assets] - Blunt market-first verdict on an idea, venture or career bet, leading with the strongest counterargument, or a 3x5-card daily plan.
- `anndata` [refs] - Handles annotated matrices in single-cell analysis, .h5ad and Zarr files, and integration with the scverse ecosystem.
- `ask-emil` - Ask which skill or flow fits your situation. A router over the skills in this repo.
- `ask-matt` - Ask which skill or flow fits your situation. A router over the skills in this repo.
- `atlassian-templates` [refs, scripts] - Use when creating or changing Jira or Confluence templates, blueprints or page layouts for reuse across the org.
- `automation-audit-ops` - Evidence-first automation inventory and overlap audit workflow for ECC.
- `bids` [refs, scripts] - Organizes, queries, validates, and converts Brain Imaging Data Structure (BIDS) datasets.
- `biopython` [refs] - Provides Biopython workflows for sequence manipulation, file parsing (FASTA/GenBank/PDB), phylogenetics, and programmatic NCBI/PubMed access ...
- `blueprint` - Turn a one-line objective into a step-by-step construction plan for multi-session, multi-agent engineering projects: one-PR-sized steps with ...
- `board-meeting` [refs] - Use for /c-level-agents:boardroom or a strategic question that needs a structured multi-executive deliberation.
- `brainstorming` [scripts] - You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything ...
- `bun-ffi` - This skill should be used when the user asks about \"bun:ffi\", \"foreign function interface\", \"calling C from Bun\", \"native libraries\", ...
- `bun-workers` - Use for Web Workers in Bun, worker_threads, parallel processing, and background tasks.
- `business-operations-skills` - Route internal operations requests to the right BizOps skill: process, vendors, capacity, internal comms, SOPs, procurement.
- `c-level-skills` - Find which C-level advisor fits a question: 14 C-suite roles, board meetings, culture, M&A. Use whenever the user asks which advisor to use.
- `capture` [refs, scripts] - Use whenever the user unloads a messy brain dump of ideas, tasks and plans ('capture this', 'brain dump', a long unstructured paste) and wants it ...
- `challenge` - Pre-mortem a plan: assume it failed in 12 months and work back to the assumptions, dependencies and execution risks.
- `change-management` [refs] - Use when rolling out a reorg, pivot, tool switch, leadership change or product kill.
- `ci-cd-and-automation` - Automates CI/CD pipeline setup. Use when setting up or modifying build and deployment pipelines. Use when you need to automate quality gates, ...
- `cold-email` [refs, scripts] - Use for any cold outreach or SDR email or follow-up sequence to prospects who did not opt in, before drafting.
- `commercial-skills` - Use when a commercial request needs routing (pricing, deal review, discounts, partners, channels, policy, RFPs, forecasts): 'review this deal', ...
- `config-gc` - Garbage collection for your Claude Code configuration.
- `context-and-decisions` [refs] - - Govern stable domain context with a narrowly scoped CONTEXT.md when needed, and route hard-to-reverse decisions to ECC's existing ...
- `dask` [refs] - Scales pandas, NumPy, and custom Python research workflows beyond memory or across clusters with Dask.
- `deep-work` [refs, scripts, assets] - Use when someone wants to plan a deep work day, time-block their calendar or task list, budget or cut shallow work, protect focus hours, track ...
- `diagnosing-superpowers` [refs] - Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a skill ...
- `dispatching-parallel-agents` - Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies
- `django-celery` [refs] - Django + Celery async task patterns — configuration, task design, beat scheduling, retries, canvas workflows, monitoring, and testing.
- `dnanexus-integration` [refs, scripts] - Builds and operates reproducible genomics workloads on DNAnexus with the dx CLI, dxpy, apps/applets, native workflows, dxCompiler, and Nextflow.
- `docs-governance` [refs, scripts] - Route broad documentation-governance requests to existing ECC skills and run an opt-in, read-only audit of mapped documentation roles, links, ADR ...
- `dynamic-workflow-mode` - Design task-local harnesses, eval gates, and reusable skill extraction for Claude dynamic workflow mode and other adaptive agent harnesses.
- `ecc-guide` - Answer questions about ECC by reading the live repo surface — agents, skills, commands, hooks, rules, install profiles, and docs — instead of memory.
- `ecc-recipes` - Map a described workflow to the right ECC command group with run-order and stop condition, or browse all command-group recipe families read live from ...
- `email-ops` - Evidence-first mailbox triage, drafting, send verification, and sent-mail-safe follow-up workflow for ECC.
- `email-sequence` [refs, scripts] - Use for any drip, nurture, onboarding, welcome or re-engagement email sequence to opted-in users, before writing emails.
- `email-template-builder` - Use when adding or reworking transactional email (React Email templates, Resend, Postmark, SendGrid or SES, preview, i18n, dark mode, ...
- `embedded-iot-mentor` [refs] - Use for any embedded or IoT hardware project (ESP32, STM32, Arduino, Pico, firmware, PCB, MQTT, Home Assistant, sensor dashboards), before buying ...
- `engineering-advanced-skills` - Pick the right advanced engineering skill: agents, RAG, MCP, CI/CD, databases, observability, release.
- `engineering-skills` - Find which engineering skill fits a task: architecture, frontend, backend, QA, DevOps, security, AI/ML, data, cloud.
- `esign-field-placement` [refs] - Deterministic method for placing signature, date, and text fields in a web e-signature composer through a browser automation session, using a fixed ...
- `executing-plans` [scripts] - Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no ...
- `executive-mentor` [refs, scripts] - Use when a founder or executive needs a plan stress-tested, a dreaded decision made, a hard board meeting prepared or an honest post-mortem.
- `extract` - Turn a fix or pattern that keeps coming up into a reusable skill with SKILL.md, reference docs and examples.
- `fire-smoke-skill-vfx` [refs, assets] - /- Build the effects of a fire skill as one visual language in Three.js.
- `game-dev-combat-skill-polish` [refs, scripts] - Score a game's combat skills and spells out of 10 with blind judges, then raise the weakest to a bar, for timing and readability (does a skill read ...
- `geniml` [refs, scripts] - Supports audited local Geniml genomic-interval workflows: validate BED and universe contracts, plan Region2Vec or scEmbed runs, inspect ...
- `get-available-resources` [refs, scripts] - Detects host inventory and effective CPU, memory, disk, scheduler, container, and accelerator limits when a user asks for resource-aware planning or ...
- `git-workflow` - Git workflow patterns including branching strategies, commit conventions, keeping history clean and readable, tidying local commits before merging, ...
- `git-workflow-and-versioning` - Structures git workflow practices. Use when making any code change. Use when committing, branching, resolving conflicts, splitting uncommitted work ...
- `github-project-automation` [refs, scripts, assets] - GitHub repository automation (CI/CD, issue templates, Dependabot, CodeQL).
- `google-workspace-cli` [refs, scripts, assets] - Use for Google Workspace admin or automation from the gws CLI (Gmail, Drive, Sheets, Calendar, Docs, Chat, Tasks).
- `hermes-imports` - Convert local Hermes operator workflows into sanitized ECC skills and release-pack artifacts.
- `inbox-setup` [refs, scripts] - Use when setting up email triage for the first time, before inbox-triage, or when priorities change.
- `inbox-triage` [refs, scripts] - Use when the user wants their inbox processed ('triage my inbox', 'check my email').
- `incremental-implementation` [refs] - Delivers changes incrementally in thin, verifiable slices.
- `inventory-demand-planning` - Codified demand planning expertise for multi-location retailers: demand forecasting method selection, ABC/XYZ segmentation, safety stock and ...
- `ito-baskets` [scripts] - Read-only Itô basket and prediction-market data skill.
- `jira-expert` [refs, scripts] - Jira setup and queries: JQL, workflows, custom fields, automation, dashboards.
- `jira-integration` - Retrieves Jira tickets, analyzes requirements, updates ticket status, adds comments, or transitions issues via MCP or direct REST API patterns.
- `knowledge-ops` - Knowledge base management, ingestion, sync, and retrieval across multiple storage layers (local files, MCP memory, vector stores, Git repos).
- `launch-strategy` [refs, scripts] - Plan a product or feature launch: readiness score and a phased plan by channel.
- `linkedin-engagement` [refs, scripts, assets] - Use for LinkedIn comments, connection notes, DMs or outreach plans, or checking outreach volume is safe.
- `linkedin-skills` [refs, scripts, assets] - Use for any organic LinkedIn growth request (strategy, profile, posts, cadence, outreach, analytics).
- `loop-me` - Grill me about specs for the workflows I want to build, within this workspace.
- `mailtrap-email-integration` - Guides agents through integrating transactional email sending via Mailtrap's Email API, including sandbox testing, domain verification, and API ...
- `marketing-skills` - Use when looking for which of the 44 marketing skills fits a task. Lists them by pod and routes to one; does no marketing work itself.
- `matlab` [refs, scripts, assets] - Builds, reviews, migrates, and plans MATLAB or GNU Octave numerical workflows.
- `mcp-oauth-triage` [refs, scripts, assets] - Use when an MCP connector that used to authenticate now fails (tool calls 401 after a good token exchange, breaks after refresh, returns another ...
- `meeting-analyzer` - Use when the user shares meeting transcripts (.vtt, .srt, .txt, Otter, Granola, Zoom) or asks how they come across in meetings.
- `meetings` [refs, scripts, assets] - Use when someone wants to decide whether a meeting is worth calling, price a meeting in dollars, build a timeboxed agenda with desired outcomes, or ...
- `memory-status` - Health check of agent auto-memory: line counts, topic files, capacity, stale entries and what to prune.
- `messages-ops` - Evidence-first live messaging workflow for ECC. Use when the user wants to read texts or DMs, recover a recent one-time code, inspect a thread before ...
- `ml-pipeline-automation` [refs] - Automate ML workflows with Airflow, Kubeflow, MLflow.
- `mle-workflow` - Production machine-learning engineering workflow for data contracts, reproducible training, model evaluation, deployment, monitoring, and rollback.
- `month-end-close` [refs, scripts, assets] - Use when running, planning or speeding up a month-end (or quarter-end) close — building or reviewing the close checklist and calendar, reconciling a ...
- `netmiko-ssh-automation` - Safe Python Netmiko patterns for read-only collection, bounded batch SSH, TextFSM parsing, guarded config changes, timeouts, and network automation ...
- `notebooklm` [refs, scripts] - Use for anything in Google NotebookLM: querying notebooks, adding sources, generating Audio or Video Overviews, reports, flashcards or slides.
- `omero-integration` [refs, scripts] - Inspects and automates microscopy data workflows against OMERO.server with omero-py, BlitzGateway, OMERO CLI, tables, annotations, ROIs, rendering, ...
- `orch-add-feature` - Orchestrate building a brand-new feature end to end — research, plan, TDD implementation, review, and gated commit — by delegating each phase to the ...
- `orch-build-mvp` - Orchestrate bootstrapping a working MVP from a design or spec document — ingest the SDD/PRD, plan thin vertical slices, scaffold the first end-to-end ...
- `orch-pipeline` - Shared orchestration engine behind the orch-* skill family — the gated Research-Plan-TDD-Review-Commit pipeline, size classifier, agent and command ...
- `plan-canvas` - Open plans and HTML artifacts in a local browser canvas where the human annotates elements, chats, and approves or requests changes without leaving ...
- `plan-interview` [refs] - Adaptive interview-driven spec generation. Use when converting rough plans into comprehensive specifications, needing structured requirements ...
- `plan-orchestrate` - Read a plan document, decompose it into steps, classify each step, and emit the ready-to-paste ECC slash command for that step, carrying the step ...
- `planning-and-task-breakdown` [refs] - Breaks work into ordered tasks. Use when you have a spec or clear requirements and need to break work into implementable tasks. Use when a task feels ...
- `pm-skills` [refs, scripts, assets] - Router for project-management skills: sprints, portfolio health, Jira, Confluence, stakeholder comms, plus a delivery loop.
- `ponytail-help` - Quick reference for ponytail levels, skills and commands. One-shot display. Use for /ponytail-help, "ponytail help", "how do I use ponytail".
- `product-capability` - Translate PRD intent, roadmap asks, or product discussions into an implementation-ready capability plan that exposes constraints, invariants, ...
- `product-skills` [refs, scripts, assets] - Use when a product request needs routing across the product-team skills (prioritization, OKRs, UX research, experiments, discovery, roadmaps), or to ...
- `production-scheduling` - Codified expertise for production scheduling, job sequencing, line balancing, changeover optimization, and bottleneck resolution in discrete and ...
- `protocolsio-integration` [refs, scripts, assets] - Reads, validates, and safely exports protocols.io data with current official REST/MCP contracts, or creates non-executing mutation plans.
- `pylabrobot` [refs, scripts, assets] - Develops and reviews PyLabRobot lab-automation resources, liquid-handling plans, offline simulations, and supported-device integrations.
- `pyopenms` [refs, scripts] - Processes mass spectrometry data with pyOpenMS. Supports proteomics and metabolomics workflows—feature detection, peptide/protein identification, ...
- `ra-qm-skills` - Router for regulatory and quality skills: ISO 13485, MDR, FDA, ISO 14971, CAPA, ISO 27001, ISO 42001, EU AI Act, GDPR, SOC 2.
- `recsys-pipeline-architect` - Design composable recommendation, ranking, and feed pipelines using the six-stage Source→Hydrator→Filter→Scorer→Selector→SideEffect framework ...
- `red-team` [refs, scripts] - Use when planning or running an authorized red team engagement or attack path analysis.
- `regulatory-affairs-head` [refs, scripts] - Use for medical device market access strategy: FDA 510(k), De Novo or PMA packages, CE marking under MDR, pre-sub meetings, agency deficiency ...
- `remember` - Save something important to auto-memory with a timestamp and context.
- `roadmap-communicator` [refs, scripts] - Write roadmap narratives, release notes, changelogs, stakeholder updates. Use whenever the user explains plans to execs, engineers or customers.
- `rowan` [refs] - Rowan is a cloud-native molecular modeling and medicinal-chemistry workflow platform with a Python API.
- `rpi-workflow` [refs] - Apply a Research → Plan → Implement → Validate workflow for multi-phase work that benefits from explicit phase boundaries.
- `rules-distill` [scripts] - Scan skills to extract cross-cutting principles and distill them into rules — append, revise, or create new rule files.
- `scanpy` [refs, scripts, assets] - Performs Scanpy single-cell RNA-seq QC, normalization, HVG selection, PCA/UMAP/t-SNE, clustering, exploratory marker ranking, pseudobulk preparation, ...
- `setup-matt-pocock-skills` - Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout.
- `skill-creator` [refs, scripts, assets] - Build, upgrade, or standardise a specific skill package in the current catalog.
- `skill-host-compat` - Lint ECC skills for Codex/Cursor-safe frontmatter and Claude-only substitutions before a skill PR.
- `skill-retro` [refs, scripts, assets] - Use when the user wants their skills graded from real session history, asks which installed skills actually work, or wants evidence-backed skill ...
- `skill-scout` - Search existing local, marketplace, GitHub, and web skill sources before creating a new skill.
- `skill-security-auditor` [refs, scripts] - Use before installing any skill or plugin from an untrusted source, or when asked if a skill is safe.
- `skill-stocktake` [scripts] - Use when auditing Claude skills and commands for quality.
- `skill-tester` [refs, scripts, assets] - Use when authoring or auditing a skill in this ecosystem, before release.
- `skillopt-sleep` - Use when the user wants their Claude agent to self-improve from past usage, asks about a nightly/offline 'sleep' or 'dream' cycle, memory/skill ...
- `story-lifecycle` [scripts] - Manage a file-based epic → story → sprint development loop without requiring an external project management tool.
- `subagent-driven-development` [refs, scripts] - Use when executing implementation plans with independent tasks in the current session
- `sympy` [refs] - Performs exact symbolic mathematics with SymPy for algebra, calculus, equation solving, symbolic linear algebra, physics, and lambdify or LaTeX code ...
- `teach` - Teach the user a new skill or concept, within this workspace.
- `to-tickets` - Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured ...
- `torchdrug` [refs] - Builds and troubleshoots TorchDrug 0.2.1 workflows for molecular graphs, property prediction, self-supervised pretraining, molecule generation, ...
- `treatment-plans` [refs, scripts, assets] - Formats and structurally validates local treatment-plan documentation after clinical decisions have already been supplied and verified by authorized ...
- `turborepo` [refs] - - / Turborepo monorepo build system guidance. Triggers on: turbo.json, task pipelines, dependsOn, caching, remote cache, the "turbo" CLI, --filter, ...
- `unified-memory` - Share durable, inspectable context and handoffs between Claude, Codex, Hermes, Cursor, OpenCode, and other agents through the local ECC Memory Vault.
- `unified-notifications-ops` - Operate notifications as one ECC-native workflow across GitHub, Linear, desktop alerts, hooks, and connected communication surfaces.
- `upskill` - Studies a project and your past agent sessions on it, proposes the skills, hooks and automations that would have saved you the most time, then builds ...
- `using-agent-skills` [refs] - Discovers and invokes agent skills. Use when starting a session, or when you need to decide which skill or workflow applies to the piece of work at ...
- `using-superpowers` [refs] - Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying ...
- `web-technique-to-skill` - Turn a visual or interaction technique you already built into a reusable web-design skill, by isolating the one mechanism that makes it work while ...
- `workflow-builder` [refs, scripts, assets] - Use when writing or running a Claude Code Workflow-tool script (.js in .claude/workflows/) for fan-out, pipeline, loop or judge-panel sub-agents.
- `workflow-contracts` [refs, scripts, assets] - Use when a task needs a durable handoff artifact for planning, review, or execution in agent-driven workflows — not just a chat summary.
- `workflow-score-to-target` - Score work out of 10 against a clear rubric, then improve it round by round until every item reaches the target score the user named (for example ...
- `workflow-ship-change` [scripts] - Ship every change the way the user requires, with the guardrails.
- `workflow-threads-manager` [scripts] - Oversee the other Claude threads (sessions) working on the same project.
- `write-a-skill` [refs, scripts] - Create new agent skills with proper structure, progressive disclosure, and bundled resources.
- `writing-plans` - Use when you have a spec or requirements for a multi-step task, before touching code
- `writing-skills` [refs] - Use when creating new skills, editing existing skills, or verifying skills work before deployment

### 20. Running, CLI and Scripts (71 skills)

Skills for commands, scripts, terminals, git and runtime steps.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `ar-run` | Known top skill in this sector; 1 file | Use for /ar-run, or to run one manual autoresearch iteration: edit, evaluate, keep or discard. |
| `ar-status` | Known top skill in this sector; 1 file | Show autoresearch results and progress. Use when asked how an experiment runs, or /ar-status. |
| `ar-loop` | Known top skill in this sector; 1 file | Use for /ar-loop, or to run an autoresearch experiment on a schedule (10 min to monthly) with CronCreate. |
| `using-git-worktrees` | Known top skill in this sector; 1 file | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace ... |
| `medical-device-software` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 14 files | Use for any question about the software inside a medical device, SaMD or regulated health app - which IEC 62304 safety class (A/B/C) it is and how ... |
| `ultracite` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 28 files | Ultracite multi-provider linting/formatting (Biome, ESLint, Oxlint). |

**All skills in this sector**

- `21st-cli-use` - - Search, install and pull code from the 21st.dev catalog with the `21st` CLI (`@21st-dev/cli`): find React/shadcn components, themes and templates, ...
- `21st-registry` - - Publish your own work to 21st.dev and manage it from the terminal with the `21st` CLI (`@21st-dev/cli`): publish a React component to a team ...
- `ar-loop` - Use for /ar-loop, or to run an autoresearch experiment on a schedule (10 min to monthly) with CronCreate.
- `ar-run` - Use for /ar-run, or to run one manual autoresearch iteration: edit, evaluate, keep or discard.
- `ar-status` - Show autoresearch results and progress. Use when asked how an experiment runs, or /ar-status.
- `arbor` [refs, scripts] - Applies Arbor Hypothesis Tree Refinement to research artifacts with repeatable evaluators, including model training, agent harnesses, data synthesis ...
- `brownfield-retrospective` - Run the ECC engineering process retroactively against an existing project slice.
- `bun-macros` - Evaluate JavaScript at bundle time and inline results.
- `bun-runtime` - Bun as runtime, package manager, bundler, and test runner. When to choose Bun vs Node, migration notes, and Vercel support.
- `bun-shell` - Bun shell scripting with Bun.$, Bun.spawn, subprocess management. Use for shell commands, template literals, or command execution.
- `cellprofiler` [refs, scripts, assets] - Runs reproducible CellProfiler microscopy pipelines for nuclear segmentation, cell counts, and per-object fluorescence measurements.
- `circleci-to-github-actions-migration` [refs, assets] - Use when a repository still depends on .circleci/config.yml jobs, workflows, or artifacts that need to be replaced or phased out with GitHub Actions ...
- `claude-code-bash-patterns` [refs, scripts] - Claude Code Bash tool patterns with hooks, automation, git workflows.
- `code-intelligence` [refs] - Use when navigating or refactoring code — choosing between LSP, rg, or semantic search tools; an LSP call returns empty and you need to know if it ...
- `config-health` - Runtime configuration integrity monitoring for Claude Code.
- `configuration-env` [refs, scripts] - Configure applications safely through environment variables, .env files, and repo-owned runtime config such as Wrangler bindings.
- `configure-ecc` - Run the conversational ECC setup wizard inside the current harness: inventory the install, collect scope (user/project/local) and hook mode ...
- `coo-advisor` [refs, scripts] - Use for operations leadership: process design, OKR execution, operating cadence, bottlenecks or scaling playbooks.
- `datalad` [refs] - Retrieves, versions, and publishes scientific datasets with DataLad and git-annex, and captures computational provenance with datalad run, rerun, and ...
- `ecc-tools-cost-audit` - Evidence-first ECC Tools burn and billing audit workflow.
- `evm-token-decimals` - Prevent silent decimal mismatch bugs across EVM chains.
- `execute` - Use for /c-level-agents:execute, or to turn an approved decision into a 90-day plan with weekly milestones and owners.
- `flox-environments` - Create reproducible, cross-platform (macOS/Linux) development environments with Flox, a declarative Nix-based environment manager.
- `gemini-cli` [refs, scripts] - Google Gemini CLI for second opinions, architectural advice, code reviews, security audits.
- `generating-python-installer` - Commercial-grade Python installer expert for Windows: Nuitka extreme compilation, dist slimming, DLL footprint analysis, and Inno Setup packaging to ...
- `git-guardrails-claude-code` [scripts] - Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute.
- `git-worktree-manager` [refs, scripts] - Use when running several branches or agents in parallel on one repo.
- `git-worktrees` [refs, assets] - Set up and manage isolated git worktrees for parallel tasks and agent lanes, and configure or operate Worktrunk (wt) for worktree lifecycle, hooks, ...
- `github-actions-failure-triage` [refs, assets] - Diagnose and minimally fix failing GitHub Actions runs in repositories already using GitHub Actions.
- `github-actions-local-repro` [refs] - Use when a GitHub Actions failure needs local reproduction with act before pushing, especially for workflow logic or step-level regressions, but not ...
- `github-cli-pr-workflow` [refs] - Use when a branch needs GitHub CLI PR lifecycle work, like creating or updating a PR, watching checks for a pushed head SHA, or preparing PR handoff ...
- `github-ops` [refs] - GitHub repository operations, automation, and management.
- `github-presence` [refs] - Audit and improve GitHub profile, organization, and repository presentation.
- `go-cli-development` [refs] - Develop, structure, and release Go CLI tools. Use when building a new Go CLI, adding subcommands or flags, wiring config, formatting output, setting ...
- `gtars` [refs, scripts] - Supports Gtars for local genomic interval models and set algebra, overlaps and counts, consensus and coverage, tokenization, fragment processing, and ...
- `hard-call` - Use for a decision where every option hurts (layoff vs down round, killing a loved product). Runs 10/10/10 and regret minimization.
- `homelab-network-setup` - Practical home and homelab network planning for gateways, switches, access points, IP ranges, DHCP reservations, DNS, cabling, and common beginner ...
- `homelab-pihole-dns` - Pi-hole installation, blocklist management, DNS-over-HTTPS setup, DHCP integration, local DNS records, and troubleshooting broken DNS resolution on a ...
- `hub-run` - Use for /hub-run, or to run a whole AgentHub competition end to end: init, baseline, spawn, eval and merge.
- `ito-compute` - Query live GPU inventory, submit an authenticated Itô fixed-rate RFQ, inspect RFQ or procurement status, revoke device credentials, and run ...
- `latchbio-integration` [refs, scripts] - Builds, registers, debugs, and operates bioinformatics workflows on Latch using the Python SDK, CLI, Latch Data and Registry, Nextflow, Snakemake, ...
- `medical-device-software` [refs, scripts, assets] - Use for any question about the software inside a medical device, SaMD or regulated health app - which IEC 62304 safety class (A/B/C) it is and how ...
- `molecular-dynamics` [refs] - Runs and analyzes molecular dynamics simulations with OpenMM and MDAnalysis.
- `monorepo-navigator` [refs, scripts] - Use for Turborepo, Nx, pnpm-workspace or Lerna setup, affected-only builds, remote caching or a multi-repo to monorepo move.
- `nasiko-control-plane` - Manage the experimental Nasiko CLI lifecycle through ECC — read-only status checks, consent-gated install of the pinned qualified version with ...
- `nmrglue` [refs, scripts, assets] - Processes calibrated one-dimensional complex NMR free-induction decays with nmrglue into phased spectra, peak candidates, and signed integration ...
- `onboarding-cro` [scripts] - Use when activation, time-to-value or a first-run experience after signup needs work, before redesigning it.
- `opentrons-integration` [refs, scripts] - Authors, reviews, migrates, simulates, and troubleshoots official Opentrons Python Protocol API v2 protocols for Flex and OT-2 robots.
- `pacsomatic` [refs, scripts] - Prepares and launches nf-core/pacsomatic matched tumor-normal PacBio HiFi genomics workflows from unaligned BAM inputs.
- `parallel-execution-optimizer` - Speed up a task by turning it into a dependency graph of parallel lanes with a lane matrix, batched reads and checks, write surfaces isolated by ...
- `partnerships-architect` [refs, scripts, assets] - Use when deciding whether to sign a partner, at which tier (referral, reseller, OEM, SI, alliance), with what joint GTM and revshare.
- `platform-factory` - Build deterministic OCI images, SBOM/provenance evidence and hardened container or microVM runs from a compiled executable with the Platform Factory ...
- `postmortem` - Use after a failed launch, missed quarter or bad hire. Runs a blameless 5-Whys with a change register.
- `process-mapper` [refs, scripts, assets] - Use when documenting an end-to-end business process (procurement, onboarding, handoffs) and finding where work waits.
- `project-flow-ops` - Operate execution flow across GitHub and Linear by triaging issues and pull requests, linking active work, and keeping GitHub public-facing while ...
- `pulse` [refs, scripts] - Use for what people are saying right now about a topic (trends, sentiment, complaints, tool comparisons) across Reddit, Hacker News and the web in a ...
- `qiime2-amplicon` [refs, scripts] - Processes paired-end 16S amplicon reads into QIIME 2 ASVs and taxonomy with retained artifact provenance.
- `qiskit` [refs, scripts] - Builds, simulates, transpiles, and executes quantum circuits with Qiskit and IBM Quantum Runtime.
- `repo-scan` - Bootstrap pointer that installs the external repo-scan skill from a pinned, reviewable commit.
- `returns-reverse-logistics` - Codified expertise for returns authorization, receipt and inspection, disposition decisions, refund processing, fraud detection, and warranty claims ...
- `run-without-you` [scripts] - Use when a graded managed agent should run on a schedule, on an event trigger or on demand ('run it every morning').
- `runbook-generator` [refs, scripts] - Use when a service needs runbooks for deploy, incident response, maintenance or rollback, before launch.
- `scvi-tools` [refs] - Fits probabilistic models for single-cell omics, including scVI batch integration, scANVI annotation, totalVI CITE-seq, MultiVI RNA/ATAC integration, ...
- `setup` - Use for /autoresearch-agent:setup, or to start a new autoresearch experiment: target, eval command, metric, direction, evaluator.
- `setup-ts-deep-modules` - Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable only through ...
- `terminal-opener` [scripts] - Open an executable and its argument array in a visible terminal window through a reusable, shell-free launch plan with dry-run, JSON, capability ...
- `terminal-ops` - Evidence-first repo execution workflow for ECC. Use when the user wants a command run, a repo checked, a CI failure debugged, or a narrow fix pushed ...
- `ultracite` [refs, scripts] - Ultracite multi-provider linting/formatting (Biome, ESLint, Oxlint).
- `using-git-worktrees` - Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace ...
- `vpe-advisor` [refs, scripts] - Use when delivery is slowing, eng hiring is broken, team structure is unclear or you need to decide when to add an eng manager.
- `wizard` - Generate an interactive bash wizard that walks a human through steps only they can perform.

### 21. General and Other (30 skills)

Skills that do not match one sector by keyword.

**Best skills in this sector**

| Skill | Why it is a pick | What it is |
|---|---|---|
| `generate-ledger-logo-register` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 23 files | Generate a family of original fictional wordmarks on a Seedream contact sheet, extract transparent assets, and present them as a partner or studio ... |
| `diffdock` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 9 files | Predicts protein-small-molecule binding poses with DiffDock and DiffDock-L from PDB or sequence plus SMILES/SDF/MOL2. |
| `deal-desk` | Rich skill in this sector: best match by topic and resources; has references; has scripts; has assets; 8 files | Use before closing a deal that needs a discount beyond AE authority, has a redlined MSA or unclear per-deal economics. |
| `karpathy-coder` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 12 files | Check a diff for overbuilt code: hidden assumptions, needless abstraction, non-surgical changes, unverified goals (Karpathy's four principles). |
| `reflect` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 7 files | Use when the user says 'step back', 'zoom out', 'are we on track' or 'sanity check this', or work has gone deep into details without a check on ... |
| `competitor-alternatives` | Rich skill in this sector: best match by topic and resources; has references; has scripts; 4 files | Use when creating an 'X vs Y', '[product] alternative' or comparison page, before drafting. |

**All skills in this sector**

- `ar-resume` - Use for /ar-resume, or to continue a paused autoresearch experiment from its branch and results history.
- `atmosphere-background` - Create a dark atmospheric background with drifting vertical light folds, screen-blended glow, and a concentrated luminous corner or lower-edge bloom.
- `blue-laser-clean-glass-layout` - Create a clean dark glass layout system with a thin blue laser atmosphere, frosted premium shells, and polished dashboard structure.
- `board-deck-builder` [refs] - Use when building a board deck, investor update or QBR from all C-suite perspectives. Structures the narrative and how to deliver bad news.
- `code-tour` - Create CodeTour `.tour` files — persona-targeted, step-by-step walkthroughs with real file and line anchors.
- `competitor-alternatives` [refs, scripts] - Use when creating an 'X vs Y', '[product] alternative' or comparison page, before drafting.
- `corner-lasers` - Create a corner-anchored laser composition with thin beams, a bright emitter node, bloom, and atmospheric glow or fog.
- `dark-glass-clean-layout` - Create a dark glass layout system with frosted premium shells, clean multi-column workspace structure, floating data cards, and restrained ...
- `deal-desk` [refs, scripts, assets] - Use before closing a deal that needs a discount beyond AE authority, has a redlined MSA or unclear per-deal economics.
- `diffdock` [refs, scripts, assets] - Predicts protein-small-molecule binding poses with DiffDock and DiffDock-L from PDB or sequence plus SMILES/SDF/MOL2.
- `generate-ledger-logo-register` [refs, scripts] - Generate a family of original fictional wordmarks on a Seedream contact sheet, extract transparent assets, and present them as a partner or studio ...
- `gradient-border-flashlight` - Add a pointer-driven flashlight across card groups that lights both the surface and the nearest segment of each gradient border, including adjacent ...
- `implement` - Implement a piece of work based on a spec or set of tickets.
- `implement-spec` - Implement the result of /to-spec and /to-tickets in code.
- `internal-narrative` [refs] - Use when preparing an all-hands, investor update, recruiting pitch or crisis message, or when stories told to different audiences drift apart.
- `iterative-retrieval` - Pattern for progressively refining context retrieval to solve the subagent context problem.
- `karpathy-coder` [refs, scripts] - Check a diff for overbuilt code: hidden assumptions, needless abstraction, non-surgical changes, unverified goals (Karpathy's four principles).
- `logistics-exception-management` - Codified freight-exception handling expertise for shipment delays, damages, losses, shortages, and carrier disputes, with escalation protocols, ...
- `ma-playbook` [refs] - Buy a company or sell yours: diligence, valuation, terms, integration. Use whenever M&A or an exit comes up.
- `medchem` [refs, scripts] - Applies medicinal chemistry filters for compound triage, using drug-likeness rules (Lipinski, Veber, CNS), structural alert catalogs (PAINS, NIBR, ...
- `nested-container-frames` - Create a container-in-container layout system using nested frames.
- `number-details` - Add decorative 01, 02, 03 numeric detail markers.
- `ponytail-gain` - Show ponytail's measured savings (code, cost, speed) from the benchmark.
- `primekg` [refs, scripts] - Queries a pinned Precision Medicine Knowledge Graph (PrimeKG) CSV for typed gene, drug, disease, and phenotype nodes, direct associations, disease ...
- `reflect` [refs, scripts] - Use when the user says 'step back', 'zoom out', 'are we on track' or 'sanity check this', or work has gone deep into details without a check on ...
- `to-spec` - Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed.
- `understand-dashboard` - Launch the interactive web dashboard to visualize a codebase's knowledge graph
- `understand-explain` - Use when you need a deep-dive explanation of a specific file, function, or module in the codebase
- `understand-onboard` - Use when you need to generate an onboarding guide for new team members joining a project
- `wait-what` - Stop. That last message did not land: re-pitch it.

## 4. How to Use a Skill

1. Open `.agents/skills/<name>/SKILL.md`.
2. Read the frontmatter: `name` and `description` show when to use it.
3. Follow the steps in the file. Read files in `references/` when the skill asks for them.
4. Run scripts in `scripts/` only after you read them.

## 5. Files Used for This Report

- `.agents/skills/` - the installed skills.
- `.freebuff/validate_all_skills.py` - structure, link and Python check.
- `.freebuff/check_js_sh.py` - JavaScript and shell syntax check.
- `.freebuff/skills_data.json` and `.freebuff/js_sh_data.json` - raw results.

