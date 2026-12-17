# Architecture & Dependency Boundaries

This document defines the Clean Architecture boundaries, dependency rules, Server/Client Component contracts, and incremental refactoring roadmap for `transparent-portfolio` (M. Vicky Mosafan Portfolio).

## 1. Layer Architecture & Dependency Rule

Dependencies MUST point **inward** toward `src/domain/`. Inner layers MUST NOT import from outer layers.

```mermaid
flowchart TB
  App["src/app/<br/>Next.js App Router, Metadata & Composition"]
  Features["src/features/ (Phase 4)<br/>Vertical Feature Slices (Sections & Interactive Islands)"]
  Content["src/content/ (Phase 3 · currently src/data/)<br/>Static Portfolio & Case Study Repositories"]
  Shared["src/shared/<br/>lib/, hooks/ (Phase 2), motion/ (Phase 2), ui/backdrops/ (Phase 3)"]
  Domain["src/domain/<br/>Pure TypeScript Types, Selectors, Rules & Theme Contract"]

  App --> Features
  App --> Content
  App --> Shared
  App --> Domain

  Features --> Content
  Features --> Shared
  Features --> Domain

  Content --> Domain
  Shared --> Domain
```

### Allowed Import Matrix

| Source Layer | May Import From | Forbidden Imports |
| --- | --- | --- |
| `src/domain/**` | Other `src/domain/**` modules only | `react`, `react-dom`, `next/*`, `framer-motion`, `gsap`, `lenis`, `lucide-react`, `server-only`, `src/app`, `src/features`, `src/components`, `src/content`, `src/data`, `src/shared` |
| `src/shared/**` | `src/domain/**`, other `src/shared/**`, UI/motion/browser packages (per module contract) | `src/app`, `src/features`, `src/components`, `src/content`, `src/data` |
| `src/content/**` (`src/data/**`) | `src/domain/**`, `server-only` (for server-only datasets) | `src/app`, `src/features`, `src/components`, React/DOM/motion libraries |
| `src/features/**` (`src/components/**`) | `src/domain/**`, `src/shared/**`, `src/content/**`, own slice internals | Other feature slice internals (cross-feature imports go through slice public `index.ts` or `src/shared/`) |
| `src/app/**` | `src/features/**`, `src/content/**`, `src/shared/**`, `src/domain/**` | Heavy business logic, duplicated selectors, or inline data blobs |

> **Automated Enforcement:** `src/domain/architecture-boundary.test.ts` runs in `pnpm test` (Vitest) and fails CI/local gates if any production file inside `src/domain/` introduces `"use client"` or imports forbidden frameworks/outer layers.

---

## 2. Domain Layer Contract (`src/domain/`)

`src/domain/` is 100% framework-agnostic TypeScript:

- **`src/domain/portfolio/`**
  - Canonical domain entities (`FeaturedProject`, `AdditionalProject`, `ExperienceItem`, `AiWorkflowStage`, `SkillGroup`, `EducationItem`, `LeadershipItem`, `ArchitectureNode`, `VoBeat`).
  - Filter constants (`FEATURED_CATEGORIES`, `ARCHIVE_CATEGORIES`, `SKILL_FILTERS`).
  - Pure deterministic selectors (`filterFeaturedProjects`, `filterArchiveProjects`, `filterSkillGroups`).
- **`src/domain/case-study/`**
  - Canonical case study entities (`FlagshipCaseStudySlug`, `CaseStudyRecord`, `MockupScreenId`, `DesignSystemSpec`, `UiScreenShowcase`, `WorkflowStep`, `FunctionalModule`, `SystemInvariant`).
  - Slug registry & circular navigation helpers (`CASE_STUDY_SLUGS`, `isCaseStudySlug`, `hasCaseStudyPage`, `getAdjacentCaseStudySlugs`, `getAdjacentCaseStudies`).
- **`src/domain/theme/`**
  - Single source of truth for theme persistence (`ThemeMode`, `DEFAULT_THEME`, `THEME_STORAGE_KEY`, `THEME_CHANGE_EVENT`).
  - Pure resolution/toggle helpers (`isThemeMode`, `resolveThemeMode`, `getNextThemeMode`).
  - Deterministic head bootstrap generator (`buildThemeInitScript`) shared by `src/app/layout.tsx` and `ThemeProvider` to prevent FOUC and key drift.

---

## 3. Server Components, Client Islands & `server-only` Policy

This portfolio uses **Next.js 16 App Router (Turbopack)** with an **RSC-first** strategy:

