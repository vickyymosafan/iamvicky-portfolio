# M. Vicky Mosafan — Engineering Portfolio

Interactive engineering portfolio and deep-dive technical case study platform for **M. Vicky Mosafan** (*Full-Stack Web Developer & AI-Augmented Engineer*), live at [vickylabs.vercel.app](https://vickylabs.vercel.app).

Built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript 5**, **Tailwind CSS 4**, **Framer Motion (`LazyMotion`/`domAnimation`)**, **GSAP** (lazy-loaded explainer theater), and **Lenis**, structured around **Clean Architecture** boundaries and **Vitest** automated guardrails.

---

## Highlights & Routes

- **`/` (Portfolio Landing):** 6-chapter editorial storytelling flow covering Hero, Flagship Work Horizontal Showcase + Filterable Engineering Archive, AI-Augmented Engineering Workflow (Craftrig MCP live console), Experience Timeline, Tech Stack & Credentials (with filterable skill matrix and lazy-loaded BangMotion Explainer Theater), Contact Footer, `Ctrl+K` Command Palette, and quick-inspect Project Case Study Dialog.
- **`/projects/[slug]` (5 Statically Generated Technical Case Studies):**
  - [`/projects/buildflow-erp`](https://vickylabs.vercel.app/projects/buildflow-erp) — BuildFlow Construction ERP (12 core slices + 21 enterprise extensions)
  - [`/projects/arven-ecommerce`](https://vickylabs.vercel.app/projects/arven-ecommerce) — Arven Luxury E-Commerce & 3D Outfit Studio
  - [`/projects/nexapip-marketplace`](https://vickylabs.vercel.app/projects/nexapip-marketplace) — NexaPip MT5 Marketplace & License Vault
  - [`/projects/mcp-craftrig`](https://vickylabs.vercel.app/projects/mcp-craftrig) — Craftrig MCP Orchestration & Governance Engine
  - [`/projects/beyond-rag`](https://vickylabs.vercel.app/projects/beyond-rag) — Beyond-RAG Hybrid Retrieval Academic Chatbot

---

## Tech Stack

| Category | Stack |
| --- | --- |
| Framework & Runtime | Next.js `16.1.6` (App Router, Turbopack, RSC-first), React `19.2.3`, Node.js `>=22` |
| Language & Styling | TypeScript `5` (`strict: true`), Tailwind CSS `4`, `clsx`, `tailwind-merge` |
| Motion & Scroll | `framer-motion` `12` (`LazyMotion` + `domAnimation`), `gsap` `3.15` (lazy explainer), `lenis` `1.3` |
| Icons & Fonts | `lucide-react`, `next/font/google` variable fonts (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) |
| Server Guardrails & Testing | `server-only`, `vitest` `5`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `eslint-config-next` |

---

## Architecture Overview

The repository is undergoing a structured, phase-gated Clean Architecture refactoring (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full dependency matrix, RSC/Client Island rules, and Phase 1–5 roadmap):

```text
transparent-portfolio/
├── docs/
│   └── ARCHITECTURE.md        # Layer rules, RSC boundaries, Phase 1–5 roadmap
├── public/
│   └── images/                # WebP-optimized project & case study assets
├── src/
│   ├── domain/                # Pure TypeScript (0 React/Next/Framer/DOM imports)
│   │   ├── portfolio/         # Entities, filter constants & pure selectors
│   │   ├── case-study/        # Case study types, canonical slugs & circular navigation
│   │   ├── theme/             # Single source of truth for theme storage & head bootstrap
│   │   └── architecture-boundary.test.ts
│   ├── shared/
│   │   └── lib/               # cn() class-merging utility + unit tests
│   ├── app/                   # Next.js App Router (/, /projects/[slug], layout, globals.css)
│   ├── components/            # Providers, motion primitives, navigation, sections, case-study & UI
│   └── data/                  # Portfolio & case study datasets (re-exporting @/domain types)
├── vitest.config.mts          # Vitest + vite-tsconfig-paths + React + jsdom
└── package.json
```

---

## Design System (Dual WCAG AA/AAA Theme)

Defined in [`src/app/globals.css`](src/app/globals.css) with zero-FOUC theme initialization powered by `buildThemeInitScript()` from [`src/domain/theme`](src/domain/theme/theme.ts):

| Token | Obsidian Dark (Default) | Warm Ivory Paper (`[data-theme="light"]`) |
| --- | --- | --- |
| `--bg` | `#07090e` | `#f8f6f0` |
| `--surface` | `#0e121b` | `#ffffff` |
| `--surface-elevated` | `#151b27` | `#efece3` |
| `--ink` | `#f5f6f8` | `#0e131b` |
| `--primary` | `#f5a623` (Electric Amber-Gold) | `#9a3412` (Deep Burnished Amber-Bronze) |
| `--accent` | `#38bdf8` (Glacier Blue) | `#0369a1` (Deep Cobalt Blue) |

---

## Quick Start

### Prerequisites

- **Node.js 22+** (matching `@types/node@^22` and Vitest 5)
- **npm** (lockfile: `package-lock.json`) or **pnpm** for running project scripts

### Setup & Local Development

```bash
# 1. Clone repository
git clone https://github.com/vickyymosafan/iamvicky-portfolio.git
cd iamvicky-portfolio

# 2. Install dependencies
npm install

# 3. Start local dev server (http://localhost:3000)
pnpm dev
```

---

## Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev | `pnpm dev` | Start Next.js 16 Turbopack development server |
| Typecheck | `pnpm typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| Lint | `pnpm lint` | Run ESLint (`eslint-config-next/core-web-vitals` + TypeScript) |
| Test | `pnpm test` | Run Vitest unit & architecture boundary tests (`vitest run`) |
| Build | `pnpm build` | Build production bundle & statically generate `/` and `/projects/[slug]` |
| Start | `pnpm start` | Serve production build locally |

---

## Quality Governance

This project uses **Craftrig MCP** for dependency-aware execution planning, file-sync locking, evidence recording, and zero-token Playwright QA across 13 responsive viewports (dark & light modes).

---

## Contact

- **Portfolio:** [vickylabs.vercel.app](https://vickylabs.vercel.app)
- **GitHub:** [github.com/vickyymosafan](https://github.com/vickyymosafan)
- **LinkedIn:** [linkedin.com/in/vickymosafan](https://linkedin.com/in/vickymosafan)
- **Email:** mvickymosafan@gmail.com
