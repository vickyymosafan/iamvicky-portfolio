# Systems in Motion — Redesign Design Specification

**Date:** 2026-12-21  
**Status:** Approved for implementation planning  
**Project:** M. Vicky Mosafan engineering portfolio  
**Language:** Bahasa Indonesia (`id-ID`)  
**Motion direction:** MotionCraft Studio Dive Portfolio + 3D Vortex Case-Study Portfolio

## 1. Product direction

The portfolio will position Vicky Mosafan as a **Product Engineer and AI Systems Engineer** who builds production-grade digital products and uses disciplined AI workflows to make complex delivery more reliable.

The experience will communicate three ideas in order:

1. Vicky ships usable products across web, mobile, AI, research, and systems tooling.
2. Craftrig MCP provides a concrete, verifiable AI engineering advantage.
3. The work is explained through decisions, evidence, and outcomes instead of a technology list alone.

The landing page will be redesigned as a cohesive editorial product studio. The existing sections, copy, colors, layouts, navigation, 3D treatment, and motion choreography will be replaced or substantially rewritten to serve this direction.

## 2. MotionCraft contract

### Selected MotionCraft blueprint

- **Blueprint:** `bp-vicky-mosafan-studio-dive-portfolio`
- **Primary archetype:** `studio-dive-portfolio`
- **Project archetype:** `portfolio-3d-vortex-spiral` / `os-desktop-window-portfolio`
- **Preset:** `emerald-studio-zine`
- **Techniques:** Framer Motion, GSAP, scrollytelling, liquid glass, bento grid, and CSS/WAAPI micro-interactions
- **Content locale:** `id-ID`
- **Register:** konsultatif, tanpa sapaan
- **Strict facts:** enabled
- **Anti-slop copy:** enabled

### Visual concept

The new visual system is called **Systems in Motion**. A modular 3D system object acts as the visual anchor of the page. Its nodes represent product modules, orbital lines represent data flow, and pulses represent verification. Project cards emerge from the same system and transition into case-study views.

The 3D object is a communication device. It must reinforce the portfolio narrative and remain understandable when static or reduced for mobile.

## 3. Design system

### Color tokens

| Token | Value | Use |
| --- | --- | --- |
| `--canvas` | `#07110F` | Main deep-forest page background |
| `--surface` | `#0E1C18` | Panels, cards, navigation surfaces |
| `--paper` | `#F1EEE5` | Editorial light panels and case-study contrast areas |
| `--ink` | `#F7F6EF` | Primary dark-theme text |
| `--muted` | `#AEBDB5` | Secondary text and metadata |
| `--signal-lime` | `#C8F169` | Primary action, success state, active system node |
| `--electric-blue` | `#7DD3FC` | AI, data, and system accents |
| `--signal-coral` | `#FF8A72` | Warnings and attention states |
| `--line` | `rgba(247, 246, 239, 0.12)` | Structural hairlines |

The current amber/cyan palette will be removed from primary page presentation. Legacy tokens may remain temporarily where case-study internals depend on them, but all exposed landing-page UI must use the new token system.

### Typography

- **Display:** Bricolage Grotesque or the closest available MotionCraft-compatible display face.
- **Body:** Inter Tight or an equivalent readable sans-serif.
- **Metadata:** Space Mono.
- Use `clamp()`-based display sizing with a minimum that fits a 320px viewport.
- Keep headings short enough to preserve the intended rhythm in Indonesian.
- Technical names such as Next.js, Kotlin, Rust, Craftrig MCP, and Media3 ExoPlayer remain in their established form.

### Surfaces and shape language

- Rounded editorial cards with occasional punched-ticket or cut-corner details from the Emerald Studio Zine direction.
- Liquid-glass treatment is reserved for navigation, selected control surfaces, and focused overlays.
- Avoid applying blur to every card or background layer.
- Use large ivory sections as visual resets between dark system sections.
- Use a consistent pill vocabulary for navigation, filters, and status labels.

## 4. Information architecture and UX flow

### Landing page order

1. Floating navigation
2. Hero: Systems in Motion
3. Narrative: Dari ide menjadi sistem
4. Selected work: Produk yang saya kirim
5. 3D project orbit
6. AI systems workflow
7. Project archive
8. Experience, research, and credentials
9. About
10. Contact and editorial footer

