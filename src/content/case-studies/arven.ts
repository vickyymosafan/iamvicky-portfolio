import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const ARVEN_CASE_STUDY: CaseStudyRecord = {
  slug: "arven-ecommerce",
  index: "02",
  title: "Arven Luxury E-Commerce",
  shortTitle: "Arven E-Commerce",
  subtitle: "Beyond Trends. Beyond Time. — Contemporary Luxury D2C Storefront, 3D Studio & Admin Ops",
  tagline:
    "A 4-app luxury fashion modular monolith uniting warm ivory editorial storytelling, commerce-first 3D Outfit Studio & Virtual Showroom, deadlock-free atomic inventory locks, and idempotent Midtrans checkout.",
  category: "Luxury D2C Commerce Platform",
  year: "2026",
  role: "Full-Stack Architect & Brand Systems Engineer",
  scopeBadge: "4 Apps · 7 Packages · 17 API Modules",
  heroImage: "/images/redesign/proj-arven-ecommerce.jpg",
  repoUrl: "https://github.com/vickyymosafan/arven-ecommerce",
  repoLabel: "View Arven Repository",
  stats: [
    {
      value: "4 Apps",
      label: "Deployable Units",
      detail: "Storefront · Admin · API · Worker",
    },
    {
      value: "17 Modules",
      label: "NestJS 12 Core",
      detail: "5 isolated lifecycle state machines",
    },
    {
      value: "8 Queues",
      label: "BullMQ 6 Async",
      detail: "Payment, inventory, 3D assets & ops",
    },
    {
      value: "0 Oversell",
      label: "Atomic Stock Lock",
      detail: "Sorted variant_id DB transactions",
    },
  ],
  storyIntro:
    "Luxury fashion drops create a sharp engineering tension: shoppers expect gallery-grade editorial serenity and interactive 3D garment styling, yet limited archival pieces trigger intense concurrent checkout bursts where a single race condition causes embarrassing oversells or duplicate Midtrans captures.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "THE COMMERCE-FIRST PARADOX",
      title: "Luxury Visual Polish Without Sacrificing Conversion Reliability",
      body: "Many 3D fashion sites trap shoppers behind heavy WebGL preloaders that fail on mobile browsers. ARVEN inverts that assumption with a strict Commerce-First invariant: every product page, editorial lookbook, cart, and Midtrans checkout works at full speed with zero WebGL dependency, while React Three Fiber 9 powers lazy-loaded 3D Showroom and Outfit Studio experiences with instant poster fallbacks.",
      calloutLabel: "Commerce-First Rule",
      calloutValue: "100% browse-to-checkout reliability without WebGL; 3D upgrades progressively.",
    },
    {
      index: "02",
      eyebrow: "4-APP MODULAR MONOLITH",
      title: "Shared Contracts Across Storefront, Admin, API & Worker",
      body: "Structured in Turborepo across 4 deployable applications (apps/storefront, apps/admin, apps/api in NestJS 12 ESM + Express 5, apps/worker in BullMQ 6) and 7 workspace packages (@arven/database, @arven/contracts, @arven/validators, @arven/ui, @arven/three-engine, @arven/config, @arven/observability). PostgreSQL 18 via Prisma 7 (@prisma/adapter-pg) and Redis 8 orchestrate 17 domain modules and 8 isolated job queues.",
      calloutLabel: "Transactional Rigor",
      calloutValue: "Server-authoritative IDR pricing · Idempotency-Key · 5 separate state machines.",
    },
    {
      index: "03",
      eyebrow: "DUAL-SURFACE DESIGN CONTRACT",
      title: "Warm Ivory Atelier Storefront Meets Charcoal Operations Console",
      body: "The customer storefront breathes in Warm Ivory (#F8F7F3) and Archival Cream (#E9E4DA) paired with Cormorant Garamond headlines and sharp 0px architectural photography frames. Across the aisle, apps/admin flips to high-clarity Charcoal (#17191B) and Graphite (#35383A) protected by Argon2id + TOTP MFA so merchandisers and ops staff can process orders, stock movements, returns, and 3D assets cleanly.",
      calloutLabel: "Brand Identity",
      calloutValue: "Editorial light gallery for buyers · Precision dark console for operations.",
    },
  ],
  designSystem: {
    themeLabel: "Dual-Surface Editorial Ivory & Charcoal Ops Contract",
    philosophy:
      "Timeless luxury minimalism inspired by archival fashion ateliers—generous negative space, razor-sharp 0px photography crops, and restrained cobalt/sage/ochre/terracotta operational signals.",
    geometryRule: "Architectural sharp corners: 0px editorial frames & tables, 2px inputs, 4px buttons, 8px dialogs.",
    densityRule: "Airy magazine grid on Storefront vs. high-clarity operational tables on Dark Charcoal Admin.",
    swatches: [
      { name: "Editorial Ivory", hex: "#F8F7F3", role: "Storefront Primary Canvas", onHex: "#17191B" },
      { name: "Archival Cream", hex: "#E9E4DA", role: "Lookbook Panels & Subtle Cards", onHex: "#17191B" },
      { name: "Charcoal Ink", hex: "#17191B", role: "Storefront Ink & Admin Canvas", onHex: "#F8F7F3" },
      { name: "Graphite Panel", hex: "#35383A", role: "Admin Elevated Surface", onHex: "#F8F7F3" },
      { name: "Atelier Cobalt", hex: "#1F4E79", role: "Primary Action & Focus Accent", onHex: "#FFFFFF" },
      { name: "Sage Available", hex: "#416B59", role: "In-Stock & Confirmed State", onHex: "#FFFFFF" },
      { name: "Ochre Reserve", hex: "#875B12", role: "Low Stock & Reservation Hold", onHex: "#FFFFFF" },
      { name: "Terracotta Sold", hex: "#9C3D3D", role: "Sold Out & Return Escalation", onHex: "#FFFFFF" },
    ],
    typography: [
      {
        role: "Editorial Display",
        family: "Cormorant Garamond",
        usage: "Collection headlines, lookbook essays, product titles",
        sample: "ARCHIVAL SS26 · BEYOND TIME",
      },
      {
        role: "Commerce UI & Admin",
        family: "Plus Jakarta Sans",
        usage: "Navigation, filters, checkout forms, admin tables",
        sample: "Server-verified IDR pricing · Express delivery",
      },
      {
        role: "SKUs & Order Ledger",
        family: "IBM Plex Mono",
        usage: "Variant SKUs, Order IDs, idempotency keys, webhook signatures",
        sample: "ARV-SS26-COAT-M · IDR 4.850.000",
      },
    ],
    uxPrinciples: [
      "Never block product imagery behind WebGL spinners—3D assets hydrate lazily over crisp editorial posters.",
      "Price and stock availability always come from authoritative server snapshots at checkout initiation.",
      "State transitions in Admin are explicit guarded actions—never raw unchecked status dropdown overrides.",
      "All timestamps store in UTC internally and format cleanly to Asia/Jakarta (WIB) and Indonesian Rupiah (IDR).",
    ],
  },
  uiScreens: [
    {
      id: "arven-storefront-editorial",
      tabLabel: "Editorial Storefront",
      title: "Archival Atelier Lookbook & Variant Commerce Frame",
      routeBadge: "/collections/atelier · Real Storefront Assets",
      summary:
        "Showcases ARVEN's real verified editorial photography (atelier.webp & archival-ss26-01.webp) inside the authentic Warm Ivory (#F8F7F3) gallery design system with interactive size availability and live IDR pricing.",
      uxHighlights: [
        "0px architectural editorial frames emphasize tailoring silhouette and fabric texture.",
        "Live size pills reflect real inventory buckets (Available, Reserved Hold, Sold Out).",
        "Zero WebGL required for full catalog browsing, lookbook reading, and cart conversion.",
      ],
    },
    {
      id: "arven-outfit-studio",
      tabLabel: "3D Outfit Studio",
      title: "Mannequin Rig Outfit Builder & Virtual 3D Showroom",
      routeBadge: "/outfit-studio & /showroom · Hybrid R3F Preview",
      summary:
        "Interactive styling workspace backed by @arven/three-engine (React Three Fiber 9) where shoppers pair Outerwear, Top, Bottom, and Footwear slots on a mannequin rig, save outfits to /account/outfits, or switch instantly to low-power 2D poster mode.",
      uxHighlights: [
        "Live WebGL vs. 2D Poster Fallback toggle proves Commerce-First progressive enhancement.",
        "Clicking garment slots updates live outfit composition and server-calculated IDR bundle totals.",
        "Supports one-click Add Full Outfit to Cart with per-variant stock validation.",
      ],
    },
    {
      id: "arven-admin-ops",
      tabLabel: "Charcoal Admin Ops",
      title: "5-State-Machine Order Control, Inventory Ledger & TOTP MFA",
      routeBadge: "apps/admin (/orders · /inventory) · Dark Ops UI",
      summary:
        "High-contrast Charcoal (#17191B) back-office dashboard governing catalog, CMS, 3D assets, coupons, RBAC roles, audit logs, and order lifecycle transitions across 5 separate state machines.",
      uxHighlights: [
        "Separates OrderStatus, PaymentStatus, ShipmentStatus, ReturnStatus, and AssetStatus cleanly.",
        "Displays append-only inventory_movements ledger (RECEIPT, RESERVATION, SALE, RELEASE, RETURN_TO_STOCK).",
        "Admin sessions enforce Argon2id passwords plus mandatory TOTP MFA (/mfa/setup & /mfa/verify).",
      ],
    },
    {
      id: "arven-worker-queues",
      tabLabel: "8 BullMQ Queues",
      title: "Transactional Outbox & Redis 8 Async Worker Topology",
      routeBadge: "apps/worker · BullMQ 6 Architecture View",
      summary:
        "Visualizes how ARVEN offloads Midtrans reconciliation, reservation expiry sweeps, transactional emails, media optimization, 3D GLB asset processing, and analytics into 8 dedicated BullMQ queues.",
      uxHighlights: [
        "Isolates mission-critical payment & inventory queues from heavy media/3d-assets pipelines.",
        "Expired unpaid checkouts automatically emit RELEASE movements to restore SKU stock.",
        "payment_events deduplication table guarantees idempotent Midtrans webhook replay safety.",
      ],
    },
  ],
  workflowTitle: "End-to-End Luxury Commerce & Checkout Lifecycle",
  workflowSubtitle:
    "How ARVEN guides a shopper from editorial discovery and 3D styling through deadlock-free atomic reservation and verified Midtrans settlement.",
  workflowSteps: [
    {
      step: "01",
      phase: "DISCOVER",
      title: "Editorial Collections, Lookbooks & Category Browsing",
      actor: "Shopper",
      userAction:
        "Explores seasonal collections (/collections/[slug]), archival lookbook stories (/lookbook/[slug]), and filtered garments (/shop/[category]) in Warm Ivory editorial layouts.",
      systemAction:
        "Serves statically optimized Next.js 16 catalog pages hydrated with live server inventory counts and IDR pricing from NestJS 12.",
      guarantee: "Fast First Contentful Paint and complete browsing even on devices without WebGL support.",
    },
    {
      step: "02",
      phase: "STYLE",
      title: "Interactive 3D Showroom & Mannequin Outfit Studio",
      actor: "Shopper",
      userAction:
        "Launches /showroom or /outfit-studio to inspect garments in 3D, combine Outerwear/Top/Bottom/Footwear slots, and save curated ensembles to /account/outfits.",
      systemAction:
        "@arven/three-engine streams approved AssetStatus GLB models from MinIO/R2 with automatic 2D poster fallback if GPU context is unavailable.",
      guarantee: "3D asset pipeline never blocks or crashes the core shopping cart experience.",
    },
    {
      step: "03",
      phase: "PRICE & LOCK",
      title: "Server-Authoritative Cart & Sorted Atomic Stock Reservation",
      actor: "Checkout Engine (apps/api)",
      userAction:
        "Shopper submits shipping details, optional coupon code, and Idempotency-Key header on /checkout to initiate payment.",
      systemAction:
        "Recalculates every SKU price, tax, shipping fee, and coupon discount strictly on the server; acquires row locks sorted by variant_id and writes RESERVATION records to inventory_movements.",
      guarantee: "Deadlock-free atomic locking makes overselling during concurrent drops mathematically impossible.",
    },
    {
      step: "04",
      phase: "SETTLE",
      title: "Midtrans Payment Verification & Webhook Deduplication",
      actor: "Midtrans Gateway & Payment Worker",
      userAction:
        "Shopper completes IDR payment via Snap (Virtual Account, QRIS, Card, or E-Wallet).",
      systemAction:
        "Verifies Midtrans SHA-512 webhook signature, double-checks authoritative transaction state via Midtrans getStatus API, logs deduplicated payment_events row, and transitions PaymentStatus -> PAID & RESERVATION -> SALE.",
      guarantee: "Duplicate or spoofed webhooks cannot double-charge, double-decrement stock, or forge paid orders.",
    },
    {
      step: "05",
      phase: "FULFILL",
      title: "Admin Fulfillment, Shipping Tracking & Guarded Returns",
      actor: "Operations Admin (TOTP MFA)",
      userAction:
        "Ops team packs shipment in apps/admin (/orders), registers courier airway bill, and processes any customer return request from /account/returns.",
      systemAction:
        "Advances ShipmentStatus & OrderStatus through validated state-machine transitions; approved returns append RETURN_TO_STOCK ledger rows and enqueue customer notifications.",
      guarantee: "Every admin mutation is recorded in audit_logs with actor identity, role, and full transition diff.",
    },
  ],
  moduleGroups: [
    "All",
    "Storefront & 3D Experience",
    "Commerce, Inventory & Payments",
    "Admin Ops, RBAC & Workers",
  ],
  modules: [
    {
      code: "ST-01",
      name: "Editorial Storefront, Lookbooks & Journal",
      group: "Storefront & 3D Experience",
      summary: "Next.js 16 + React 19 luxury storefront spanning collections, lookbooks, product detail pages, and editorial journal.",
      capabilities: [
        "Dedicated routes for /shop, /products/[slug], /collections/[slug], /lookbook/[slug], /journal/[slug]",
        "Server-driven variant stock indicators and responsive archival imagery",
        "Customer account center for orders, saved outfits, returns, and active session management",
      ],
    },
    {
      code: "ST-02",
      name: "Virtual 3D Showroom & Outfit Studio (@arven/three-engine)",
      group: "Storefront & 3D Experience",
      summary: "Lazy-loaded React Three Fiber 9 showroom and mannequin rig styling engine with verified Commerce-First fallback.",
      capabilities: [
        "Slot-based mannequin rig combining Outerwear, Top, Bottom, and Footwear garments",
        "AssetStatus governance ensuring only QA-approved GLB models render live",
        "Graceful degradation to curated editorial posters on constrained mobile GPUs",
      ],
    },
    {
      code: "CM-01",
      name: "Catalog, Collections, Pricing & Promotions",
      group: "Commerce, Inventory & Payments",
      summary: "Structured fashion catalog with variant matrices, curated seasonal collections, and server-validated coupon rules.",
      capabilities: [
        "Multi-attribute garment variants (size, colorway, archival edition) with unique SKUs",
        "Server-authoritative pricing engine preventing client-side cart tampering",
        "Time-bound promo coupons with usage caps and minimum IDR spend guards",
      ],
    },
    {
      code: "CM-02",
      name: "4-Layer Atomic Inventory & Stock Movement Ledger",
      group: "Commerce, Inventory & Payments",
      summary: "Deadlock-free variant stock reservation engine backed by an append-only inventory_movements ledger.",
      capabilities: [
        "Sorted variant_id locking eliminates concurrent checkout database deadlocks",
        "Immutable movement types: RECEIPT, RESERVATION, RELEASE, SALE, ADJUSTMENT, RETURN_TO_STOCK",
        "Automated BullMQ expiry worker releases abandoned reservations back to stock",
      ],
    },
    {
      code: "CM-03",
      name: "4-Layer Checkout, Orders & Midtrans Payments",
      group: "Commerce, Inventory & Payments",
      summary: "Idempotent checkout orchestration with Midtrans cryptographic verification and isolated Order/Payment state machines.",
      capabilities: [
        "Mandatory Idempotency-Key enforcement across checkout initiation requests",
        "Midtrans signature validation + active getStatus verification + payment_events dedup",
        "Independent OrderStatus and PaymentStatus machines preventing illegal state jumps",
      ],
    },
    {
      code: "CM-04",
      name: "Shipping, Returns & Verified Reviews",
      group: "Commerce, Inventory & Payments",
      summary: "End-to-end post-purchase lifecycle covering Indonesian shipping rates, RMA returns, and verified customer reviews.",
      capabilities: [
        "Dedicated ShipmentStatus and ReturnStatus state machines with audit history",
        "Return inspection workflow optionally crediting inventory via RETURN_TO_STOCK",
        "Customer self-service return intake and tracking via /account/returns",
      ],
    },
    {
      code: "OP-01",
      name: "Dark Charcoal Admin Console, RBAC & TOTP MFA",
      group: "Admin Ops, RBAC & Workers",
      summary: "Dedicated Next.js 16 operations portal (apps/admin) protecting catalog, CMS, 3D experience, orders, and runtime health.",
      capabilities: [
        "Argon2id credential hashing with mandatory TOTP MFA (/mfa/setup & /mfa/verify)",
        "Fine-grained RBAC roles (/users, /roles) and immutable /audit-logs inspector",
        "Operational runtime dashboard (/ops/runtime) plus CMS & 3D showroom managers",
      ],
    },
    {
      code: "OP-02",
      name: "8-Queue BullMQ 6 Async Worker Fleet",
      group: "Admin Ops, RBAC & Workers",
      summary: "Dedicated apps/worker NestJS 12 + Redis 8 processor isolating high-priority transactional jobs from media pipelines.",
      capabilities: [
        "8 isolated queues: payment, inventory, order, shipping, notification, media, 3d-assets, analytics",
        "Exponential retry backoff and dead-letter visibility for ops triage",
        "Decouples email, GLB optimization, and analytics from checkout API latency",
      ],
    },
  ],
  architecture: [
    { id: "ar-web", label: "Storefront + Admin", sublabel: "Next.js 16 · React 19 · R3F 9", layer: "client" },
    { id: "ar-api", label: "NestJS 12 ESM API", sublabel: "17 Modules · 5 State Machines", layer: "orchestration" },
    { id: "ar-wrk", label: "BullMQ 6 Worker Fleet", sublabel: "8 Redis 8 Queues + Midtrans", layer: "ai" },
    { id: "ar-db", label: "PostgreSQL 18 + S3", sublabel: "Prisma 7 · Atomic Stock Ledger", layer: "data" },
  ],
  invariants: [
    {
      title: "Deadlock-Free Atomic Stock Reservation",
      category: "Concurrency Safety",
      detail: "Multi-item checkouts lock variant rows in deterministic ascending variant_id order and append RESERVATION rows before payment.",
    },
    {
      title: "5 Independent State Machines",
      category: "Domain Integrity",
      detail: "OrderStatus, PaymentStatus, ShipmentStatus, ReturnStatus, and AssetStatus only move via validated transition guards—never raw patches.",
    },
    {
      title: "Idempotent Midtrans Settlement",
      category: "Payment Security",
      detail: "Combines client Idempotency-Key, webhook SHA-512 verification, live Midtrans getStatus confirmation, and payment_events deduplication.",
    },
    {
      title: "Commerce-First 3D Progressive Enhancement",
      category: "UX Resilience",
      detail: "Full catalog discovery, cart, and checkout operate with zero WebGL dependency; 3D Showroom and Outfit Studio degrade gracefully to posters.",
    },
  ],
  techStack: [
    "Next.js 16 + React 19",
    "React Three Fiber 9",
    "NestJS 12 ESM + Express 5",
    "PostgreSQL 18",
    "Prisma 7 (PrismaPg)",
    "Redis 8 + BullMQ 6",
    "Midtrans Gateway",
    "MinIO / R2 S3",
    "Argon2id + TOTP MFA",
    "Turborepo",
  ],
};
