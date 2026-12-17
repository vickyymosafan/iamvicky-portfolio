import type { EducationItem, LeadershipItem, SkillGroup } from "@/domain/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-augmented",
    filterKey: "AI & Agents",
    badge: "AI & Agents",
    label: "AI-Augmented Engineering",
    description: "Structured Blueprint PRDs, Craftrig MCP autopilot governance, file-sync locking, and zero-token Playwright QA that amplify delivery without losing rigor.",
    items: [
      "Craftrig MCP (40 Tools)",
      "Claude Code & Antigravity",
      "Blueprint PRDs & Linter",
      "Kahn DAG & File Locks",
      "21 Portable Agent Skills",
      "Zero-Token Playwright QA",
    ],
  },
  {
    id: "frontend",
    filterKey: "Frontend",
    badge: "Frontend",
    label: "Frontend Architecture",
    description: "Fast, accessible, motion-crafted web interfaces and offline-capable PWAs built with modern React.",
    items: ["React 19", "Next.js 16", "Vue.js", "Tailwind CSS 4", "Framer Motion", "PWA & Recharts"],
  },
  {
    id: "backend",
    filterKey: "Backend",
    badge: "Backend",
    label: "Backend & APIs",
    description: "Clean-boundary REST APIs, edge workers, transactional queues, and modular enterprise services.",
    items: ["Node.js", "NestJS", "Express.js", "Hono", "Laravel", "OpenAPI & RBAC"],
  },
  {
    id: "database",
    filterKey: "Database & Cache",
    badge: "Database & Cache",
    label: "Database, Vector & Cache",
    description: "Relational schemas, pgvector semantic search, offline IndexedDB, and sub-second Redis caching.",
    items: [
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Supabase pgvector",
      "Neon Postgres",
      "Redis + BullMQ",
      "IndexedDB (Dexie)",
    ],
  },
  {
    id: "languages",
    filterKey: "Languages",
    badge: "Languages",
    label: "Programming Languages",
    description: "Polyglot engineering across full-stack web, backend services, mobile apps, and trading scripts.",
    items: ["TypeScript", "JavaScript", "PHP", "Python", "HTML & CSS", "Kotlin", "MQL5"],
  },
  {
    id: "testing-devops",
    filterKey: "Testing & DevOps",
    badge: "Testing & DevOps",
    label: "Testing & Deployment",
    description: "Automated API suites, 13-viewport Playwright visual QA, and reliable cloud/edge deployments.",
    items: [
      "Jest & Supertest",
      "Playwright QA",
      "GitHub Actions",
      "Git & GitLab",
      "Vercel Edge",
      "Cloudflare Workers",
      "Railway",
    ],
  },
];

export const EDUCATION: readonly EducationItem[] = [
  {
    institution: "Universitas Muhammadiyah Jember",
    degree: "Bachelor of Information Systems",
    period: "2022 – 2026",
    highlight: "GPA 3.94 / 4.00",
    detail:
      "Thesis: Implementation of Hybrid Retrieval Using Weighted Reciprocal Rank Fusion in an Academic Chatbot",
  },
  {
    institution: "SMAN 1 Situbondo",
    degree: "Science Major",
    period: "2018 – 2020",
    highlight: "ScanIT Designer · 3 Years",
    detail:
      "Designer at Smasa Computer and Networking IT (ScanIT) student technology organization.",
  },
] as const;

export const CERTIFICATIONS = [
  "Agent Fundamentals",
  "Enterprise Search on Generative AI App Builder",
  "Generate and Edit Media in Vertex AI",
  "Gen AI: Unlock Foundational Concept",
  "Generative AI for Healthcare",
  "AI Boost Bites",
  "Content Generation with Gemini Made Easy",
  "The Modern Data Platform and LookML",
] as const;

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Head of MediaTech Department",
    organization: "HIMAFORSI UMJ",
    period: "2022 – 2024",
    summary:
      "Led digital media platforms, brand identity consistency, and communication campaigns for Information Systems students.",
    link: "https://www.instagram.com/himaforsi_umjember/",
  },
  {
    role: "Guest Speaker & Session Leader",
    organization: "Information Systems Diklat, UM Jember",
    period: "2024",
    summary:
      "Taught design and programming fundamentals and shared practical software engineering lessons with incoming students.",
  },
  {
    role: "Event Coordinator",
    organization: "Sisfo Insinco",
    period: "2024",
    summary:
      "Directed a cybersecurity-themed design competition covering logistics, judging criteria, participant comms, and outreach.",
  },
  {
    role: "Volunteer & Programming Tutor",
    organization: "Relawan TIK Jember (RTIK)",
    period: "2024",
    summary:
      "Mentored 5th-grade students building Scratch games and promoted digital literacy at SDN 2 Plalangan.",
  },
];

