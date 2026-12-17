import type { AdditionalProject, FeaturedProject } from "@/domain/portfolio";

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "hybrid-rag-thesis",
    index: "01",
    title: "Hybrid Retrieval Academic Chatbot",
    subtitle: "Undergraduate Thesis · Weighted RRF RAG Engine",
    category: "AI & RAG",
    year: "2026",
    image: "/images/redesign/proj-hybrid-rag.jpg",
    featuredTag: "91.67% Recall · 26× Cache Speedup",
    summary:
      "Academic assistant PWA pairing semantic vector search with BM25 keyword reranking and Redis caching so students get cited answers in under a second.",
    problem:
      "Dense semantic search alone frequently missed exact course codes and academic policy clauses, while uncached LLM calls took ~18.3 seconds per answer.",
    solution:
      "Built an n8n hybrid retrieval pipeline pulling top-50 semantic chunks from Supabase pgvector, reranking with BM25 via weighted Reciprocal Rank Fusion (wRRF) for Cohere Aya 32B, backed by Redis caching and a Next.js 16 PWA with voice input.",
    engineeringDecisions: [
      "Benchmarked 3 retrieval setups on real university documents: raised Recall from 75% to 91.67% and MRR from 0.71 to 1.00 using wRRF.",
      "Added Redis response caching + session memory, cutting median latency from 18.3s down to 694ms (~26× faster).",
      "Shipped a mobile-ready Next.js 16 PWA with Supabase chat history, speech-to-text input, and guided onboarding.",
    ],
    metrics: [
      { label: "Recall", value: "91.67%", detail: "up from 75.0%" },
      { label: "MRR Score", value: "1.00", detail: "up from 0.71" },
      { label: "Cached Latency", value: "694ms", detail: "26× vs 18.3s" },
    ],
    tech: ["Next.js 16", "Supabase pgvector", "BM25 + wRRF", "Redis", "n8n", "Cohere Aya 32B"],
    links: [
      { label: "Live Demo", href: "https://ai-smartchat.vercel.app/", kind: "live" },
      {
        label: "GitHub",
        href: "https://github.com/vickyymosafan/FullStack_ai-smartchat",
        kind: "github",
      },
    ],
    architecture: [
      { id: "ui", label: "Next.js 16 PWA", sublabel: "Voice + History", layer: "client" },
      { id: "ret", label: "pgvector + BM25", sublabel: "Top-50 to wRRF", layer: "data" },
      { id: "llm", label: "Cohere Aya 32B", sublabel: "Top-5 Context", layer: "ai" },
      { id: "cache", label: "Redis Cache", sublabel: "694ms Fast Path", layer: "orchestration" },
    ],
  },
  {
    id: "beyond-rag",
    index: "02",
    title: "Beyond RAG: Agentic Search Platform",
    subtitle: "Multi-Hop Retrieval & Self-Critic Verification",
    category: "AI & RAG",
    year: "2026",
    image: "/images/redesign/proj-beyond-rag.jpg",
    featuredTag: "Self-Critic Loop · 4-LLM Fallback",
    summary:
      "Edge-deployed AI document engine that breaks complex questions into sub-queries, checks its own citations, and fails over across 4 LLM providers automatically.",
    problem:
      "Single-pass RAG chatbots struggle with multi-step analytical questions and break silently whenever one LLM API hits rate limits.",
    solution:
      "Engineered an edge API on Cloudflare Workers + Hono with Neon PostgreSQL, multi-provider LLM fallback (Gemini, Groq, Cohere, OpenRouter), admin PDF/DOCX ingestion, and a citation-aware Next.js chat interface.",
    engineeringDecisions: [
      "Built query rewriting, multi-hop decomposition, reranking, and a self-critic loop that flags and repairs ungrounded claims.",
      "Wired automatic 4-provider failover (Gemini, Groq, Cohere, then OpenRouter) with edge rate limiting and response caching.",
      "Delivered virtualized chat history, inline citations, Markdown/LaTeX math rendering, and PDF/DOCX upload workflows.",
    ],
    metrics: [
      { label: "Runtime", value: "Edge", detail: "Cloudflare Workers" },
      { label: "LLM Providers", value: "4×", detail: "Automatic fallback" },
      { label: "Ingestion", value: "PDF/DOCX", detail: "Admin pipeline" },
    ],
    tech: ["Cloudflare Workers", "Hono", "Neon Postgres", "Next.js", "Multi-LLM", "LaTeX"],
    links: [
      {
        label: "Backend Repo",
        href: "https://github.com/vickyymosafan/BE_Beyond-RAG-Artificial-Super-Intelligence",
        kind: "github",
      },
      {
        label: "Frontend Repo",
        href: "https://github.com/vickyymosafan/FE_Beyond-RAG-Artificial-Super-Intelligence",
        kind: "github",
      },
    ],
    architecture: [
      { id: "chat", label: "Next.js Chat UI", sublabel: "Citations + LaTeX", layer: "client" },
      { id: "edge", label: "Hono @ Workers", sublabel: "Rewrite + Multi-Hop", layer: "orchestration" },
      { id: "critic", label: "Self-Critic Loop", sublabel: "Grounding Check", layer: "ai" },
      { id: "neon", label: "Neon Postgres", sublabel: "4-LLM Fallback", layer: "data" },
    ],
  },
  {
    id: "mcp-craftrig",
    index: "03",
    title: "Craftrig MCP Governance Rig",
    subtitle: "vickyymosafan/mcp-craftrig · Autonomous Multi-Agent Rig",
    category: "MCP & Agentic",
    year: "2026",
    image: "/images/redesign/proj-mcp-craftrig.jpg",
    featuredTag: "MCP SDK v2 · 40 Tools · 88/88 Tests",
    summary:
      "Open-source Strict TypeScript MCP server built as a deterministic control, state, and verification layer—zero hidden LLMs and zero vector/RRF RAG—keeping Antigravity, Claude Code, Cursor, VS Code Copilot, and Windsurf aligned via multi-phase DAG autopilot, SHA-256 file locks, and zero-token Playwright QA.",
    problem:
      "Autonomous coding agents often drift off-spec, overwrite each other's files across case-insensitive OS paths, cause IDE save conflicts, or claim UI checks passed without ever inspecting a live browser.",
    solution:
      "Built Craftrig MCP (Strict TypeScript, MCP SDK v2, Node >= 22.12, 40 tools, 21 portable Agent Skills, 88/88 passing tests) combining Blueprint Architect interviews, Kahn critical-path DAG autopilot, case-insensitive SHA-256 file locks, zero-token 13-viewport Playwright/axe/WebGL QA, and anti-gaming quality gates.",
    engineeringDecisions: [
      "Deterministic control layer (no hidden LLMs, no vector/RRF RAG): rule/regex SkillRouter + Kahn's algorithm + reverse topological DP compile all blueprint phases into compact <= 2500-token task packets.",
      "Zero-conflict file I/O: per-path AsyncMutex serialized atomic writer, Windows EPERM/EBUSY retry, case-insensitive ownership locks, SHA-256 baselines, and mandatory fileSyncAudit stale-tab protection.",
      "Zero-token deterministic QA runs first (13-viewport Playwright, dual-theme @axe-core/playwright, WebGL guard) before QA subagents; anti-gaming gates emit Conventional Commits 1.0.0 with noPush: true.",
    ],
    metrics: [
      { label: "MCP Surface", value: "40 Tools", detail: "SDK v2 · 6 tool groups" },
      { label: "Test Suite", value: "88/88", detail: "Strict TypeScript PASS" },
      { label: "QA Matrix", value: "13 VPs", detail: "Zero-token Playwright" },
    ],
    tech: ["TypeScript", "MCP SDK v2", "Playwright + Axe", "node:sqlite WAL", "Kahn DAG", "Node 22"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/vickyymosafan/mcp-craftrig",
        kind: "github",
      },
      {
        label: "Visual QA MCP",
        href: "https://github.com/vickyymosafan/mcp_threejs-visual-qa",
        kind: "github",
      },
    ],
    architecture: [
      { id: "agent", label: "5 MCP Hosts", sublabel: "Antigravity · Claude · Cursor", layer: "ai" },
      { id: "dag", label: "Blueprint + Kahn DAG", sublabel: "40 Tools · 21 Skills", layer: "orchestration" },
      { id: "qa", label: "Zero-Token QA", sublabel: "13-VP · Axe · WebGL", layer: "client" },
      { id: "gate", label: "Anti-Gaming Gate", sublabel: "fileSyncAudit · noPush", layer: "data" },
    ],
  },
  {
    id: "buildflow-erp",
    index: "04",
    title: "BuildFlow Construction ERP",
    subtitle: "vickyymosafan/fullstack_buildflow-erp · 12-Module Platform",
    category: "Enterprise ERP",
    year: "2026",
    image: "/images/redesign/proj-buildflow-erp.jpg",
    featuredTag: "12 Vertical Slices · Outbox Pattern",
    summary:
      "Modular monolith ERP tailored for mid-size contractors (50–300 staff) unifying BOQ cost baselines, 3-way procurement, warehouse stock, and double-entry accounting.",
    problem:
      "Construction firms lose visibility when field logs, BOQ budgets, purchase orders, and ledgers live in disconnected spreadsheets.",
    solution:
      "Architected a 12-module Next.js 15 + NestJS CQRS modular monolith backed by PostgreSQL 16, Prisma/Drizzle, Redis 7 + BullMQ transactional outbox queues, S3/R2 document vaults, and offline PWA daily site reporting.",
    engineeringDecisions: [
      "Separated 12 vertical slices: Multi-Tenant RBAC, CRM, Project WBS, BOQ/RAB Costing, 3-Way Procurement, Stock Ledger, Double-Entry GL, HR Timesheets, Offline Site Ops, Docs, QC/HSE Safety, and Executive BI.",
      "Used Redis 7 + BullMQ transactional outbox queues for reliable event propagation across procurement, stock, and accounting.",
      "Locked full architecture contracts up front: ERD, OpenAPI spec, module boundaries, and RBAC security matrix.",
    ],
    metrics: [
      { label: "Domain Modules", value: "12", detail: "Vertical Slices" },
      { label: "Procurement", value: "3-Way", detail: "PO · GR · Invoice" },
      { label: "Async Engine", value: "Outbox", detail: "Redis 7 + BullMQ" },
    ],
    tech: ["Next.js 15", "NestJS CQRS", "PostgreSQL 16", "Redis + BullMQ", "Prisma", "Turborepo"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/vickyymosafan/fullstack_buildflow-erp",
        kind: "github",
      },
    ],
    architecture: [
      { id: "web", label: "Next.js 15 + shadcn", sublabel: "12 Modules + PWA", layer: "client" },
      { id: "api", label: "NestJS CQRS API", sublabel: "OpenAPI + RBAC", layer: "orchestration" },
      { id: "queue", label: "BullMQ Outbox", sublabel: "Redis 7 Events", layer: "ai" },
      { id: "db", label: "PostgreSQL 16 + S3", sublabel: "Double-Entry Ledger", layer: "data" },
    ],
  },
  {
    id: "arven-ecommerce",
    index: "05",
    title: "Arven Luxury E-Commerce",
    subtitle: "D2C Fashion Storefront & Atomic Checkout Engine",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-arven-ecommerce.jpg",
    featuredTag: "Atomic Inventory · Midtrans Webhooks",
    summary:
      "End-to-end luxury D2C fashion platform engineered with atomic inventory locks and idempotent Midtrans payment processing to survive high-traffic drops.",
    problem:
      "Limited luxury product releases risk overselling during concurrent checkouts and duplicate order states when payment webhooks retry.",
    solution:
      "Built a pnpm + Turborepo monorepo combining a Next.js storefront & admin dashboard, NestJS commerce API, PostgreSQL + Prisma, Redis/BullMQ queues, Midtrans adapter, and RBAC security controls.",
    engineeringDecisions: [
      "Implemented atomic stock reservation windows so concurrent checkouts can never oversell limited SKU inventory.",
      "Added idempotency keys on Midtrans webhooks paired with a transactional outbox for dependable order fulfillment.",
      "Documented complete business & technical PRDs, RBAC policies, and CI pipelines across the monorepo.",
    ],
    metrics: [
      { label: "Checkout Safety", value: "Atomic", detail: "Stock reservation" },
      { label: "Payments", value: "Midtrans", detail: "Idempotent webhook" },
      { label: "Monorepo", value: "Turbo", detail: "Storefront + Admin" },
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis / BullMQ", "Midtrans"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/vickyymosafan/arven-ecommerce",
        kind: "github",
      },
    ],
    architecture: [
      { id: "store", label: "Next.js Storefront", sublabel: "Catalog + Admin", layer: "client" },
      { id: "nest", label: "NestJS Commerce", sublabel: "Atomic Stock Lock", layer: "orchestration" },
      { id: "pay", label: "Midtrans Adapter", sublabel: "Idempotent Hooks", layer: "ai" },
      { id: "pg", label: "Prisma + BullMQ", sublabel: "Transactional Outbox", layer: "data" },
    ],
  },
  {
    id: "digital-posyandu",
    index: "06",
    title: "Digital Posyandu Healthcare PWA",
    subtitle: "Offline-First Elderly Health Monitoring · UM Jember",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-digital-posyandu.jpg",
    featuredTag: "Offline-First PWA · Tested REST API",
    summary:
      "Community health web app enabling Posyandu cadres to record elderly biometrics offline with automatic clinical risk classification and trend dashboards.",
    problem:
      "Community health cadres frequently work in areas with unreliable mobile signal while classifying blood pressure, glucose, and cholesterol by hand on paper.",
    solution:
      "Delivered a Next.js + Dexie IndexedDB offline-first PWA with Recharts trend visualizations connected to a hardened Express.js + TypeScript + Prisma + PostgreSQL REST API.",
    engineeringDecisions: [
      "Hardened backend with httpOnly cookie JWT auth, Admin/Petugas RBAC, Zod schema validation, and request rate limiting.",
      "Covered critical API endpoints with automated Jest and Supertest integration tests.",
      "Built Dexie IndexedDB local caching so checkups keep working offline and sync smoothly once reconnected.",
    ],
    metrics: [
      { label: "Biometrics", value: "5+", detail: "Auto-classification" },
      { label: "Offline Sync", value: "Dexie", detail: "IndexedDB PWA" },
      { label: "API QA", value: "Jest", detail: "+ Supertest + Zod" },
    ],
    tech: ["Next.js", "Express.js", "TypeScript", "Prisma", "PostgreSQL", "Dexie PWA"],
    links: [
      {
        label: "Live Demo",
        href: "https://fe-posyandu-digital.vercel.app/",
        kind: "live",
      },
      {
        label: "Frontend",
        href: "https://github.com/vickyymosafan/fe_posyandu-digital",
        kind: "github",
      },
      {
        label: "Backend",
        href: "https://github.com/vickyymosafan/be_posyandu-digital",
        kind: "github",
      },
    ],
    architecture: [
      { id: "pwa", label: "Next.js + Dexie", sublabel: "Offline-First PWA", layer: "client" },
      { id: "rest", label: "Express + TS API", sublabel: "Zod + Rate Limit", layer: "orchestration" },
      { id: "auth", label: "httpOnly JWT", sublabel: "Admin / Petugas", layer: "ai" },
      { id: "db", label: "Prisma + Postgres", sublabel: "Jest/Supertest QA", layer: "data" },
    ],
  },
  {
    id: "destino-copytrade",
    index: "07",
    title: "Destino Copytrade Portal",
    subtitle: "Financial Transparency Platform & Risk Simulator",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-destino-copytrade.jpg",
    featuredTag: "Next.js 16 · Live Feeds & Risk Calc",
    summary:
      "5-page client portal for a TMGM copytrading partner delivering live market tickers, verified Myfxbook performance tables, and an interactive lot-sizing calculator.",
    problem:
      "Investors needed clear, verifiable historical PnL reporting and risk simulation that stays online even when third-party market APIs lag.",
    solution:
      "Shipped 5 responsive pages (Home, Strategies, Performance Ledger, Risk Calculator, Testimonials) in Next.js 16, React 19, and Tailwind CSS 4 backed by resilient API routes with deterministic fallbacks.",
    engineeringDecisions: [
      "Engineered Next.js API routes for live market tickers and Myfxbook feeds with automatic fallback snapshots for 100% availability.",
      "Built an interactive risk & multiplier calculator giving instant drawdown and lot-sizing estimates.",
      "Structured mobile-friendly financial ledger tables and smooth transitions across all 5 routes.",
    ],
    metrics: [
      { label: "Routes", value: "5", detail: "Thematic pages" },
      { label: "Data Feed", value: "Live", detail: "Myfxbook + fallback" },
      { label: "Stack", value: "Next 16", detail: "React 19 + TW 4" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "API Routes", "Myfxbook"],
    links: [
      {
        label: "Live Website",
        href: "https://destinocopytrade.com/",
        kind: "live",
      },
    ],
    architecture: [
      { id: "pages", label: "5 Thematic Pages", sublabel: "Responsive Portal", layer: "client" },
      { id: "calc", label: "Risk Calculator", sublabel: "Multiplier Engine", layer: "ai" },
      { id: "api", label: "Next.js Routes", sublabel: "Ticker + Myfxbook", layer: "orchestration" },
      { id: "fb", label: "Fallback Dataset", sublabel: "Zero-Downtime UI", layer: "data" },
    ],
  },
  {
    id: "nexapip-marketplace",
    index: "08",
    title: "NexaPip Marketplace",
    subtitle: "vickyymosafan/nexapip-marketplace · MT5 Expert Advisor Store",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-nexapip-marketplace.jpg",
    featuredTag: "Lifetime IDR · SHA-256 .ex5 Vault",
    summary:
      "Full-stack Indonesian MetaTrader 5 Expert Advisor marketplace built with Next.js 16, Prisma 7, and PostgreSQL, pairing one-time lifetime IDR checkout via Mayar with a SHA-256 verified .ex5 vault.",
    problem:
      "Indonesian traders buy EAs through scattered chats and rental schemes, with no trusted way to pay in Rupiah, verify the binary, or re-download purchases later.",
    solution:
      "Built a Next.js 16 + Prisma 7 + PostgreSQL storefront with Mayar IDR checkout (QRIS, e-wallet, virtual account), a validated .ex5 binary vault, a permanent buyer library, and an admin studio for catalog and version updates.",
    engineeringDecisions: [
      "Stored .ex5 files outside public/ and validated extension, binary header, size limit, and SHA-256 checksum, rejecting .ex4 and .mq5 uploads.",
      "Split the codebase into domain, application, infrastructure, and app layers so pricing, checkout, and library logic stay testable without the framework.",
      "Secured access with HTTP-only sessions, scrypt password hashing, and a route-guard proxy, and added an admin studio to publish new EA versions straight to buyers' libraries.",
    ],
    metrics: [
      { label: "License", value: "Lifetime", detail: "One-time IDR price" },
      { label: "Binary Check", value: "SHA-256", detail: ".ex5 only vault" },
      { label: "Payments", value: "Mayar", detail: "QRIS · E-Wallet · VA" },
    ],
    tech: ["Next.js 16", "React 19", "Prisma 7", "PostgreSQL", "Zod", "Tailwind CSS 4"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/vickyymosafan/nexapip-marketplace",
        kind: "github",
      },
    ],
    architecture: [
      { id: "app", label: "Next.js 16 App Router", sublabel: "Store + Library", layer: "client" },
      { id: "usecase", label: "Use-Case Layer", sublabel: "Checkout + Catalog", layer: "orchestration" },
      { id: "mayar", label: "Mayar Payments", sublabel: "IDR Verification", layer: "ai" },
      { id: "vault", label: "PostgreSQL + .ex5 Vault", sublabel: "SHA-256 Checksums", layer: "data" },
    ],
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    name: "SIM Architect & Company Site",
    fileCode: "SIM-ARCH.php",
    category: "Full-Stack",
    tags: ["Full-Stack", "PHP MVC"],
    image: "/images/redesign/icon-architecture-building.jpg",
    focus: "3-role architecture project & RAB management platform with custom PHP MVC, MySQL, and automated Railway CI/CD.",
    href: "https://github.com/vickyymosafan/antosa-architect",
    featured: true,
  },
  {
    name: "MQL5 Algorithmic Trading Suite",
    fileCode: "MQL5-SUITE.mq5",
    category: "Trading & Data",
    tags: ["Trading & Data", "11 Products · 5.0 Rating"],
    image: "/images/redesign/proj-destino-copytrade.jpg",
    focus: "11 published MetaTrader 5 products (2 Expert Advisors, 9 custom indicators) earning a 5.0 global trader rating.",
    href: "https://www.mql5.com/en/users/vickymosafan",
  },
  {
    name: "POS API for PT IndoAugust",
    fileCode: "POS-API.ts",
    category: "Full-Stack",
    tags: ["Backend", "REST API"],
    image: "/images/redesign/icon-pos-terminal.jpg",
    focus: "Retail point-of-sale backend API managing product catalogs, stock updates, and transactional sales services.",
    href: "https://github.com/vickyymosafan",
  },
  {
    name: "CommOS & Sistem Pemerintahan",
    fileCode: "COMM-OS.sys",
    category: "Full-Stack",
    tags: ["Community", "Web App"],
    image: "/images/redesign/icon-civic-platform.jpg",
    focus: "Community operations and public administration web tools focused on structured data workflows.",
    href: "https://github.com/vickyymosafan",
  },
  {
    name: "Ngopi Jember & Analytical XAUUSD",
    fileCode: "XAUUSD-LAB.py",
    category: "Trading & Data",
    tags: ["Analytics", "Discovery"],
    image: "/images/redesign/icon-coffee-analytics.jpg",
    focus: "Local specialty coffee discovery platform alongside quantitative XAUUSD gold market analytics tooling.",
    href: "https://github.com/vickyymosafan",
  },
  {
    name: "Utilities & Desktop / CLI Apps",
    fileCode: "DEV-UTILS.cli",
    category: "Utilities",
    tags: ["Desktop", "Automation"],
    image: "/images/redesign/icon-mobile-kotlin.jpg",
    focus: "Everyday productivity tools: Instagram Unfollower Checker, Windows Alarm App, Playlist Downloader & Image Converter.",
    href: "https://github.com/vickyymosafan",
  },
];