1. **Keep large static datasets and SVG backdrops on the server:**
   - Static editorial sections (`HeroSection`, `ExperienceSection` shell, `StackAndCredentialsSection` shell, `ContactFooter`, `ProjectArchitectureDiagram`, `ProjectCaseStudyPage`) remain Server Components.
   - Server-rendered `StudioBackdrop` variants are passed into Client sections via ReactNode slot props (`backdrops`) so SVG markup is never duplicated in client JS chunks.
   - Client components that only need to check whether a flagship case study route exists MUST import `hasCaseStudyPage` / `CASE_STUDY_SLUGS` from `@/domain/case-study` (never the full `CASE_STUDIES` dataset).
   - Starting in **Phase 3**, `src/content/case-studies/**` and `src/shared/ui/backdrops/**` declare `import "server-only";` to make accidental client imports a compile-time error.
2. **Motion & Performance Guardrails:**
   - Framer Motion runs inside `<LazyMotion features={domAnimation} strict>` — never import `domMax` or heavy 3D bundles (`three`) globally.
   - GSAP is lazy-loaded only when the Explainer Theater enters near-viewport.
   - `useScroll` parallax and desktop horizontal runway drivers are gated off on mobile/touch viewports (`matchMedia("(min-width: 1024px) and (pointer: fine)")`), and scroll-spy avoids per-frame layout reads (`getBoundingClientRect` during scroll).
   - All `public/` product screenshots use WebP with explicit `sizes` attributes on `next/image`.

---

## 4. Verification & Testing Strategy

Every refactoring phase must pass all four automated gates before advancing:

| Gate | Command | Purpose |
| --- | --- | --- |
| Static Types | `pnpm typecheck` | Strict `tsc --noEmit` across `src/` and `vitest.config.mts` |
| Lint | `pnpm lint` | `eslint-config-next/core-web-vitals` + TypeScript rules |
| Unit & Boundary Tests | `pnpm test` | Vitest (`jsdom`) for domain selectors, theme bootstrap, utilities, hooks, and architecture boundary fitness tests |
| Production Build | `pnpm build` | Next.js 16 Turbopack static prerendering (`/` + 5 `/projects/[slug]` routes) & `server-only` verification |

Visual, responsive (13 viewports), accessibility (dark & light), interaction, and Lighthouse mobile parity are verified via **Craftrig MCP Playwright QA** and recorded as auditable evidence in `.craftrig/evidence/`.

---

## 5. Sequential Refactoring Roadmap (Phase 1 → Phase 5)

- **Phase 1 — Architecture Foundation, Guardrails & Domain Layer (Completed):**
  - Installed `server-only` and Vitest (`vitest.config.mts` with `vite-tsconfig-paths` + `@vitejs/plugin-react` + `jsdom`), added `typecheck` & `test` scripts, added `.vscode/settings.json` watcher excludes.
  - Created pure `src/domain/{portfolio,case-study,theme}` and `src/shared/lib/cn.ts` with unit tests + boundary fitness test; wired `layout.tsx`, `ThemeProvider`, `WorkSection`, `SkillFilterPanel`, and `src/data/*` facades with zero visual/behavior changes.
  - Authored `docs/ARCHITECTURE.md` and synchronized `README.md` with the actual codebase.
- **Phase 2 — Shared Infrastructure Hooks & Motion Decomposition:**
  - Extract reusable React 19 browser adapters (`useNativeDialog`, `useClipboard`, `useNearViewport`, `useDesktopFinePointer`, `useScrollSpy`) into `src/shared/hooks/` with jsdom tests.
  - Split `MotionPrimitives.tsx` and `InteractiveMotion.tsx` into cohesive modules under `src/shared/motion/` and gate `ScrollProgressLine` on desktop.
- **Phase 3 — Content Repositories & Server-Only Backdrops:**
  - Split `src/data/caseStudies.ts` into `src/content/case-studies/{index,buildflow,arven,nexapip,craftrig,beyond-rag}.ts` (`server-only`).
  - Split `src/data/portfolio.ts` into `src/content/{profile,projects,workflow,experiences,credentials,vo-beats}.ts` and eliminate duplicated hardcoded URLs/metrics.
  - Split `StudioBackdrop.tsx` into `src/shared/ui/backdrops/*.tsx` (`server-only`).
- **Phase 4 — Feature Vertical Slices Decomposition:**
  - Decompose `ProjectVisualMockups.tsx`, `WorkSection.tsx`, `BangMotionStackExplainer.tsx`, and remaining sections into vertical slices under `src/features/*`, leaving `src/app/` thin.
- **Phase 5 — Zero-Token QA Wave, Performance Parity & Quality Gate:**
  - Full automated suite + Craftrig Playwright responsive/a11y/interaction QA across `/` and all 5 `/projects/*` routes + Lighthouse mobile & First Load JS parity check + `craftrig_evaluate_quality_gate`.
