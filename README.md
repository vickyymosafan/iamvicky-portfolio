# M. Vicky Mosafan — Engineering Portfolio

Interactive engineering portfolio and deep-dive technical case study platform for **M. Vicky Mosafan** (*Full-Stack Web Developer & AI-Augmented Engineer*), live at [vickylabs.vercel.app](https://vickylabs.vercel.app).

Built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript 5**, **Tailwind CSS 4**, **Framer Motion (`LazyMotion`/`domAnimation`)**, **GSAP** (preloader and workflow observatory), and **Lenis**, structured around **Clean Architecture** boundaries and **Vitest** automated guardrails.

---

## Highlights & Routes

- **`/` (Portfolio Landing):** editorial storytelling flow covering the portal preloader, Hero, Story chapters, Flagship Work Horizontal Showcase + Filterable Engineering Archive, AI-Augmented Engineering Workflow (six inspectable stages), Experience Timeline, Tech Stack & Credentials (filterable skill matrix + certification filter), About, Contact Footer, `Ctrl+K` Command Palette, and quick-inspect Project Case Study Dialog.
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
| Motion & Scroll | `framer-motion` `12` (`LazyMotion` + `domAnimation`), `gsap` `3.15` (preloader + workflow observatory), `lenis` `1.3` |
| Icons & Fonts | `lucide-react`, `next/font/google` variable fonts (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) |
| Server Guardrails & Testing | `server-only`, `vitest` `5`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `eslint-config-next` |

---

## Architecture Overview

The repository follows **Clean Architecture** with automated Vitest boundary enforcement (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full dependency matrix and RSC/Client Island contract):

```text
transparent-portfolio/
├── docs/
│   └── ARCHITECTURE.md          # Layer rules, RSC boundaries & testing strategy
├── public/
│   └── images/                  # WebP-optimized project & case study assets
├── src/
│   ├── domain/                  # Pure TypeScript (0 React/Next/Framer/DOM imports)
│   │   ├── portfolio/           # Entities, filter constants & pure selectors
│   │   ├── case-study/          # Case study types, canonical slugs & circular navigation
│   │   ├── theme/               # Single source of truth for theme storage & head bootstrap
│   │   └── architecture-boundary.test.ts
│   ├── content/                 # Static content repositories (case-studies/* are server-only)
│   │   ├── case-studies/        # buildflow, arven, nexapip, craftrig, beyond-rag
│   │   └── {profile,projects,workflow,experiences,credentials,home}.ts
│   ├── shared/
│   │   ├── lib/                 # cn() utility + unit tests
│   │   ├── hooks/               # useDesktopFinePointer, useNativeDialog, useClipboard, useNearViewport, useScrollSpy
│   │   ├── motion/              # tokens, reveals, scroll-drivers, backdrop-parallax, ripple, spotlight, marquee, typewriter
│   │   ├── providers/           # ThemeProvider, SmoothScrollProvider, PortfolioInteractionsContext
│   │   └── ui/                  # BrandLogo & server-only backdrops/*
│   ├── features/                # Vertical feature slices
│   │   ├── case-study/          # Page, interactive tabs/stepper, architecture diagram, dialog & 5 product mockups/
│   │   ├── work/                # FeaturedShowcase, DesktopRunwayDriver, ArchiveVault & cards
│   │   ├── preloader/           # Portal entry gate, asset preload manifest & GSAP camera push
│   │   └── {navigation,hero,workflow,experience,stack-credentials,contact}/
│   └── app/                     # Thin Next.js App Router (/, /projects/[slug], layout, PortfolioInteractions, globals.css)
├── vitest.config.mts            # Vitest + vite-tsconfig-paths + React + jsdom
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

## AI-Assisted Development Workflow

Section `#workflow` (`src/content/workflow.ts` + `src/features/workflow/AiWorkflowSection.tsx`) membedah enam tahap workflow yang benar-benar dipakai di repo ini:

1. **Riset, spec, dan rencana** — `brainstorming` + `writing-plans` mengunci spec di `docs/superpowers/specs/` dan rencana ber-kriteria bukti di `docs/superpowers/plans/`; research gate bertingkat (Tier 0 tanpa riset, Tier 1 Context7, Tier 2 Context7 -> Google Mode AI -> Gemini web).
2. **Blueprint dan DAG** — Craftrig MCP (39 tools, 125/125 tes) mengompilasi REQ-ID + DAG Kahn dan menjalankan autopilot paralel; `browse-plus task_graph` menjaga eksekusi.
3. **Desain dan motion** — MotionCraft memutuskan arketipe, token OKLCH, dan kontrak motion 60fps; aset Nano Banana 3 dieksekusi di Gemini web.
4. **Subagent paralel** — orchestrator `fullstack` satu-satunya pemegang MCP/browser; 10 subagent mengerjakan potongan kecil lewat relay request (`#RESEARCH_REQUEST`, `#MOTIONCRAFT_REQUEST`, `#VISION_REQUEST`, `#BROWSE_REQUEST`, `#GEMINI_REQUEST`) dan file lock SHA-256.
5. **QA browser** — Chrome agent (`browse`) untuk snapshot/screenshot/console/network di 9 viewport, loop super-agentic `browse-plus` (24 tools: `memory_ledger`, `task_graph`, `diagnose`, `evidence_gate`, `dom_audit`, `har_summarize`, `png_diff`, `perf_report`), plus QA Playwright zero-token 13 viewport dual-tema.
6. **Quality gate dan rilis** — `verification-before-completion` menuntut output nyata (`typecheck`, `lint`, `test`, `build`), quality gate anti-gaming + `fileSyncAudit`, Conventional Commits 1.0.0 (`noPush: true`), push oleh manusia.

Detail lengkap (tabel MCP stack, command `/asi-*`, artefak bukti, verifikasi lokal) ada di [docs/AI-WORKFLOW.md](docs/AI-WORKFLOW.md).

---

## Quality Governance

This project uses **Craftrig MCP** for dependency-aware execution planning, file-sync locking, evidence recording, and zero-token Playwright QA across 13 responsive viewports (dark & light modes), paired with **browse** + **browse-plus** for Chrome-driven audits and evidence gating, and **MotionCraft** for design/motion decisions on public-facing surfaces.

---

## Contact

- **Portfolio:** [vickylabs.vercel.app](https://vickylabs.vercel.app)
- **GitHub:** [github.com/vickyymosafan](https://github.com/vickyymosafan)
- **LinkedIn:** [linkedin.com/in/vickymosafan](https://linkedin.com/in/vickymosafan)
- **Email:** mvickymosafan@gmail.com