### Navigation

The existing technical rail will be replaced with a floating pill navigation containing:

- brand mark;
- `Karya`;
- `Cara kerja`;
- `Tentang`;
- `Kontak`;
- primary `Lihat karya` action;
- active chapter indicator;
- mobile drawer with the same information hierarchy.

`Ctrl+K` remains available as an enhancement. Its command list will use the new section names and Indonesian action labels.

### Hero

Hero copy:

> Saya membangun produk digital yang tahan diuji.

Supporting copy:

> Product Engineer yang merancang, membangun, dan memverifikasi aplikasi production-grade dengan fondasi full-stack yang kuat dan AI workflow yang disiplin.

Primary actions:

- `Jelajahi karya`
- `Unduh CV`

Proof metrics:

- `21` proyek dikirim
- `40` tools Craftrig MCP
- `88/88` tes lulus

The hero object must have a static fallback, an accessible label, and a reduced-motion presentation.

### Narrative

The narrative has four pinned chapters:

1. **Memahami masalah** — translate an idea into testable needs.
2. **Menyusun fondasi** — PRD, ERD, modules, API contracts, and boundaries.
3. **Membangun dengan AI yang terarah** — Craftrig MCP organizes execution and file ownership.
4. **Menguji sebelum mengirim** — typecheck, lint, tests, browser QA, and accessibility.

Each chapter has a concise explanation, one concrete artifact, and a state change in the system object.

### Selected work

The primary work sequence is:

1. **Kora** — Android music product and local audio experience.
2. **Craftrig MCP** — deterministic governance rig for coding-agent workflows.
3. **Hybrid RAG Academic Chatbot** — retrieval research and measurable latency improvement.
4. **BuildFlow ERP** — modular construction operations platform.
5. **Arven E-Commerce** — commerce platform with inventory and payment reliability controls.

Kora is marked `Eksplorasi lokal` and has no public URL. The UI must not imply a public demo, repository, or store listing.

### Kora case-study content

Kora is a native Android music application located at `D:\portfolio-project-2026\my yt player`.

Verified source evidence supports these details:

- Kotlin and Jetpack Compose UI;
- Media3 ExoPlayer playback;
- Rust Core integrated through UniFFI;
- Smart DJ local planning;
- audio/video playback, Picture-in-Picture, chapters, and queue controls;
- synced lyrics, karaoke vocal reduction, translations, and sonic pins;
- AutoEQ catalog, DSP controls, crossfeed, AutoMix, and atmosphere mixer;
- offline downloads, local audio vault, library, replay, and insights;
- Android widget, Quick Settings tile, and ecosystem integrations;
- an Android test suite covering playback, DSP, discovery, library, and collaboration features.

The card and case study must describe these as implemented project capabilities supported by the local repository and shot list. It must not claim public availability, user counts, store publication, or external product adoption.

### Project orbit

Desktop behavior:

- pinned 3D orbital field;
- scroll rotates and changes depth of project cards;
- hover reveals a short summary and category;
- click opens a case-study dialog with shared-element transition;
- keyboard arrows provide adjacent-card navigation.

Mobile behavior:

- horizontal snap carousel;
- no heavy 3D field requirement;
- cards remain readable at 320px;
- touch interaction opens the same case-study content without requiring hover.

### Workflow

The current five workflow stages will be rewritten into plain Bahasa Indonesia while preserving the technical evidence:

1. Blueprint dan kebutuhan
2. Orkestrasi task
3. Implementasi modular
4. QA deterministik
5. Quality gate dan rilis

Each stage exposes input, process, verification, and result. The workflow UI should communicate value to both technical and non-technical readers.

### Archive and filters

Archive filters:

- Semua
- AI & data
- Full-stack
- Mobile
- Fintech
- Research
- Open source

The archive remains discoverable without forcing visitors through the 3D orbit.

## 5. Component architecture

The implementation will preserve the repository's Clean Architecture boundaries.

### App composition

`src/app/page.tsx` remains a thin composition root. It will compose the redesigned feature slices and MotionCraft backdrop/object slots without embedding content data.

### Feature slices

Expected feature boundaries:

