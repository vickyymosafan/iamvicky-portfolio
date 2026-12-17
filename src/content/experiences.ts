import type { ExperienceItem } from "@/domain/portfolio";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "destino",
    index: "01",
    role: "Web Developer",
    company: "Destino Copytrade",
    period: "Oct 2026",
    locationOrMode: "Client Project · Fintech Web",
    image: "/images/redesign/proj-destino-copytrade.jpg",
    summary:
      "Built the 5-page company profile and financial transparency portal for a TMGM copytrading partner with live market feeds and an interactive risk calculator.",
    highlights: [
      "Shipped 5 responsive pages (Home, Strategies, Performance/PnL Ledger, Risk Calculator, Testimonials) with smooth transitions.",
      "Built Next.js API routes for live market tickers and Myfxbook performance feeds with an automatic fallback dataset.",
      "Created an interactive risk & multiplier calculator so investors can simulate lot sizing clearly.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "API Routes"],
    links: [{ label: "destinocopytrade.com", href: "https://destinocopytrade.com/", kind: "live" }],
  },
  {
    id: "mql5",
    index: "02",
    role: "Algorithmic Trading Developer",
    company: "MQL5 Market",
    period: "Aug 2026 – Oct 2026",
    locationOrMode: "Independent Seller · Quantitative Tooling",
    image: "/images/redesign/proj-mcp-craftrig.jpg",
    summary:
      "Developed, shipped, and maintained 11 commercial MetaTrader 5 trading products for global retail traders, sustaining a 5.0 rating.",
    highlights: [
      "Published 11 products on the official MQL5 Market (2 automated Expert Advisors and 9 custom technical indicators).",
      "Earned a 5.0 / 5.0 customer rating through fast support, bug fixes, feature iterations, and clean releases.",
    ],
    stack: ["MQL5", "MetaTrader 5", "Algorithmic Systems", "Release Management"],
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
    company: "Digital Posyandu · Universitas Muhammadiyah Jember",
    period: "Jul 2026 – Aug 2026",
    locationOrMode: "Healthcare Initiative · Offline-First PWA",
    image: "/images/redesign/proj-digital-posyandu.jpg",
    summary:
      "Engineered an offline-capable elderly health monitoring PWA with automated medical threshold classification and a tested TypeScript REST API.",
    highlights: [
      "Tracks BMI, blood pressure, cholesterol, uric acid, and blood sugar with automated clinical classification and trend charts.",
      "Built Express.js + TypeScript REST API with Prisma, PostgreSQL, httpOnly JWT auth, RBAC, Zod validation, and Jest/Supertest tests.",
      "Implemented Dexie IndexedDB local storage so field cadres can log visits seamlessly without signal.",
    ],
    stack: ["Next.js", "Express.js", "TypeScript", "Prisma", "PostgreSQL", "Dexie", "Jest"],
    links: [
      { label: "Live Demo", href: "https://fe-posyandu-digital.vercel.app/", kind: "live" },
      { label: "Frontend", href: "https://github.com/vickyymosafan/fe_posyandu-digital", kind: "github" },
      { label: "Backend", href: "https://github.com/vickyymosafan/be_posyandu-digital", kind: "github" },
    ],
  },
  {
    id: "antosa",
    index: "04",
    role: "Web Developer Intern",
    company: "PT Antosa Architect",
    period: "Apr 2025 – Jul 2025",
    locationOrMode: "Internship · Architecture & Agency Web",
    image: "/images/redesign/icon-architecture-building.jpg",
    summary:
      "Built SIM Architect, a 3-role architecture project management system, plus the firm's custom PHP MVC company website with automated Railway deployment.",
    highlights: [
      "Delivered 3-role workflow (Admin, Project Staff, Client): task tracking, RAB estimate verification, design vault, and client revision quotas.",
      "Designed a 10-table MySQL database with secure password hashing, session regeneration, and login audit logs.",
      "Shipped the company website on custom PHP MVC + Tailwind CSS with automated GitHub-to-Railway CI/CD.",
    ],
    stack: ["PHP", "Custom MVC", "MySQL", "Tailwind CSS", "Railway"],
    links: [
      { label: "GitHub", href: "https://github.com/vickyymosafan/antosa-architect", kind: "github" },
    ],
  },
  {
    id: "mandiri",
    index: "05",
    role: "Mobile Developer Virtual Intern",
    company: "Bank Mandiri × Rakamin Academy",
    period: "Feb 2025 – Mar 2025",
    locationOrMode: "Virtual Internship · Android / Kotlin",
    image: "/images/redesign/icon-mobile-kotlin.jpg",
    summary:
      "Built the NewsApp Android client in Kotlin integrating external REST news APIs with unit testing and structured GitLab workflows.",
    highlights: [
      "Developed NewsApp mobile news client in Kotlin connected to live REST news endpoints.",
      "Practiced automated unit testing, clean API integration architecture, and disciplined GitLab merge workflows.",
    ],
    stack: ["Kotlin", "Android", "REST API", "Unit Testing", "GitLab"],
    links: [],
  },
];
