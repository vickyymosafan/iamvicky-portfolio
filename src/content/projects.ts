import type { AdditionalProject, FeaturedProject } from "@/domain/portfolio";

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "kora",
    index: "01",
    title: "Kora",
    subtitle: "Pemutar musik Android dengan audio intelligence lokal",
    category: "Mobile",
    discipline: "Mobile",
    access: "local-exploration",
    year: "2026",
    image: "/images/redesign/icon-mobile-kotlin.webp",
    featuredTag: "Kotlin · Compose · Rust Core",
    summary:
      "Aplikasi musik Android native yang memadukan playback, library offline, DSP audio, dan fitur eksplorasi musik dalam satu pengalaman.",
    problem:
      "Pengalaman pemutar musik sering memisahkan discovery, playback, library lokal, dan kontrol audio ke banyak alur yang tidak saling terhubung.",
    solution:
      "Membangun aplikasi Android berbasis Kotlin dan Jetpack Compose dengan Media3 ExoPlayer, Rust Core melalui UniFFI, serta modul playback, discovery, library, DSP, dan integrasi Android.",
    engineeringDecisions: [
      "Menggunakan Media3 ExoPlayer untuk playback audio/video, queue, chapters, dan Picture-in-Picture.",
      "Memisahkan logika inti Rust melalui UniFFI untuk mendukung komponen pemrosesan yang dapat diuji.",
      "Menyatukan Smart DJ lokal, AutoEQ, DSP, offline library, lirik, widget, dan Quick Settings tile dalam struktur modul yang terpisah.",
    ],
    metrics: [
      { label: "Platform", value: "Android", detail: "Kotlin native + Compose" },
      { label: "Playback", value: "Media3", detail: "Audio dan video" },
      { label: "Core", value: "Rust", detail: "Terhubung via UniFFI" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "Media3 ExoPlayer", "Rust", "UniFFI"],
    links: [],
    architecture: [],
  },
  {
    id: "hybrid-rag-thesis",
    index: "02",
    title: "Hybrid Retrieval Academic Chatbot",
    subtitle: "Riset Tinjauan Sejawat Terbit (SEJURNAL 2026) · Weighted RRF RAG",
    category: "AI & RAG",
    year: "2026",
    image: "/images/redesign/proj-hybrid-rag.jpg",
    featuredTag: "SEJURNAL 2026 · 91,67% Recall · 26× Lebih Cepat",
    summary:
      "Academic assistant PWA combining semantic vector search with BM25 keyword reranking and Redis caching so university students receive cited answers in under a second.",
    problem:
      "Dense semantic search alone frequently missed exact course codes and institutional policy clauses, while uncached LLM responses averaged 18.3 seconds per query.",
    solution:
      "Engineered an n8n hybrid retrieval pipeline retrieving top-50 semantic chunks from Supabase pgvector (Google Gemini embeddings), reranking with BM25 via weighted Reciprocal Rank Fusion (wRRF) for Cohere Aya Expanse 32B, backed by Redis caching and a voice-enabled Next.js 16 PWA.",
    engineeringDecisions: [
      "Evaluated 3 retrieval pipelines on university policy corpora: increased Recall from 75.0% to 91.67% and MRR from 0.71 to 1.00 using weighted RRF—published in SEJURNAL (Jul 2026).",
      "Implemented Redis response caching and session memory, cutting median response latency from 18.3s down to 694ms (a 26× speedup).",
      "Delivered an installable Next.js 16 PWA with Supabase conversation history, speech-to-text input, and guided student onboarding.",
    ],
    metrics: [
      { label: "Recall", value: "91,67%", detail: "naik dari 75,0%" },
      { label: "Skor MRR", value: "1,00", detail: "naik dari 0,71" },
      { label: "Latensi Cache", value: "694 ms", detail: "26× vs 18,3 dtk" },
    ],
    tech: ["Next.js 16", "Supabase pgvector", "BM25 + wRRF", "Redis", "n8n", "Cohere Aya 32B"],
    links: [
      { label: "Demo langsung", href: "https://ai-smartchat.vercel.app/", kind: "live" },
      {
        label: "Artikel jurnal",
        href: "https://sejurnal.com/pub/index.php/jikm/article/view/9451",
        kind: "live",
      },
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
    index: "03",
    title: "Beyond RAG: Agentic Search Platform",
    subtitle: "Multi-Hop Retrieval & Self-Critic Verification on Edge",
    category: "AI & RAG",
    year: "2026",
    image: "/images/redesign/proj-beyond-rag.jpg",
    featuredTag: "Self-Critic Loop · 4-LLM Fallback",
    summary:
      "Edge-deployed AI document engine that decomposes complex questions into sub-queries, verifies its own citations, and fails over automatically across 4 LLM providers.",
    problem:
      "Single-pass RAG chatbots break down on multi-step analytical queries and fail silently whenever an upstream LLM API hits rate limits.",
    solution:
      "Built an edge API on Cloudflare Workers + Hono with Neon PostgreSQL, multi-provider LLM failover (Gemini, Groq, Cohere, OpenRouter), automated PDF/DOCX ingestion, and a citation-aware Next.js chat workspace.",
    engineeringDecisions: [
      "Engineered query rewriting, multi-hop decomposition, reranking, and a self-critic verification loop that flags and repairs ungrounded claims.",
      "Configured automatic 4-provider failover (Gemini, Groq, Cohere, and OpenRouter) with Durable Object rate limiting and L1/L2 edge caching.",
      "Delivered virtualized chat history, inline citations, Markdown/LaTeX math rendering, and admin PDF/DOCX ingestion pipelines.",
    ],
    metrics: [
      { label: "Runtime", value: "Edge", detail: "Cloudflare Workers" },
      { label: "Penyedia LLM", value: "4×", detail: "Failover otomatis" },
      { label: "Ingesti", value: "PDF/DOCX", detail: "Pipeline admin" },
    ],
    tech: ["Cloudflare Workers", "Hono", "Neon Postgres", "Next.js", "Multi-LLM", "LaTeX"],
    links: [
      {
        label: "Repo backend",
        href: "https://github.com/vickyymosafan/BE_Beyond-RAG-Artificial-Super-Intelligence",
        kind: "github",
      },
      {
        label: "Repo frontend",
        href: "https://github.com/vickyymosafan/FE_Beyond-RAG-Artificial-Super-Intelligence",
        kind: "github",
      },
    ],
    architecture: [
      { id: "chat", label: "Next.js Chat UI", sublabel: "Citations + LaTeX", layer: "client" },
      { id: "edge", label: "Hono @ Workers", sublabel: "Rewrite + Multi-Hop", layer: "orchestration" },
      { id: "critic", label: "Self-Critic Loop", sublabel: "Grounding Check", layer: "ai" },
      { id: "neon", label: "Neon Postgres", sublabel: "4-LLM Failover", layer: "data" },
    ],
  },
  {
    id: "mcp-craftrig",
    index: "04",
    title: "Craftrig MCP Governance Rig",
    subtitle: "vickyymosafan/mcp-craftrig · Autonomous Multi-Agent Rig",
    category: "MCP & Agentic",
    year: "2026",
    image: "/images/redesign/proj-mcp-craftrig.webp",
    featuredTag: "MCP SDK v2 · 39 Tools · 125/125 Tes",
    summary:
      "Server MCP TypeScript Strict open-source yang jadi lapisan kontrol, state, dan verifikasi deterministik - tanpa LLM tersembunyi - menjaga OpenCode, Claude Code, Cursor, VS Code Copilot, Antigravity, dan Windsurf tetap selaras lewat autopilot DAG Kahn, file lock SHA-256, dan QA Playwright zero-token, sementara keputusan desain didelegasikan ke motioncraft-mcp.",
    problem:
      "Coding agent otonom sering melenceng dari spesifikasi, menimpa file bersama lintas path OS yang beda huruf besar-kecil, memicu konflik save IDE, atau melapor UI check lolos tanpa buka browser sungguhan.",
    solution:
      "Bikin Craftrig MCP (TypeScript Strict, MCP SDK v2, Node >= 22.12, 39 tools, 16 portable Agent Skills, 125/125 tes lulus) yang gabungkan wawancara Blueprint Architect, autopilot DAG Kahn jalur kritis, file lock SHA-256 case-insensitive, QA zero-token 13 viewport Playwright/axe/WebGL, dan quality gate anti-gaming.",
    engineeringDecisions: [
      "Lapisan kontrol deterministik (tanpa LLM tersembunyi, tanpa vector/RRF RAG): SkillRouter berbasis rule, Kahn topological sort, dan reverse DP mengompilasi fase blueprint jadi task packet ringkas <= 2.500 token.",
      "File I/O tanpa konflik: tulisan atomik terserialisasi AsyncMutex per path, retry Windows EPERM/EBUSY, lock kepemilikan case-insensitive, baseline drift SHA-256, dan fileSyncAudit proteksi stale-tab yang wajib.",
      "QA deterministik zero-token jalan dulu (Playwright 13 viewport, dual-theme @axe-core/playwright, WebGL guard) sebelum subagen QA; gate anti-gaming menyusun Conventional Commits 1.0.0 dengan noPush: true.",
    ],
    metrics: [
      { label: "Permukaan MCP", value: "39 Tools", detail: "SDK v2 · 6 grup tool" },
      { label: "Suite Tes", value: "125/125", detail: "Strict TypeScript LULUS" },
      { label: "Matriks QA", value: "13 VP", detail: "Playwright zero-token" },
    ],
    tech: ["TypeScript", "MCP SDK v2", "Playwright + Axe", "SQLite WAL", "Kahn DAG", "Node 22"],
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
      { id: "agent", label: "6 MCP Hosts", sublabel: "OpenCode · Claude · Cursor", layer: "ai" },
      { id: "dag", label: "Blueprint + Kahn DAG", sublabel: "39 Tools · 16 Skills", layer: "orchestration" },
      { id: "qa", label: "Zero-Token QA", sublabel: "13-VP · Axe · WebGL", layer: "client" },
      { id: "gate", label: "Anti-Gaming Gate", sublabel: "fileSyncAudit · noPush", layer: "data" },
    ],
  },
  {
    id: "buildflow-erp",
    index: "05",
    title: "BuildFlow Construction ERP",
    subtitle: "vickyymosafan/fullstack_buildflow-erp · 12-Module Platform",
    category: "Enterprise ERP",
    year: "2026",
    image: "/images/redesign/proj-buildflow-erp.jpg",
    featuredTag: "12 Irisan Vertikal · Outbox Pattern",
    summary:
      "Modular monolith ERP built for mid-size contractors (50–300 staff) unifying Bill of Quantities (BOQ) cost baselines, 3-way procurement matching, warehouse stock ledgers, and double-entry accounting.",
    problem:
      "Construction firms lose margin visibility when field logs, BOQ cost estimates, purchase orders, and financial ledgers remain trapped in disconnected spreadsheets.",
    solution:
      "Architected a 12-module Next.js 15 + NestJS CQRS modular monolith backed by PostgreSQL 16, Prisma/Drizzle, Redis 7 + BullMQ transactional outbox queues, S3/R2 document vaults, and offline PWA daily site reporting.",
    engineeringDecisions: [
      "Isolated 12 vertical slices: Multi-Tenant RBAC, CRM, Project WBS, BOQ Cost Estimation, 3-Way Procurement, Stock Ledger, Double-Entry GL, HR Timesheets, Offline Site Ops, Docs, QC/HSE Safety, and Executive BI.",
      "Implemented Redis 7 + BullMQ transactional outbox queues for reliable cross-module event propagation across procurement, inventory, and accounting.",
      "Locked architectural contracts up front: relational ERD, OpenAPI 3.1 spec, vertical slice boundaries, and RBAC Segregation of Duties matrix.",
    ],
    metrics: [
      { label: "Modul Domain", value: "12", detail: "Irisan vertikal" },
      { label: "Pengadaan", value: "3-Arah", detail: "PO · GR · Invoice" },
      { label: "Mesin Async", value: "Outbox", detail: "Redis 7 + BullMQ" },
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
    index: "06",
    title: "Arven Luxury E-Commerce",
    subtitle: "Storefront Fashion D2C & Mesin Checkout Atomik",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-arven-ecommerce.jpg",
    featuredTag: "Atomic Inventory · Midtrans Webhooks",
    summary:
      "End-to-end luxury D2C fashion platform engineered with atomic inventory reservations and idempotent Midtrans payment webhooks to handle high-concurrency product drops.",
    problem:
      "Limited luxury product launches risk overselling during concurrent checkouts and creating duplicate order transitions when payment webhooks retry.",
    solution:
      "Built a pnpm + Turborepo monorepo combining a Next.js storefront and admin console, NestJS commerce API, PostgreSQL + Prisma, Redis/BullMQ queues, Midtrans adapter, and RBAC security controls.",
    engineeringDecisions: [
      "Engineered atomic stock reservation windows so concurrent checkouts can never oversell scarce SKU inventory.",
      "Added idempotency keys on Midtrans webhooks paired with a transactional outbox for dependable order fulfillment.",
      "Authored complete business and technical PRDs, RBAC security policies, and automated CI checks across the monorepo.",
    ],
    metrics: [
      { label: "Keamanan Checkout", value: "Atomik", detail: "Reservasi stok" },
      { label: "Pembayaran", value: "Midtrans", detail: "Webhook idempoten" },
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
    index: "07",
    title: "Digital Posyandu Healthcare PWA",
    subtitle: "Pemantauan Kesehatan Lansia Offline-First · HAKI Terdaftar (HAKI / DJKI)",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-digital-posyandu.webp",
    featuredTag: "Registered IP (HAKI) · Offline PWA",
    summary:
      "Community healthcare PWA with national registered copyright (HAKI / DJKI) enabling field health officers to log elderly biometrics offline via patient QR IDs with automatic clinical risk classification.",
    problem:
      "Community health officers frequently operate in low-connectivity neighborhoods while manually calculating blood pressure, glucose, uric acid, and cholesterol risks on paper.",
    solution:
      "Delivered a Next.js + Dexie.js IndexedDB offline-first PWA with patient QR scanning and Recharts clinical trend dashboards connected to a hardened Express.js + TypeScript + Prisma + PostgreSQL REST API.",
    engineeringDecisions: [
      "Hardened the backend with httpOnly cookie JWT authentication, Admin & Health Officer RBAC, Zod schema validation, and request rate limiting.",
      "Covered critical clinical and auth API endpoints with automated Jest and Supertest integration test suites.",
      "Implemented Dexie.js IndexedDB local persistence so checkups continue smoothly offline and synchronize reliably once connectivity returns.",
    ],
    metrics: [
      { label: "Status HAKI", value: "HAKI", detail: "Hak cipta terdaftar DJKI" },
      { label: "Sinkron Offline", value: "Dexie", detail: "IndexedDB + QR ID" },
      { label: "QA API", value: "Jest", detail: "+ Supertest + Zod" },
    ],
    tech: ["Next.js", "Express.js", "TypeScript", "Prisma", "PostgreSQL", "Dexie PWA"],
    links: [
      {
        label: "Demo langsung",
        href: "https://posyandu-digital.vercel.app",
        kind: "live",
      },
      {
        label: "Catatan IP (PDKI)",
        href: "https://pdki-indonesia.dgip.go.id/detail/e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        kind: "profile",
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
      { id: "pwa", label: "Next.js + Dexie", sublabel: "Offline PWA + QR", layer: "client" },
      { id: "rest", label: "Express + TS API", sublabel: "Zod + Rate Limit", layer: "orchestration" },
      { id: "auth", label: "httpOnly JWT", sublabel: "Admin & Officer RBAC", layer: "ai" },
      { id: "db", label: "Prisma + Postgres", sublabel: "Jest/Supertest QA", layer: "data" },
    ],
  },
  {
    id: "destino-copytrade",
    index: "08",
    title: "Destino Copytrade Portal",
    subtitle: "Portal Transparansi Keuangan & Simulator Risiko",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-destino-copytrade.webp",
    featuredTag: "Next.js 16 · Live Feeds & Risk Calc",
    summary:
      "Five-page client portal for a TMGM copytrading partner—developed in collaboration with founder Al Fikri—delivering live market tickers, verified Myfxbook performance ledgers, and an interactive lot-sizing simulator.",
    problem:
      "Prospective investors needed verifiable historical PnL reporting and drawdown simulation that stays online even when third-party market APIs experience latency spikes.",
    solution:
      "Shipped 5 responsive routes (Home, Trading Strategies, Verified Performance Ledger, Interactive Risk Calculator, Client Testimonials) in Next.js 16, React 19, and Tailwind CSS 4 backed by resilient API routes with deterministic fallbacks.",
    engineeringDecisions: [
      "Engineered Next.js API routes for live market tickers and Myfxbook performance feeds with deterministic fallback snapshots for 100% uptime.",
      "Built an interactive risk, lot-sizing, and multiplier calculator delivering instant drawdown simulations.",
      "Structured mobile-ready financial ledger tables with crisp tabular typography across all 5 routes.",
    ],
    metrics: [
      { label: "Rute", value: "5", detail: "Halaman responsif" },
      { label: "Feed Data", value: "Langsung", detail: "Myfxbook + fallback" },
      { label: "Stack", value: "Next 16", detail: "React 19 + TW 4" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "API Routes", "Myfxbook"],
    links: [
      {
        label: "Situs langsung",
        href: "https://destinocopytrade.com/",
        kind: "live",
      },
    ],
    architecture: [
      { id: "pages", label: "5 Thematic Pages", sublabel: "Responsive Portal", layer: "client" },
      { id: "calc", label: "Risk Calculator", sublabel: "Drawdown Simulator", layer: "ai" },
      { id: "api", label: "Next.js Routes", sublabel: "Ticker + Myfxbook", layer: "orchestration" },
      { id: "fb", label: "Fallback Dataset", sublabel: "Zero-Downtime UI", layer: "data" },
    ],
  },
  {
    id: "nexapip-marketplace",
    index: "09",
    title: "NexaPip Marketplace",
    subtitle: "vickyymosafan/nexapip-marketplace · Toko Expert Advisor MT5",
    category: "Full-Stack",
    year: "2026",
    image: "/images/redesign/proj-nexapip-marketplace.jpg",
    featuredTag: "Lifetime IDR · SHA-256 .ex5 Vault",
    summary:
      "Full-stack MetaTrader 5 Expert Advisor marketplace built with Next.js 16, Prisma 7, and PostgreSQL, pairing one-time lifetime IDR checkout via Mayar with a SHA-256 verified .ex5 binary vault.",
    problem:
      "Retail traders frequently purchase EAs through informal chats and recurring rental schemes with no trusted Rupiah checkout, binary integrity verification, or permanent download library.",
    solution:
      "Built a Clean Architecture Next.js 16 + Prisma 7 + PostgreSQL storefront with Mayar IDR checkout (QRIS, e-wallet, virtual account), a private SHA-256 validated .ex5 binary vault, a permanent buyer library, and an admin release studio.",
    engineeringDecisions: [
      "Stored .ex5 binaries outside public/ and verified file extensions, binary headers, file size caps, and SHA-256 checksums while rejecting .ex4 and .mq5 uploads.",
      "Separated domain, application, infrastructure, and app layers so pricing, checkout, and library rules stay framework-independent and unit-testable.",
      "Secured access with HTTP-only session cookies, scrypt password hashing, and route guards, plus an admin studio for publishing version updates straight to buyers.",
    ],
    metrics: [
      { label: "Lisensi", value: "Seumur hidup", detail: "Harga IDR sekali bayar" },
      { label: "Cek Biner", value: "SHA-256", detail: "Vault khusus .ex5" },
      { label: "Pembayaran", value: "Mayar", detail: "QRIS · E-Wallet · VA" },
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
    name: "Interactive 3D Portfolio — Cartoonverse",
    fileCode: "CARTOON-3D.tsx",
    category: "Full-Stack",
    tags: ["Three.js", "Rapier Physics", "WebGL"],
    image: "/images/redesign/hero-stack-laptop.webp",
    focus:
      "Alam 3D bergaya kartun yang dapat dijelajahi, ditenagai Three.js dan fisika rigid-body Rapier dengan navigasi kamera interaktif, fisika karakter, dan pencahayaan kustom.",
    href: "https://iamvicky.vercel.app/",
    featured: true,
  },
  {
    name: "Three.js Visual QA MCP Server",
    fileCode: "3D-QA.mcp",
    category: "Utilities",
    tags: ["MCP Server", "Three.js", "Playwright"],
    image: "/images/redesign/proj-mcp-craftrig.webp",
    focus:
      "Server Model Context Protocol khusus yang nyediain 20+ tools diagnostik WebGL dan scene 3D, termasuk audit tabrakan Box3, snapshot multi-sudut, dan visual pixel diffing.",
    href: "https://github.com/vickyymosafan/mcp_threejs-visual-qa",
    featured: true,
  },
  {
    name: "MQL5 Algorithmic Trading Suite",
    fileCode: "MQL5-SUITE.mq5",
    category: "Trading & Data",
    tags: ["MQL5", "MetaTrader 5", "11 Aplikasi · 5.0★"],
    image: "/images/redesign/proj-destino-copytrade.webp",
    focus:
      "Sebelas produk MetaTrader 5 komersial (2 Expert Advisor otomatis dan 9 indikator teknis kustom) yang dibangun dengan C++/MQL5 dan meraih rating trader global 5.0 / 5.0.",
    href: "https://www.mql5.com/en/users/vickymosafan",
    featured: true,
  },
  {
    name: "CommOS — Real-Time Community OS",
    fileCode: "COMM-OS.dart",
    category: "Full-Stack",
    tags: ["Flutter", "Riverpod", "Hono + WS"],
    image: "/images/redesign/icon-mobile-kotlin.webp",
    focus:
      "Sistem operasi komunitas lintas platform yang memadukan klien mobile Flutter/Dart Riverpod dengan backend Hono TypeScript, sesi Better Auth, dan WebSockets.",
    href: "https://github.com/vickyymosafan/BE_commOS",
  },
  {
    name: "Distributed Dual-Database POS Backend",
    fileCode: "POS-API.ts",
    category: "Full-Stack",
    tags: ["NestJS 11", "Redis + Bull", "Socket.IO"],
    image: "/images/redesign/icon-pos-terminal.webp",
    focus:
      "API point-of-sale ritel enterprise untuk PT IndoAugust dengan sinkronisasi dual-database, antrean job asinkron Redis/Bull, event Socket.IO, dan dokumentasi OpenAPI Swagger.",
    href: "https://github.com/vickyymosafan/BE_POS-PT.IndoAugust",
  },
  {
    name: "Civic E-Government Public Service Portal",
    fileCode: "CIVIC-GOV.php",
    category: "Full-Stack",
    tags: ["Laravel 12", "Inertia.js", "React + TS"],
    image: "/images/redesign/icon-civic-platform.webp",
    focus:
      "Platform administrasi publik dan layanan warga (155+ commit) dengan Laravel 12, Inertia.js, React, TypeScript, autentikasi Sanctum, MySQL, dan sertifikat DomPDF otomatis.",
    href: "https://github.com/vickyymosafan/system-pemerintahan",
  },
  {
    name: "SIM Architect & Corporate Web Platform",
    fileCode: "SIM-ARCH.php",
    category: "Full-Stack",
    tags: ["PHP MVC", "MySQL", "Railway CI/CD"],
    image: "/images/redesign/icon-architecture-building.webp",
    focus:
      "Sistem manajemen proyek arsitektur 3 peran (Admin, Staf, Klien) dengan log verifikasi Bill of Quantities, skema MySQL 10 tabel, dan CI/CD GitHub-to-Railway.",
    href: "https://github.com/vickyymosafan/antosa-architect",
  },
  {
    name: "AI Market Chart Analyzer — XAUUSD Gold",
    fileCode: "XAUUSD-AI.ts",
    category: "Trading & Data",
    tags: ["React", "TypeScript", "Gemini Vision"],
    image: "/images/redesign/icon-coffee-analytics.webp",
    focus:
      "Asisten analisis teknis visual untuk grafik emas XAUUSD yang memanfaatkan Google Gemini Vision API untuk mendeteksi struktur pasar, zona likuiditas, dan setup risk-reward.",
    href: "https://github.com/vickyymosafan/auto-analysis-market",
  },
  {
    name: "Ngopi Jember — Geospatial Cafe Discovery",
    fileCode: "NGOPI-MAP.ts",
    category: "Full-Stack",
    tags: ["Next.js 16", "NestJS 11", "OpenStreetMap"],
    image: "/images/redesign/icon-coffee-analytics.webp",
    focus:
      "Aplikasi web penemuan kedai kopi spesialti dan workspace yang memadukan Next.js 16, NestJS 11, penyimpanan Supabase, dan filter geospasial OpenStreetMap interaktif.",
    href: "https://github.com/vickyymosafan/FE_NgopiJember",
  },
  {
    name: "Instagram Unfollower Checker",
    fileCode: "PRIVACY-IG.ts",
    category: "Utilities",
    tags: ["Next.js", "Client-Side", "Privacy-First"],
    image: "/images/redesign/hero-archive-vault.webp",
    focus:
      "Utilitas privasi Next.js tanpa backend yang mem-parsing file ekspor ZIP/JSON resmi Instagram sepenuhnya di browser untuk membandingkan follower tanpa menyimpan kredensial.",
    href: "https://unfollowig.vercel.app/",
  },
  {
    name: "YouTube Playlist Downloader Suite",
    fileCode: "YT-PIPE.ts",
    category: "Utilities",
    tags: ["Next.js 15", "Express", "yt-dlp · FFmpeg"],
    image: "/images/redesign/hero-work-monolith.webp",
    focus:
      "Suite ekstraksi media batch full-stack yang menggabungkan dashboard Next.js 15 dengan worker streaming Express yang membungkus yt-dlp dan transcoding FFmpeg.",
    href: "https://github.com/vickyymosafan/FE_playlist-downloader",
  },
  {
    name: "HD Multi-Format Batch Image Converter PWA",
    fileCode: "IMG-CONV.pwa",
    category: "Utilities",
    tags: ["React", "HTML5 Canvas", "Offline PWA"],
    image: "/images/redesign/hero-stack-laptop.webp",
    focus:
      "Alat konversi gambar browser yang dapat bekerja offline dengan HTML5 Canvas untuk mengonversi batch aset PNG, WebP, dan JPEG secara lokal dengan preset kualitas tanpa upload ke server.",
    href: "https://github.com/vickyymosafan/imageconverter",
  },
  {
    name: "Windows Alarm Desktop Application",
    fileCode: "ALARM-WPF.cs",
    category: "Utilities",
    tags: ["C#", ".NET 6", "WPF MVVM"],
    image: "/images/redesign/hero-archive-vault.webp",
    focus:
      "Utilitas alarm dan timer desktop Windows native yang dirancang dengan C# dan .NET 6 menggunakan pola WPF MVVM, penjadwalan audio, dan kontrol system tray yang bersih.",
    href: "https://github.com/vickyymosafan/aplikasi-alarm-windows-WPF",
  },
];
