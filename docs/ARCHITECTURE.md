# Architecture & Dependency Boundaries

This document defines the Clean Architecture boundaries, dependency rules, Server/Client Component contracts, and incremental refactoring roadmap for `transparent-portfolio` (M. Vicky Mosafan Portfolio).

## 1. Layer Architecture & Dependency Rule

Dependencies MUST point **inward** toward `src/domain/`. Inner layers MUST NOT import from outer layers.

```mermaid
flowchart TB
  App["src/app/<br/>Next.js App Router, Metadata & Composition"]
  Features["src/features/<br/>Vertical Feature Slices (Sections & Interactive Islands)"]
  Content["src/content/<br/>Static Portfolio & Server-Only Case Study Repositories"]
  Shared["src/shared/<br/>lib/, hooks/, motion/, providers/, ui/ (server-only backdrops)"]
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
| `src/content/**` | `src/domain/**`, `server-only` (for server-only datasets) | `src/app`, `src/features`, `src/shared`, React/DOM/motion libraries |
| `src/features/**` | `src/domain/**`, `src/shared/**`, `src/content/**`, own slice internals | Other feature slice internals (cross-feature state goes through `src/shared/providers/` or `src/app/` composition root) |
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
   - **Zero-Barrel-Leak Rule:** Lazy-loaded overlays (`CommandPalette`, `ProjectCaseStudyDialog`) MUST NOT be re-exported from eager slice barrels (`src/features/*/index.ts`), and RSC pages import motion/hook subpaths directly to preserve strict First Load JS budgets.
2. **Motion & Performance Guardrails:**
   - Framer Motion runs inside `<LazyMotion features={domAnimation} strict>` — never import `domMax` or heavy 3D bundles (`three`) globally.
   - GSAP is registered inside `useGSAP`/`matchMedia` scopes only (preloader gate and workflow observatory) and reverted on unmount.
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

Visual, responsive (13 viewports), accessibility (dark & light), interaction, and Lighthouse mobile parity are verified via **Craftrig MCP Playwright QA**, **browse** Chrome agent (9 viewports, screenshot, console, network, perf), and **browse-plus** evidence loop (`dom_audit`, `har_summarize`, `png_diff`, `perf_report`, `evidence_gate`); results are recorded as auditable evidence in `.craftrig/evidence/`. The full six-stage workflow is documented in [`docs/AI-WORKFLOW.md`](AI-WORKFLOW.md).

---

## 5. Sequential Refactoring Roadmap (Phase 1 → Phase 5)

- **Phase 1 — Architecture Foundation, Guardrails & Domain Layer (Completed):**
  - Installed `server-only` and Vitest (`vitest.config.mts` with `vite-tsconfig-paths` + `@vitejs/plugin-react` + `jsdom`), added `typecheck` & `test` scripts, added `.vscode/settings.json` watcher excludes.
  - Created pure `src/domain/{portfolio,case-study,theme}` and `src/shared/lib/cn.ts` with unit tests + boundary fitness test; wired `layout.tsx`, `ThemeProvider`, `WorkSection`, `SkillFilterPanel`, and `src/data/*` facades with zero visual/behavior changes.
  - Authored `docs/ARCHITECTURE.md` and synchronized `README.md` with the actual codebase.
- **Phase 2 — Shared Infrastructure Hooks & Motion Decomposition (Completed):**
  - Extracted reusable React 19 browser adapters (`useNativeDialog`, `useClipboard`, `useNearViewport`, `useDesktopFinePointer`, `useScrollSpy` with rAF mount) into `src/shared/hooks/` with jsdom tests.
  - Split `MotionPrimitives.tsx` and `InteractiveMotion.tsx` into cohesive modules under `src/shared/motion/` and gated `ScrollProgressLine` on desktop.
- **Phase 3 — Content Repositories & Server-Only Backdrops (Completed):**
  - Split `caseStudies.ts` into `src/content/case-studies/{index,buildflow,arven,nexapip,craftrig,beyond-rag}.ts` (`import "server-only"`).
  - Split `portfolio.ts` into `src/content/{profile,projects,workflow,experiences,credentials,index}.ts` and eliminated duplicated hardcoded URLs/metrics.
  - Split `StudioBackdrop.tsx` into `src/shared/ui/backdrops/*.tsx` (`import "server-only"`).
- **Phase 4 — Feature Vertical Slices Decomposition (Completed):**
  - Decomposed `ProjectVisualMockups.tsx` (5 product modules, removed dead `MOCKUP_ICON_SET`), `WorkSection.tsx` (conditional desktop `DesktopRunwayDriver` with 0 `useScroll` on mobile), and all remaining sections into `src/features/*`, leaving `src/app/` thin and removing legacy `src/components/` & `src/data/`. (The former BangMotion Explainer Theater slice was later removed; see `docs/AI-WORKFLOW.md` for the current workflow.)
- **Phase 5 — Zero-Token QA Wave, Performance Parity & Quality Gate (Completed):**
  - Full automated suite PASS (`pnpm typecheck`, `pnpm lint`, `pnpm test` 11 files / 41 tests including boundary & ThemeProvider suites, `pnpm build` 12/12 static routes).
  - Zero-barrel-leak subpath optimizations for lazy-loaded overlays.
  - Craftrig Playwright QA PASS across `/` and all 5 `/projects/*` routes: 78/78 responsive (13 viewports, CLS 0), 24/24 dual-theme visual & axe a11y (0 violations), 28/28 `/` interactions, 13/13 `/projects/buildflow-erp` interactions.
  - Lighthouse mobile 3-run median improved over baseline on both `/` (Score 76 vs 72, TBT 524 ms vs 707 ms, CLS 0.0000) and `/projects/buildflow-erp` (Score 92 vs 87, TBT 54 ms vs 244 ms, First Load JS 222.6 KB gz vs 223.1 KB gz, CLS 0.0000).
  - All 9 Craftrig quality checkpoints passed and `craftrig_evaluate_quality_gate` approved.
