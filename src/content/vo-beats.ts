import type { VoBeat } from "@/domain/portfolio";

export const EXPLAINER_TOTAL_DURATION = 97.59;

export const VO_BEATS: readonly VoBeat[] = [
  {
    id: "hook",
    start: 0.1,
    end: 7.76,
    label: "01 // AI-Augmented Core",
    text: "Beyond raw chat prompting lies AI-Augmented Engineering: deterministic architecture, accelerated by autonomous coding agents.",
  },
  {
    id: "prd-skills",
    start: 7.76,
    end: 23.672,
    label: "02 // Blueprint PRDs · BuildFlow · 21 Skills",
    text: "Every system starts with Blueprint Architect PRDs — scanning repository context, linting contradictions, and locking relational ERDs, OpenAPI contracts, and BuildFlow ERP's twelve domain modules — routed across twenty-one portable Agent Skills.",
  },
  {
    id: "agents-mcp",
    start: 23.672,
    end: 40.12,
    label: "03 // 5 MCP Hosts · Craftrig Control Layer",
    text: "Google Antigravity, Claude Code, Cursor, VS Code Copilot, and Windsurf execute in parallel through Craftrig MCP — a deterministic TypeScript control layer with forty tools, zero hidden LLMs, and Kahn critical-path DAG autopilot.",
  },
  {
    id: "file-sync",
    start: 40.12,
    end: 55.856,
    label: "04 // Zero-Conflict File I/O & Sync",
    text: "Before any subagent edits disk, Craftrig enforces zero-conflict file I/O: case-insensitive ownership locks, SHA-256 baseline fingerprints, serialized atomic writes, and stale-tab sync audits — verified by eighty-eight passing tests.",
  },
  {
    id: "fullstack-matrix",
    start: 55.856,
    end: 78.893,
    label: "05 // Full-Stack Production Matrix",
    text: "Production layers span React nineteen, Next.js sixteen, Vue, Tailwind four, and Framer Motion — powered by Node, NestJS, Express, Hono, and Laravel on PostgreSQL, Prisma, Neon, Redis BullMQ outbox queues, and offline Dexie — across TypeScript, Python, PHP, Kotlin, and MQL5.",
  },
  {
    id: "qa-ship",
    start: 78.893,
    end: 97.59,
    label: "06 // Zero-Token 13-VP QA & Gate",
    text: "Autopilot runs zero-token Playwright QA across thirteen viewports in light and dark themes with axe-core and WebGL audits, enforces anti-gaming quality gates, and prepares local Conventional Commits before shipping to Vercel and Cloudflare Workers. Engineered to ship — verified to last.",
  },
] as const;