- `src/features/navigation/` — redesigned floating nav, mobile drawer, command palette integration
- `src/features/hero/` — hero copy, proof metrics, system object stage
- `src/features/story/` — four narrative chapters and object state transitions
- `src/features/work/` — selected work, orbit/carousel, archive filters
- `src/features/workflow/` — five-step AI systems workflow
- `src/features/experience/` — experience, research, and credential presentation
- `src/features/contact/` — closing CTA and editorial footer
- `src/features/case-study/` — updated dialog and detail page presentation

New shared motion units may be added under `src/shared/motion/` for:

- system object idle and pointer response;
- orbit/card transforms;
- shared-element transitions;
- reduced-motion adapters;
- 3D visibility and DPR controls.

### Content boundaries

All Indonesian copy and Kora project data belong in `src/content/`. Components consume typed content and do not contain large inline content blobs.

The Kora record should include an explicit access state such as `local-exploration` so the UI can render a truthful status without manufacturing a link.

## 6. Motion and performance contract

- Animate transform, opacity, and CSS custom properties wherever possible.
- Cap 3D device pixel ratio and pause rendering when the object is outside the viewport.
- Provide static and reduced-motion states for every 3D or scroll-driven section.
- Do not run desktop orbit calculations on coarse pointers or narrow viewports.
- Use GSAP only for sequences that need timeline control; keep ordinary reveals in existing lightweight motion primitives.
- Keep liquid-glass blur within the current performance guardrail.
- Preserve explicit image dimensions and lazy loading below the fold.
- Keep keyboard, focus, and touch paths equivalent to pointer paths.

## 7. Accessibility and error states

- The system object receives an informative accessible name and a text summary nearby.
- Decorative 3D layers use `aria-hidden`.
- Every project card has a descriptive accessible name containing project and action.
- Focus states remain visible against both forest and ivory surfaces.
- Reduced motion is honored globally and in each client island.
- Mobile drawer traps focus while open and restores focus to its trigger on close.
- Empty archive results show an actionable Bahasa Indonesia message and a reset filter action.
- Missing local/project media shows a structured fallback card with project title and status.
- Kora's unavailable public link state is explicit: `Eksplorasi lokal — source code tersedia saat diminta`.

## 8. Testing and verification

### Automated gates

Every implementation phase must pass:

- `npm run typecheck` or the repository's equivalent strict TypeScript command;
- `npm run lint`;
- `npm test`;
- `npm run build`.

Existing domain, hook, theme, and architecture-boundary tests must remain green.

### New behavior tests

Tests will cover:

- Kora record classification and truthful access status;
- archive filtering including the Mobile category;
- navigation section labels and command actions;
- reduced-motion fallback for the system object;
- mobile project interaction without hover;
- case-study dialog close and focus restoration;
- Indonesian copy localization audit.

### MotionCraft audits

Before completion:

- run `audit_ui_copy` against the project with `id-ID` and strict facts;
- run `audit_motion_performance` against the project;
- run MotionCraft's browser matrix verification where the available adapter supports it;
- inspect key desktop and mobile routes in a browser;
- verify console, layout overflow, focus behavior, and reduced-motion behavior.

## 9. Migration strategy

1. Add typed Indonesian content and Kora record with tests.
2. Replace design tokens and typography contract.
3. Rebuild navigation and page shell.
4. Rebuild hero and system object with static/reduced-motion fallbacks.
5. Rebuild narrative, selected work, orbit/carousel, and archive.
6. Rewrite workflow, experience, about, contact, and footer presentation.
7. Update case-study dialog and detail pages to the new visual language.
8. Run localization, motion, type, lint, test, build, and browser verification.
9. Remove obsolete landing-page styles and dead presentation code after parity checks.

The migration will preserve existing project routes and verified external links. It will not add a fabricated public URL for Kora.

## 10. Acceptance criteria

- The landing page has a visibly new visual identity, layout, typography, color system, navigation, and interaction model.
- The primary copy is Bahasa Indonesia and passes the MotionCraft UI copy audit with unsupported social-proof claims avoided.
- The new system object or its static fallback appears in the hero and responds to narrative state changes.
- Desktop has a usable project orbit and mobile has a usable snap carousel.
- Kora appears as a mobile project with truthful local-exploration status.
- All selected projects and existing project routes remain accessible.
- Keyboard, touch, reduced-motion, and focus paths work.
- Typecheck, lint, unit tests, production build, MotionCraft copy audit, and MotionCraft motion audit pass or have documented findings.
