import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const NEXAPIP_CASE_STUDY: CaseStudyRecord = {
  slug: "nexapip-marketplace",
  index: "03",
  title: "NexaPip Marketplace",
  shortTitle: "NexaPip Marketplace",
  subtitle: "Indonesian MetaTrader 5 (.ex5) Expert Advisor Store · Lifetime IDR & SHA-256 Binary Vault",
  tagline:
    "A clean 4-layer Next.js 16 + Prisma 7 + PostgreSQL marketplace replacing opaque chat rentals with 99.9% Real Tick Strategy Tester transparency, Mayar Lifetime IDR checkout, and a cryptographically validated private .ex5 vault.",
  category: "Fintech & Algorithmic Trading Marketplace",
  year: "2026",
  role: "Creator, Full-Stack Architect & Quantitative UI Designer",
  scopeBadge: "4 Clean Layers · 7 Prisma Models · 15 API Routes",
  heroImage: "/images/redesign/proj-nexapip-marketplace.jpg",
  repoUrl: "https://github.com/vickyymosafan/nexapip-marketplace",
  repoLabel: "View NexaPip Repository",
  stats: [
    {
      value: "Lifetime",
      label: "One-Time IDR Model",
      detail: "Zero subscription · Free updates",
    },
    {
      value: "SHA-256",
      label: ".ex5 Binary Vault",
      detail: "Stored outside public/ with header audit",
    },
    {
      value: "99.9%",
      label: "Real Tick Metrics",
      detail: "PF, DD, Win Rate, Sharpe & Equity SVG",
    },
    {
      value: "Mayar IDR",
      label: "Local Checkout",
      detail: "QRIS · E-Wallet · Virtual Account",
    },
  ],
  storyIntro:
    "Indonesian algorithmic traders buying MetaTrader 5 Expert Advisors face a broken market: unverified bots traded via Telegram DMs, aggressive monthly licensing subscriptions, missing Strategy Tester drawdown proof, and zero guarantee that the file you receive is an authentic compiled .ex5 binary.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "THE TRADER TRUST GAP",
      title: "Replacing Chat-Group Bot Rentals with Verified Lifetime Ownership",
      body: "NexaPip rethinks EA commerce specifically for Indonesian traders (lang='id', Rupiah pricing). Every listed Expert Advisor displays transparent MT5 Strategy Tester telemetry—Net Profit %, Max Drawdown %, Profit Factor, Win Rate %, Sharpe Ratio, Recovery Factor, Total Trades, equity curves, and input parameter disclosures—paired with simple one-time Lifetime IDR ownership via Mayar (QRIS, E-Wallet, Virtual Account).",
      calloutLabel: "Buyer Promise",
      calloutValue: "Pay once in IDR · Permanent /library access · Free lifetime version updates & .set presets.",
    },
    {
      index: "02",
      eyebrow: "CLEAN 4-LAYER ARCHITECTURE",
      title: "Framework-Independent Domain Rules & Cryptographic .ex5 Inspection",
      body: "Built on Next.js 16 App Router, React 19, Prisma 7 (@prisma/adapter-pg), and PostgreSQL, the codebase strictly isolates src/domain, src/application, src/infrastructure, and src/app. Core security lives in pure domain logic: inspectEx5Binary rejects .ex4/.mq4 (MT4) and .mq5/.mqh source uploads, scans for disguised MQL source code (#property, OnTick, OnInit), verifies 64B–50MB bounds and MetaEditor 5 magic headers (EX5\\0 / MQL5 / MZ), hashes with SHA-256, and writes files into private ./storage/ex5/ strictly outside public/.",
      calloutLabel: "Zero Public Leaks",
      calloutValue: "Authenticated streaming routes verify paid Order ownership & record DownloadLog before serving bytes.",
    },
    {
      index: "03",
      eyebrow: "TRADING-DESK UI/UX CRAFT",
      title: "Permanent Orvyn Charcoal & Chartreuse-Lime Precision",
      body: "Designed like an institutional quantitative terminal—Orvyn Charcoal (#090A09) layered canvases, razor-sharp hairlines (#1F231F / #2D332C), high-visibility Chartreuse-Lime (#C8F970) execution triggers, and tabular JetBrains Mono figures so traders compare Profit Factor, Drawdown, and SHA-256 digests with immediate confidence.",
      calloutLabel: "Security & Operations",
      calloutValue: "HTTP-only sessions · scrypt password hashing · src/proxy.ts route guard · Admin Release Studio.",
    },
  ],
  designSystem: {
    themeLabel: "Orvyn Charcoal Quantitative Terminal Aesthetic",
    philosophy:
      "Intentional permanent dark trading-desk visual system prioritizing numeric precision, scannable Strategy Tester telemetry, and unmistakable lime execution states.",
    geometryRule: "Crisp 1px structural dividers (#1F231F/#2D332C), 12px metric cards, pill CTA buttons with dark ink.",
    densityRule: "Tabular monospace telemetry grids paired with spacious Indonesian editorial copy.",
    swatches: [
      { name: "Orvyn Charcoal", hex: "#090A09", role: "Primary Terminal Canvas", onHex: "#F4F6F4" },
      { name: "Vault Surface", hex: "#101210", role: "Product Card & Panel Surface", onHex: "#F4F6F4" },
      { name: "Raised Slate", hex: "#161916", role: "Interactive Metric & Input Well", onHex: "#F4F6F4" },
      { name: "Hairline Border", hex: "#2D332C", role: "Precision Instrument Dividers", onHex: "#F4F6F4" },
      { name: "Chartreuse Lime", hex: "#C8F970", role: "Primary Execution CTA & Verified Glow", onHex: "#090A09" },
      { name: "Bright Lime", hex: "#D7FB94", role: "Hover Highlight & Active Metric", onHex: "#090A09" },
      { name: "Deep Lime", hex: "#9ED93F", role: "Equity Curve Stroke & Badge Border", onHex: "#090A09" },
      { name: "Terminal Ink", hex: "#F4F6F4", role: "Primary High-Contrast Copy", onHex: "#090A09" },
    ],
    typography: [
      {
        role: "Marketplace UI & Copy",
        family: "Inter",
        usage: "Indonesian navigation, strategy descriptions, buyer reviews, checkout steps",
        sample: "Lisensi Lifetime · Bayar Sekali via Mayar IDR",
      },
      {
        role: "Telemetry & SHA-256 Digests",
        family: "JetBrains Mono",
        usage: "Profit Factor, Max DD%, MT5 build numbers, SHA-256 hashes, Rupiah prices",
        sample: "PF 2.48 · DD 8.4% · sha256:9f4b...c71a",
      },
    ],
    uxPrinciples: [
      "Surface Risk before Hype: Max Drawdown %, Recovery Factor, and 99.9% Tick Riil labels appear right alongside Net Profit.",
      "Every downloadable release visibly exposes its SHA-256 checksum and minimum MT5 build number.",
      "Checkout supports familiar Indonesian rails (QRIS, E-Wallet, VA) in clear Rupiah formatting without hidden USD conversion surprises.",
      "Verified-purchase badges prevent fake EA reviews and allow sellers to publish transparent technical replies.",
    ],
  },
  uiScreens: [
    {
      id: "nexapip-catalog-tester",
      tabLabel: "Live Market UI",
      title: "Live /market Catalog Screenshot & 99.9% Real Tick Equity Panel",
      routeBadge: "/market · Real 1440px App Screenshot + Telemetry",
      summary:
        "Actual 1440px live desktop screenshot of NexaPip's /market catalog (ScalpZone EA v5.10 Rp 800.000 & QuantGridPro v6.0 Rp 890.000, MT5 Build 4260+, 7 strategy filters) paired with its verified Equity Curve panel and live strategy switcher.",
      uxHighlights: [
        "Real live screenshot proves NexaPip's Orvyn Charcoal + Chartreuse-Lime anti-slop visual craft.",
        "Surfaces promo pricing, Lifetime ownership tags, minimum deposit, and official .SET preset badges above the fold.",
        "Interactive switcher below compares real Strategy Tester metrics and SHA-256 release digests.",
      ],
    },
    {
      id: "nexapip-ex5-vault",
      tabLabel: "Detail & .EX5 Vault",
      title: "Live /market/[slug] Detail UI & Binary .EX5 SHA-256 Validation",
      routeBadge: "/market/quantgridpro-v6 · Real UI + src/domain/ex5.ts",
      summary:
        "Real desktop capture of QuantGridPro v6.0's product page (sticky Mayar Lifetime checkout card, 6 detail tabs, MT5 installation steps) paired with NexaPip's official .EX5 validation artwork and interactive binary inspector.",
      uxHighlights: [
        "Displays the authentic 6-tab EA detail architecture (Ringkasan, Backtest, Parameter & .SET, Chart, Rilis .ex5, Ulasan).",
        "Interactive binary test verifies how .ex5 magic headers pass while .ex4 and disguised MQL source files are rejected.",
        "Confirms private ./storage/ex5/ vault isolation outside Next.js public/.",
      ],
    },
    {
      id: "nexapip-buyer-library",
      tabLabel: "Studio & Library",
      title: "Seller Release Dashboard, .EX5 Upload Dropzone & Buyer /library",
      routeBadge: "/admin & /library · Official Studio UI Visuals",
      summary:
        "Pairs NexaPip's real studio dashboard & .EX5 dropzone visuals from the repository with an interactive switcher comparing the Buyer's permanent 'Koleksi Saya' library against the Seller Release Studio.",
      uxHighlights: [
        "Shows Lifetime Revenue, Release Velocity, and instant .EX5 upload validation dropzone visuals.",
        "Every download logs to DownloadLog and delivers both compiled .ex5 binaries and official .set presets.",
        "Publishing a new version in /admin unlocks free updates immediately for every paid buyer.",
      ],
    },
    {
      id: "nexapip-mayar-circuit",
      tabLabel: "Full Landing & Flow",
      title: "Full-Page Live Homepage Capture & 4-Stage Mayar IDR Circuit",
      routeBadge: "/ · Full-Page 1440px Live Capture",
      summary:
        "Scroll through the real full-page desktop capture of NexaPip's homepage—featuring the 3D hooded mascot hero, 4-stage neon-lime circuit diagram, .EX5 security showcase, curated EA cards, and Developer Studio.",
      uxHighlights: [
        "Interactive scrollable browser viewport lets reviewers inspect the entire live landing page cleanly.",
        "Demonstrates seamless dark continuity across all 5 homepage chapters with zero horizontal overflow.",
        "Maps every visual section directly to the 4-stage verified Mayar IDR checkout & vault lifecycle.",
      ],
    },
  ],
  workflowTitle: "End-to-End MT5 EA Marketplace Workflow",
  workflowSubtitle:
    "How an Expert Advisor moves from compiled MetaEditor 5 upload through SHA-256 vaulting and Mayar IDR checkout into a trader's permanent MT5 library.",
  workflowSteps: [
    {
      step: "01",
      phase: "CURATE & AUDIT",
      title: "Admin Upload & Pure-Domain .ex5 Binary Inspection",
      actor: "Marketplace Admin (/admin)",
      userAction:
        "Uploads compiled MT5 .ex5 Expert Advisor, official .set preset config, changelog, MT5 minimum build, and 99.9% Real Tick Strategy Tester metrics.",
      systemAction:
        "src/domain/ex5.ts rejects .ex4/.mq4/.mq5/.mqh and disguised source tokens (#property, OnTick, OnInit), validates 64B–50MB bounds & EX5\\0/MQL5/MZ header, computes SHA-256, and writes file into private ./storage/ex5/.",
      guarantee: "Unverified or non-MT5 binaries can never enter the catalog or leak through public/ static URLs.",
    },
    {
      step: "02",
      phase: "EVALUATE",
      title: "Strategy Telemetry, Equity Curve & Parameter Inspection",
      actor: "Trader / Buyer (/market & /market/[slug])",
      userAction:
        "Filters catalog by StrategyCategory (Scalping, Trend, Grid, XAUUSD, etc.), compares Net Profit, Max Drawdown, Profit Factor, Sharpe Ratio, input parameters, and verified buyer reviews.",
      systemAction:
        "Catalog use-cases query Prisma 7 + PostgreSQL and render structured Strategy Tester metrics and verified SHA-256 release history.",
      guarantee: "Transparent risk and historical telemetry precede every purchase decision.",
    },
    {
      step: "03",
      phase: "CHECKOUT",
      title: "One-Time Lifetime IDR Payment via Mayar",
      actor: "Trader & Mayar Gateway (nexapip.myr.id)",
      userAction:
        "Initiates Lifetime IDR checkout on /checkout and pays once using QRIS, E-Wallet, or Indonesian Virtual Account.",
      systemAction:
        "Checkout use-case creates a PENDING Prisma Order using pure domain Lifetime IDR pricing and redirects cleanly to Mayar payment link.",
      guarantee: "Zero recurring subscription billing traps—one transaction equals permanent license ownership.",
    },
    {
      step: "04",
      phase: "ENTITLE",
      title: "Webhook Verification & Permanent Library Unlock",
      actor: "Mayar Webhook & Order Infrastructure",
      userAction:
        "Receives instant confirmation and opens /library ('Koleksi Saya').",
      systemAction:
        "Validates Mayar payment callback, transitions Order status from PENDING to PAID, and unlocks authenticated access to all ProductRelease binaries and .set presets.",
      guarantee: "Only authenticated sessions with a PAID Order record pass download and verified-review gates.",
    },
    {
      step: "05",
      phase: "DELIVER & UPDATE",
      title: "Authenticated Vault Streaming & Free Lifetime Updates",
      actor: "Buyer (/library) & Seller (/admin)",
      userAction:
        "Downloads verified .ex5 binary + .set preset anytime, verifies SHA-256 hash, installs in MetaTrader 5, and posts a Verified Purchase review.",
      systemAction:
        "Download route streams bytes directly from private ./storage/ex5/ while recording a DownloadLog audit entry; future releases pushed in /admin appear automatically for free.",
      guarantee: "Permanent re-download availability and continuous version updates without repurchasing.",
    },
  ],
  moduleGroups: [
    "All",
    "Clean Architecture Layers",
    "Prisma 7 Data Models",
    "Security & Payment Modules",
  ],
  modules: [
    {
      code: "L01",
      name: "Domain Layer (src/domain/)",
      group: "Clean Architecture Layers",
      summary: "Zero-framework pure TypeScript business rules governing .ex5 binary inspection and Lifetime IDR pricing.",
      capabilities: [
        "inspectEx5Binary: extension filter, 64B–50MB bounds, EX5\\0/MQL5/MZ magic bytes, anti-source detector",
        "Cryptographic SHA-256 checksum generation for tamper verification",
        "Deterministic Lifetime IDR pricing & entitlement eligibility calculators",
      ],
    },
    {
      code: "L02",
      name: "Application Use-Case Layer (src/application/)",
      group: "Clean Architecture Layers",
      summary: "Framework-agnostic orchestrators for catalog, checkout, buyer library, and admin studio workflows.",
      capabilities: [
        "Catalog discovery, filtering by 7 StrategyCategory enums, and telemetry projection",
        "Checkout order creation, Mayar reconciliation, and ownership verification",
        "Admin product authoring, release publishing, and buyer review moderation",
      ],
    },
    {
      code: "L03",
      name: "Infrastructure Adapters (src/infrastructure/)",
      group: "Clean Architecture Layers",
      summary: "Concrete adapters for Prisma 7 + PostgreSQL, private ./storage/ex5/ filesystem vault, Mayar API, scrypt auth, and rate limiting.",
      capabilities: [
        "Prisma 7 with @prisma/adapter-pg connection pooling against PostgreSQL",
        "Private disk vault (./storage/ex5/) completely isolated from Next.js public/",
        "Mayar payment adapter supporting QRIS, E-Wallet, and Virtual Account rails",
      ],
    },
    {
      code: "L04",
      name: "Next.js 16 App Router & 15 REST Handlers (src/app/)",
      group: "Clean Architecture Layers",
      summary: "8 Indonesian-language pages (/, /market, /market/[slug], /checkout, /library, /admin, /login, /register) backed by 15 Zod-validated API routes.",
      capabilities: [
        "src/proxy.ts route guard protecting /library, /checkout, and /admin boundaries",
        "Authenticated binary & .set preset streaming handlers with Content-Disposition headers",
        "Zero-hydration-mismatch SSR catalog and client interactive checkout flows",
      ],
    },
    {
      code: "DB-01",
      name: "Product, ProductRelease & Strategy Telemetry Models",
      group: "Prisma 7 Data Models",
      summary: "Normalized schema capturing MT5 Strategy Tester proof, versioned .ex5 artifacts, and official .set presets.",
      capabilities: [
        "Product telemetry: netProfitPct, maxDrawdownPct, profitFactor, winRatePct, sharpeRatio, recoveryFactor, totalTrades, equityCurve, parameters",
        "ProductRelease: version, storageFilename, sha256, mt5MinBuild, changelog, presetContent",
        "Supports unlimited free version releases linked directly to existing paid buyers",
      ],
    },
    {
      code: "DB-02",
      name: "User, Session, Order, Review & DownloadLog Models",
      group: "Prisma 7 Data Models",
      summary: "Complete identity, transactional fulfillment, verified review, and binary download audit schema.",
      capabilities: [
        "User roles (BUYER / ADMIN) paired with server-managed HTTP-only Session records",
        "Order lifecycle (PENDING / PAID / FAILED / REFUNDED) tied to Mayar invoice IDs",
        "Review (verifiedPurchase + developer reply) and DownloadLog audit history",
      ],
    },
    {
      code: "SEC-01",
      name: "Authentication, Scrypt Hashing & Rate Limiting",
      group: "Security & Payment Modules",
      summary: "Defense-in-depth account and endpoint hardening protecting trader libraries and seller uploads.",
      capabilities: [
        "Native Node crypto scrypt salted password hashing + HTTP-only secure session cookies",
        "Zod schema validation on all 15 REST route handlers",
        "Request rate limiting on auth, checkout, and download endpoints",
      ],
    },
  ],
  architecture: [
    { id: "nx-app", label: "Next.js 16 + src/proxy.ts", sublabel: "8 Pages · 15 Zod API Routes", layer: "client" },
    { id: "nx-appuc", label: "Domain + Use-Cases", sublabel: "inspectEx5Binary · Lifetime IDR", layer: "orchestration" },
    { id: "nx-pay", label: "Mayar IDR Gateway", sublabel: "QRIS · E-Wallet · VA Hooks", layer: "ai" },
    { id: "nx-db", label: "PostgreSQL + ./storage/ex5", sublabel: "Prisma 7 · SHA-256 Vault", layer: "data" },
  ],
  invariants: [
    {
      title: "Strict .ex5-Only Cryptographic Binary Gate",
      category: "Artifact Security",
      detail: "Rejects MT4 (.ex4/.mq4), source code (.mq5/.mqh), and disguised MQL tokens while verifying magic headers and storing SHA-256 digests.",
    },
    {
      title: "Private Non-Public Binary Storage",
      category: "Access Control",
      detail: "All compiled binaries reside in ./storage/ex5/ outside public/ and stream strictly after verifying an active session and PAID Order.",
    },
    {
      title: "Clean 4-Layer Dependency Direction",
      category: "Maintainability",
      detail: "Domain pricing and binary inspection depend on zero Next.js or Prisma APIs, keeping business logic fast and deterministically testable.",
    },
    {
      title: "Verified-Purchase Review & Download Auditing",
      category: "Marketplace Trust",
      detail: "Every binary fetch appends a DownloadLog entry and buyer reviews carry database-enforced verifiedPurchase flags.",
    },
  ],
  techStack: [
    "Next.js 16 App Router",
    "React 19",
    "TypeScript",
    "Prisma 7 (@prisma/adapter-pg)",
    "PostgreSQL",
    "Zod Validation",
    "Mayar IDR Payments",
    "Node crypto (scrypt + SHA-256)",
    "Tailwind CSS 4",
    "Clean Architecture",
  ],
};
