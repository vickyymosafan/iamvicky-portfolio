import type { ExperienceItem } from "@/domain/portfolio";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "destino",
    index: "01",
    role: "Web Development Engineer",
    company: "Destino Copytrade",
    period: "Oct 2026 – Dec 2026",
    locationOrMode: "Freelance · Remote · Fintech Web",
    image: "/images/redesign/proj-destino-copytrade.jpg",
    summary:
      "Partnered with founder Al Fikri to engineer a 5-page company profile and financial transparency portal for a TMGM copytrading operation with live market tickers and an interactive risk simulator.",
    highlights: [
      "Shipped 5 responsive pages (Home, Trading Strategies, Verified Performance & PnL Ledger, Interactive Risk Calculator, Client Testimonials) in Next.js 16 and React 19.",
      "Engineered Next.js API routes serving live market tickers and Myfxbook performance feeds with deterministic fallback snapshots for uninterrupted availability.",
      "Built an interactive lot-sizing, multiplier, and drawdown simulator enabling investors to evaluate risk exposure transparently.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "API Routes", "Myfxbook"],
    links: [{ label: "destinocopytrade.com", href: "https://destinocopytrade.com/", kind: "live" }],
  },
  {
    id: "mql5",
    index: "02",
    role: "Algorithmic Trading Developer",
    company: "MQL5 Algo Trading",
    period: "Jan 2026 – Dec 2026",
    locationOrMode: "Freelance · Remote · Quantitative Tooling",
    image: "/images/redesign/proj-mcp-craftrig.jpg",
    summary:
      "Designed, published, and maintained 11 commercial MetaTrader 5 algorithmic trading products for international retail traders, sustaining a 5.0 / 5.0 customer rating.",
    highlights: [
      "Shipped 11 commercial products on the official MQL5 Market (2 automated Expert Advisors and 9 custom technical indicators).",
      "Engineered deterministic order execution, position sizing, and drawdown risk controls in C++/MQL5.",
      "Sustained a 5.0 / 5.0 global rating through responsive technical support, continuous bug fixes, and clean release cycles.",
    ],
    stack: ["MQL5", "C++", "MetaTrader 5", "Risk Controls", "Release Engineering"],
    links: [
      {
        label: "MQL5 Profile",
        href: "https://www.mql5.com/en/users/vickymosafan",
        kind: "profile",
      },
    ],
  },
  {
    id: "posyandu",
    index: "03",
    role: "Full-Stack Web Developer",
    company: "Universitas Muhammadiyah Jember · Digital Posyandu",
    period: "Jul 2025 – Aug 2026",
    locationOrMode: "Freelance · Jember, East Java · Hybrid · Registered IP (HAKI)",
    image: "/images/redesign/proj-digital-posyandu.jpg",
    summary:
      "Engineered an offline-first elderly health monitoring PWA—officially registered as Intellectual Property Copyright (HAKI / DJKI)—with patient QR IDs, clinical risk classification, and a tested REST API.",
    highlights: [
      "Tracks BMI, blood pressure, cholesterol, uric acid, and blood glucose with automated clinical risk classification, patient QR scanning, and Recharts trend analytics.",
      "Built an Express.js + TypeScript REST API with Prisma, PostgreSQL, httpOnly cookie JWT auth, Admin & Health Officer RBAC, Zod validation, and Jest/Supertest suites.",
      "Implemented Dexie.js IndexedDB offline persistence so field health officers can log checkups reliably without mobile connectivity.",
    ],
    stack: ["Next.js", "Express.js", "TypeScript", "Prisma", "PostgreSQL", "Dexie.js", "Jest"],
    links: [
      { label: "Live Demo", href: "https://posyandu-digital.vercel.app", kind: "live" },
      {
        label: "IP Registry (PDKI)",
        href: "https://pdki-indonesia.dgip.go.id/detail/e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        kind: "profile",
      },
      { label: "Frontend", href: "https://github.com/vickyymosafan/fe_posyandu-digital", kind: "github" },
      { label: "Backend", href: "https://github.com/vickyymosafan/be_posyandu-digital", kind: "github" },
    ],
  },
  {
    id: "antosa",
    index: "04",
    role: "Full-Stack Web Developer Intern",
    company: "PT Antosa Architect",
    period: "Apr 2025 – Jul 2025",
    locationOrMode: "Internship · Jember, East Java · Hybrid",
    image: "/images/redesign/icon-architecture-building.jpg",
    summary:
      "Built SIM Architect, a 3-role architecture project management platform, alongside the firm's custom PHP MVC corporate website with automated Railway deployment.",
    highlights: [
      "Delivered a 3-role workflow (Admin, Project Staff, Client) covering milestone tracking, Bill of Quantities & Cost Estimate verification audit logs, design vaults, and revision quotas.",
      "Designed a normalized 10-table MySQL database hardened with password hashing, session regeneration, and login audit logging.",
      "Shipped the corporate site using custom PHP MVC and Tailwind CSS with automated GitHub-to-Railway CI/CD pipelines.",
    ],
    stack: ["PHP", "Custom MVC", "MySQL", "Tailwind CSS", "Railway CI/CD"],
    links: [
      { label: "GitHub", href: "https://github.com/vickyymosafan/antosa-architect", kind: "github" },
    ],
  },
  {
    id: "mandiri",
    index: "05",
    role: "Mobile Apps Developer Virtual Intern",
    company: "PT Bank Mandiri (Persero) Tbk. × Rakamin Academy",
    period: "Feb 2025 – Mar 2025",
    locationOrMode: "Virtual Internship · Remote · Android / Kotlin",
    image: "/images/redesign/icon-mobile-kotlin.jpg",
    summary:
      "Engineered the NewsApp native Android client in Kotlin integrating live external REST news APIs with automated unit testing and structured GitLab merge workflows.",
    highlights: [
      "Developed the native Android NewsApp client in Kotlin connected to live REST news endpoints with clean repository separation.",
      "Practiced automated unit testing, resilient network state handling, and disciplined GitLab merge-request workflows.",
    ],
    stack: ["Kotlin", "Android", "REST API", "Unit Testing", "GitLab"],
    links: [],
  },
];
