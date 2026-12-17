import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const BUILDFLOW_CASE_STUDY: CaseStudyRecord = {
  slug: "buildflow-erp",
  index: "01",
  title: "BuildFlow Construction ERP",
  shortTitle: "BuildFlow ERP",
  subtitle: "12 Core Vertical Slices + 21 Enterprise Extensions for Mid-Size Contractors",
  tagline:
    "Unifying Bill of Quantities (BOQ) budget baselines, 3-way procurement matching, multi-warehouse stock ledgers, offline PWA daily site reports, and double-entry accounting in one calm enterprise workspace.",
  category: "Enterprise Construction ERP",
  year: "2026",
  role: "Lead Full-Stack Architect & UI/UX Designer",
  scopeBadge: "33 NestJS Modules · 34 Dashboard Routes",
  heroImage: "/images/redesign/proj-buildflow-erp.jpg",
  repoUrl: "https://github.com/vickyymosafan/fullstack_buildflow-erp",
  repoLabel: "View BuildFlow Repository",
  stats: [
    {
      value: "12 + 21",
      label: "ERP Modules",
      detail: "12 core slices + 21 enterprise extensions",
    },
    {
      value: "3-Way",
      label: "Procurement Lock",
      detail: "PO · Goods Receipt · Vendor Invoice",
    },
    {
      value: "NUMERIC(18,4)",
      label: "Ledger Precision",
      detail: "Double-entry GL with zero float drift",
    },
    {
      value: "Offline PWA",
      label: "Field Reporting",
      detail: "Site reports, weather & photo queue",
    },
  ],
  storyIntro:
    "Mid-size construction contractors (50 to 300 staff) rarely fail because they lack engineering skill on site. They bleed margin because the job site, purchasing desk, warehouse, and finance office run on four disconnected spreadsheets that only reconcile weeks after materials are poured.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "THE OPERATIONAL BREAKDOWN",
      title: "Closing the Gap Between Field Execution and Financial Truth",
      body: "When an estimator locks a Bill of Quantities (BOQ) at contract signing, every subsequent Purchase Request, site delivery, subcontract progress claim, and journal voucher must stay tied to that baseline. In traditional contractor setups, site supervisors text material requests over chat, warehouses track cement by hand, and Finance discovers a 14% budget overrun only at monthly closing.",
      calloutLabel: "Core Objective",
      calloutValue: "Every rupiah spent on site traces directly back to a locked WBS & BOQ cost code.",
    },
    {
      index: "02",
      eyebrow: "SYSTEM ARCHITECTURE & ASYNC DISCIPLINE",
      title: "Modular Monolith with CQRS & Transactional Outbox",
      body: "Built inside a pnpm + Turborepo workspace, BuildFlow pairs a Next.js 15 App Router web and offline PWA client with a NestJS CQRS REST API and PostgreSQL 16 (UUIDv7 keys, NUMERIC(18,4) financials, NUMERIC(14,4) quantities). Cross-module side effects—such as posting a Goods Receipt to Inventory and triggering an accrual journal in Finance—publish through a PostgreSQL domain_outbox table processed asynchronously by Redis 7 + BullMQ workers.",
      calloutLabel: "Zero Split-Brain",
      calloutValue: "domain_outbox guarantees atomic database commits before BullMQ emits downstream events.",
    },
    {
      index: "03",
      eyebrow: "ENTERPRISE UI/UX & GOVERNANCE",
      title: "Calm Data Density Paired with Segregation of Duties",
      body: "Construction managers review hundreds of BOQ lines and approval queues daily. Instead of loud neon dashboards, BuildFlow applies a calm Slate-and-Navy enterprise design contract with tabular monospace document codes (PR/PROJ-2026/001, PO/2026/10/0042, JV/2026/10/0123). Access is governed by Triple-Tier RBAC scoping (organization -> branch -> project) and strict Segregation of Duties so a requester can never self-approve high-value POs or vendor disbursements.",
      calloutLabel: "RBAC + SoD Matrix",
      calloutValue: "8 operational roles · Argon2id auth · Executive MFA · Append-only audit logs.",
    },
  ],
  designSystem: {
    themeLabel: "Calm Data-Dense Construction Enterprise System",
    philosophy:
      "High legibility across long finance and engineering sessions. Chromatic restraint reserves warm amber and muted crimson strictly for budget overruns, variance holds, and pending approvals.",
    geometryRule: "Structured precision radii: 4px badges & controls, 6px dense inputs, 8px cards, crisp 1px borders.",
    densityRule: "240px collapsible dark navy rail + sticky 64px utility header + 16px modular grid gutter.",
    swatches: [
      { name: "Deep Navy", hex: "#17324D", role: "Navigation Rail & Primary Chrome", onHex: "#FFFFFF" },
      { name: "Steel Blue", hex: "#2F6B9A", role: "Primary CTA & Active Selection", onHex: "#FFFFFF" },
      { name: "Off-White Canvas", hex: "#F4F7FA", role: "Application Viewport Surface", onHex: "#17324D" },
      { name: "Slate Ink", hex: "#2D3D4B", role: "Primary Body & Ledger Copy", onHex: "#FFFFFF" },
      { name: "Sage Approved", hex: "#4D8B70", role: "Matched 3-Way & Approved State", onHex: "#FFFFFF" },
      { name: "Amber Warning", hex: "#C18A3A", role: "Pending Approval & Threshold Alert", onHex: "#FFFFFF" },
      { name: "Muted Crimson", hex: "#B95B5B", role: "BOQ Overrun & Rejected Variance", onHex: "#FFFFFF" },
    ],
    typography: [
      {
        role: "Interface & Hierarchy",
        family: "Inter",
        usage: "Navigation, module headings, dense ERP forms, KPI labels",
        sample: "Executive Project Control · 12 Active Sites",
      },
      {
        role: "Document Codes & Ledgers",
        family: "JetBrains Mono",
        usage: "PR/PO/JV numbering, IDR currency columns, stock quantities (tabular-nums)",
        sample: "PO/2026/10/0042 · IDR 32,000,000,000.0000",
      },
    ],
    uxPrinciples: [
      "Every financial table aligns currency right with tabular numerals to eliminate vertical scanning fatigue.",
      "Approval queues expose BOQ baseline vs. committed spend inline so directors never leave the review drawer.",
      "Mobile Site Operations switches to large 48px touch targets with offline IndexedDB sync badges for low-signal job sites.",
      "Destructive or ledger-posting actions enforce confirmation summaries showing exact debit/credit impact.",
    ],
  },
  uiScreens: [
    {
      id: "buildflow-exec-dashboard",
      tabLabel: "Executive Overview",
      title: "Director KPI Command & Project Health Dashboard",
      routeBadge: "/dashboard · Official Mockup Asset",
      summary:
        "Unifies 12 active projects, IDR 32.0B total contract value, 68% aggregate budget utilization, monthly cash inflow vs. outflow curves, and pending director approvals on one scannable viewport.",
      uxHighlights: [
        "Top KPI strip surfaces contract value, utilization %, and overdue AR immediately above the fold.",
        "Pending Approvals widget keeps director sign-offs one click away with instant PO/PR context.",
        "Deep Navy left rail groups all 12 core modules cleanly without visual clutter.",
      ],
    },
    {
      id: "buildflow-mobile-pwa",
      tabLabel: "Mobile Field PWA",
      title: "Offline-First Daily Site Report (DSR) for Job Sites",
      routeBadge: "/site-ops/daily-reports · Official Mobile Asset",
      summary:
        "Designed for Site Supervisors standing on active scaffolding with unstable 4G signal. Captures weather conditions, active crew and worker headcount, progress notes, and geo-tagged site photos into a resilient offline sync queue.",
      uxHighlights: [
        "Single-column thumb-friendly form with oversized weather & status selectors.",
        "Local draft persistence queues photos and progress payloads until connectivity recovers.",
        "Submits structured DSR/PRJ-01/2026-10-31 entries straight into Project WBS & Executive BI.",
      ],
    },
    {
      id: "buildflow-procurement-3way",
      tabLabel: "3-Way Procurement",
      title: "Interactive PO · Goods Receipt · Invoice Matching & BOQ Control",
      routeBadge: "/procurement/three-way-match · Live UI Simulation",
      summary:
        "Prevents over-billing and ghost deliveries by cross-checking Purchase Order quantities, Warehouse Goods Receipts, and Vendor Invoices against the locked BOQ baseline before Finance can post Accounts Payable.",
      uxHighlights: [
        "Filter live rows by Match Status (Matched, Variance Hold, Awaiting GR) to inspect automated blocks.",
        "Inline BOQ variance telemetry flags unit-price drift before approval reaches Finance.",
        "Enforces Segregation of Duties: creator ID cannot match approver ID above organization threshold.",
      ],
    },
    {
      id: "buildflow-process-erd",
      tabLabel: "Process & ERD",
      title: "6-Stage Construction Lifecycle & Multi-Tenant Conceptual ERD",
      routeBadge: "docs/architecture · Official Blueprint Diagrams",
      summary:
        "Toggle between BuildFlow's end-to-end 6-stage contractor value stream (Acquire -> Close) and its normalized PostgreSQL 16 conceptual domain ERD linking Projects, BOQ Costing, Procurement, Stock, and Double-Entry GL.",
      uxHighlights: [
        "Maps every operational handoff from CRM Lead & Contract down to As-Built Handover.",
        "Visualizes Triple-Tier Tenant scoping (Organization -> Branch -> Project) across core tables.",
        "Serves as the single source of truth shared between NestJS CQRS handlers and Prisma/Drizzle schemas.",
      ],
    },
  ],
  workflowTitle: "End-to-End Construction ERP Workflow",
  workflowSubtitle:
    "How a single project flows through BuildFlow's 6 operational phases—from winning a tender to closing the final account with balanced general ledgers.",
  workflowSteps: [
    {
      step: "01",
      phase: "ACQUIRE",
      title: "Lead Qualification, Tender Proposal & Contract Signing",
      actor: "Sales / Commercial Director",
      userAction:
        "Logs client inquiry in CRM, prepares tender estimate, converts approved proposal into a formal Construction Contract with retention terms and billing milestones.",
      systemAction:
        "Creates scoped project record under organization_id and branch_id, generates immutable contract code, and provisions project workspace roles.",
      guarantee: "All downstream budgets and billings inherit signed contract value and retention rules.",
    },
    {
      step: "02",
      phase: "PLAN",
      title: "WBS Scheduling & BOQ Baseline Lock",
      actor: "Project Manager & Quantity Surveyor",
      userAction:
        "Defines Work Breakdown Structure (WBS), Gantt milestones, and itemized BOQ material, labor, and equipment budgets, then submits baseline for Director lock.",
      systemAction:
        "Freezes versioned BOQ baseline snapshot. Any subsequent scope increase requires a tracked Change Order (Addendum) rather than silent budget edits.",
      guarantee: "Committed cost checks always compare against an auditable, version-locked baseline.",
    },
    {
      step: "03",
      phase: "PROCURE",
      title: "PR -> RFQ Bidding -> PO -> Goods Receipt -> 3-Way Match",
      actor: "Site Engineer, Procurement Mgr & Warehouse Staff",
      userAction:
        "Site raises Purchase Request linked to WBS cost code; Procurement compares vendor RFQ quotes and issues Purchase Order; Warehouse records physical Goods Receipt upon delivery.",
      systemAction:
        "Validates PO + GR + Vendor Invoice within tolerance, appends immutable stock_movements entry, and enqueues domain_outbox event via BullMQ.",
      guarantee: "Segregation of Duties blocks self-approval; mismatched invoices are auto-held before AP posting.",
    },
    {
      step: "04",
      phase: "EXECUTE",
      title: "Offline PWA Daily Site Reports, QC Checklists & HSE Logs",
      actor: "Site Supervisor & HSE Officer",
      userAction:
        "Records daily weather, foreman and labor attendance, physical % progress, QC inspection checklists, NCR defects, and site photos directly on mobile PWA.",
      systemAction:
        "Queues offline entries locally when signal drops, uploads encrypted attachments to private S3/R2 buckets (15-min signed URLs), and updates WBS actual progress.",
      guarantee: "Field progress updates continuously without losing evidence in zero-signal basements or remote sites.",
    },
    {
      step: "05",
      phase: "CONTROL",
      title: "Cost Variance Tracking, Progress Billing & Double-Entry GL",
      actor: "Finance Manager & Cost Controller",
      userAction:
        "Reviews real-time Budget vs. Committed vs. Actual variance, generates client Progress Claim invoices (AR), approves vendor AP releases, and reconciles Treasury cash flow.",
      systemAction:
        "Posts balanced Journal Vouchers (JV/...) directly to Chart of Accounts in PostgreSQL 16 using NUMERIC(18,4) precision inside Serializable/ACID transactions.",
      guarantee: "Database & domain invariant enforces SUM(debit) === SUM(credit) on every posted journal entry.",
    },
    {
      step: "06",
      phase: "CLOSE",
      title: "Final Account, As-Built Archive & Post-Project Handover",
      actor: "Project Director & Document Controller",
      userAction:
        "Closes open NCR punchlists, archives final CAD/BIM As-Built drawings, releases retention billing, and completes handover & contractor performance evaluation.",
      systemAction:
        "Locks project financial period against backdated postings, generates final project profitability statement in Executive BI, and retains append-only audit trail.",
      guarantee: "Complete regulatory and financial audit trail preserved for post-handover warranty and retention release.",
    },
  ],
  moduleGroups: [
    "All",
    "Core Operations",
    "Finance & Supply Chain",
    "Field, QC & Enterprise Extensions",
  ],
  modules: [
    {
      code: "M01",
      name: "Core Platform, Multi-Tenant RBAC & Audit",
      group: "Core Operations",
      summary: "Organization/branch/project hierarchy, 8 role templates, Segregation of Duties rules, Argon2id auth, MFA, and append-only audit logs.",
      capabilities: [
        "Triple-tier tenant isolation (organization_id -> branch_id -> project_id)",
        "Approval matrix with monetary thresholds and creator != approver SoD check",
        "Tamper-evident audit log capturing actor, IP, entity diff, and timestamp",
      ],
    },
    {
      code: "M02",
      name: "CRM, Tender Pipeline & Contracts",
      group: "Core Operations",
      summary: "Client directory, bid/proposal lifecycle, contract milestone management, and Liquidated Damages (LD) exposure simulation.",
      capabilities: [
        "Lead-to-proposal conversion with bid probability and contract value tracking",
        "Contract retention, addendum, and Liquidated Damages (LD) delay simulator",
        "One-click project provisioning upon signed contract status",
      ],
    },
    {
      code: "M03",
      name: "Project Management (WBS, Gantt & Milestones)",
      group: "Core Operations",
      summary: "Hierarchical Work Breakdown Structure linking schedule baselines, physical progress %, and milestone deliverables.",
      capabilities: [
        "Multi-level WBS tree tied to BOQ cost codes and daily site progress",
        "Baseline vs. actual schedule variance and milestone completion gates",
        "Project team roster assignment with branch/site-scoped visibility",
      ],
    },
    {
      code: "M04",
      name: "Cost Estimation & BOQ Control",
      group: "Finance & Supply Chain",
      summary: "Itemized Bill of Quantities baseline locking, real-time Budget vs. Committed vs. Actual variance, and formal Change Orders.",
      capabilities: [
        "Version-locked BOQ baseline preventing unapproved budget drift",
        "Automated pre-commitment budget check on every Purchase Request",
        "Change Order / Variation workflow revising contract and budget ceilings",
      ],
    },
    {
      code: "M05",
      name: "Procurement, RFQ Bidding & 3-Way Matching",
      group: "Finance & Supply Chain",
      summary: "Full procure-to-pay chain from PR and vendor RFQ comparison through PO, Goods Receipt, and automated 3-way invoice verification.",
      capabilities: [
        "Side-by-side vendor quotation comparison and vendor rating history",
        "Strict 3-way match comparing PO, Goods Receipt, and Vendor Invoice",
        "Automated hold status & escalation when price or quantity exceeds tolerance",
      ],
    },
    {
      code: "M06",
      name: "Inventory & Multi-Warehouse Stock Ledger",
      group: "Finance & Supply Chain",
      summary: "Central depot and project site warehouse tracking driven by an immutable stock_movements append-only ledger.",
      capabilities: [
        "Immutable stock_movements ledger (Inbound GR, Site Issue, Inter-Site Transfer)",
        "Real-time stock valuation and low-stock reorder alerts per site",
        "Zero silent balance overwrites—corrections post audited adjustment entries",
      ],
    },
    {
      code: "M07",
      name: "Finance, Double-Entry GL & Treasury",
      group: "Finance & Supply Chain",
      summary: "Chart of Accounts, automated double-entry Journal Vouchers, AR progress billing, AP disbursement, and project P&L.",
      capabilities: [
        "Enforced SUM(debit) === SUM(credit) double-entry ledger with NUMERIC(18,4)",
        "Automated accruals from approved Goods Receipts & subcontract claims",
        "Project profitability dashboard, aging AR/AP, and Treasury cash-flow projection",
      ],
    },
    {
      code: "M08",
      name: "HR, Workforce & Project Timesheets",
      group: "Core Operations",
      summary: "Employee & site foreman directory, site attendance logs, leave workflows, and labor cost allocation back to project WBS.",
      capabilities: [
        "Daily project timesheets charging labor hours directly to WBS cost codes",
        "Attendance, overtime, and leave approval aligned with site calendars",
        "Role-based access syncing HR profiles with ERP authorization scopes",
      ],
    },
    {
      code: "M09",
      name: "Offline PWA Site Operations & Daily Reports",
      group: "Field, QC & Enterprise Extensions",
      summary: "Mobile-first Daily Site Report (DSR) workflow built for offline construction environments with photo evidence and sync recovery.",
      capabilities: [
        "Captures weather, workforce count, equipment hours, and narrative site logs",
        "Offline draft storage with automatic background retry once signal returns",
        "Private S3/R2 photo storage served via short-lived (<= 15 min) signed URLs",
      ],
    },
    {
      code: "M10",
      name: "Document Control, QC/HSE & Executive BI",
      group: "Field, QC & Enterprise Extensions",
      summary: "Versioned CAD/BIM drawings and submittals, QC inspection checklists, NCR defect tracking, HSE incident reports, and BI analytics.",
      capabilities: [
        "Drawing revision control, RFI submittals, and As-Built closeout packs",
        "QC checklists, Non-Conformance Reports (NCR), and HSE safety compliance",
        "Director BI rollup across portfolio margin, S-curves, and cash forecasts",
      ],
    },
    {
      code: "EXT",
      name: "21 Enterprise Extensions (BIM, Subcontractors, Equipment, DR)",
      group: "Field, QC & Enterprise Extensions",
      summary: "Dedicated vertical extensions verified across the repository for scaled construction enterprises.",
      capabilities: [
        "BIM 4D/5D Clash Check & BCF issue topics, Photogrammetry, & IoT Gateway",
        "Subcontractor & Vendor Portal, Equipment Maintenance, & Precast tracking",
        "Joint Operations, Closeout/Handover, Sustainability, & PITR Disaster Recovery drills",
      ],
    },
  ],
  architecture: [
    { id: "bf-web", label: "Next.js 15 + Offline PWA", sublabel: "34 Routes · Calm Enterprise UI", layer: "client" },
    { id: "bf-api", label: "NestJS CQRS REST API", sublabel: "33 Modules · Triple-Tier RBAC", layer: "orchestration" },
    { id: "bf-outbox", label: "Redis 7 + BullMQ Outbox", sublabel: "domain_outbox Event Relay", layer: "ai" },
    { id: "bf-db", label: "PostgreSQL 16 + S3/R2", sublabel: "UUIDv7 · NUMERIC(18,4) GL", layer: "data" },
  ],
  invariants: [
    {
      title: "Balanced Double-Entry Accounting",
      category: "Financial Integrity",
      detail: "Every journal entry requires SUM(debit) === SUM(credit) in PostgreSQL NUMERIC(18,4) arithmetic—zero floating-point rounding drift.",
    },
    {
      title: "Transactional Outbox Event Delivery",
      category: "Async Reliability",
      detail: "Domain events write to domain_outbox inside the exact SQL transaction as state mutations before BullMQ relays cross-module updates.",
    },
    {
      title: "Segregation of Duties (SoD) & Triple-Tier RBAC",
      category: "Security Governance",
      detail: "Every query enforces organization_id -> branch_id -> project_id scoping, Argon2id credentials, Exec MFA, and non-self-approval rules.",
    },
    {
      title: "Immutable Stock & Audit Ledgers",
      category: "Auditability",
      detail: "stock_movements and audit_logs are strictly append-only; inventory adjustments and reversals create new traceable records.",
    },
  ],
  techStack: [
    "Next.js 15 App Router",
    "NestJS CQRS",
    "TypeScript",
    "PostgreSQL 16",
    "Prisma / Drizzle",
    "Redis 7 + BullMQ",
    "MinIO / R2 S3",
    "Turborepo + pnpm",
    "Offline PWA",
    "OpenAPI 3.1",
  ],
};
