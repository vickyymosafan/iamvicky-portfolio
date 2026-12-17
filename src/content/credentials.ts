import type {
  CertificationItem,
  EducationItem,
  HonorAwardItem,
  LeadershipItem,
  PublicationItem,
  SkillGroup,
} from "@/domain/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-augmented",
    filterKey: "AI & Agents",
    badge: "AI & Agents",
    label: "AI-Augmented & MCP Engineering",
    description:
      "Structured Blueprint PRDs, Craftrig MCP autopilot governance, hybrid RAG pipelines, file-sync locking, and zero-token Playwright QA.",
    items: [
      "Craftrig MCP (40 Tools)",
      "Three.js Visual QA MCP",
      "Claude Code & Antigravity",
      "Gemini Vision & Multi-LLM",
      "Hybrid RAG (BM25 + wRRF)",
      "Kahn DAG & SHA-256 Locks",
      "21 Portable Agent Skills",
    ],
  },
  {
    id: "frontend",
    filterKey: "Frontend",
    badge: "Frontend",
    label: "Frontend, 3D & Mobile UI",
    description:
      "Accessible, 60fps motion-crafted web platforms, interactive 3D WebGL worlds, offline-first PWAs, and cross-platform mobile interfaces.",
    items: [
      "React 19",
      "Next.js 16",
      "Three.js / WebGL / Rapier",
      "Flutter & Dart (Riverpod)",
      "Tailwind CSS 4",
      "GSAP & Framer Motion",
      "Offline PWAs & Recharts",
    ],
  },
  {
    id: "backend",
    filterKey: "Backend",
    badge: "Backend",
    label: "Backend, Realtime & Edge APIs",
    description:
      "Clean-boundary REST APIs, edge workers, real-time WebSockets, transactional queues, and modular enterprise services.",
    items: [
      "Node.js",
      "NestJS (CQRS)",
      "Express.js",
      "Hono (Cloudflare Workers)",
      "Laravel 12 + Inertia.js",
      "Socket.IO & WebSockets",
      "Better Auth & OpenAPI RBAC",
    ],
  },
  {
    id: "database",
    filterKey: "Database & Cache",
    badge: "Database & Cache",
    label: "Databases, Vector Search & Cache",
    description:
      "Normalized relational schemas, pgvector semantic indexing, local SQLite WAL / IndexedDB persistence, and sub-second Redis caching.",
    items: [
      "PostgreSQL 16",
      "MySQL",
      "Prisma ORM",
      "Supabase pgvector",
      "Neon Postgres",
      "Redis + BullMQ",
      "SQLite WAL & Dexie.js",
    ],
  },
  {
    id: "languages",
    filterKey: "Languages",
    badge: "Languages",
    label: "Programming Languages",
    description:
      "Polyglot engineering spanning full-stack TypeScript, mobile Kotlin/Dart, algorithmic C++/MQL5, desktop C#, and systems-level Rust.",
    items: [
      "TypeScript",
      "JavaScript",
      "Rust (Learning)",
      "Kotlin",
      "Dart",
      "PHP",
      "Python",
      "C# (.NET WPF)",
      "MQL5 / C++",
    ],
  },
  {
    id: "testing-devops",
    filterKey: "Testing & DevOps",
    badge: "Testing & DevOps",
    label: "Testing, Cloud & Deployment",
    description:
      "Automated API/unit test suites, 13-viewport Playwright visual and WCAG 2.2 AA accessibility audits, Google Cloud analytics, and CI/CD pipelines.",
    items: [
      "Vitest, Jest & Supertest",
      "Playwright + Axe-Core",
      "Google Cloud & LookML",
      "GitHub Actions & GitLab",
      "Vercel Edge",
      "Cloudflare Workers",
      "Railway CI/CD",
    ],
  },
];

export const EDUCATION: readonly EducationItem[] = [
  {
    institution: "Universitas Muhammadiyah Jember",
    degree: "B.S. in Information Systems (Information Security & Assurance)",
    period: "Sep 2022 – Jul 2026",
    highlight: "GPA 3.94 / 4.00",
    detail:
      "Undergraduate thesis on Weighted Reciprocal Rank Fusion Hybrid RAG (published in SEJURNAL 2026), 2 peer-reviewed journal articles, and 1 nationally registered IP copyright (HAKI / DJKI).",
  },
  {
    institution: "Dicoding Academy",
    degree: "Artificial Intelligence Fundamentals Track",
    period: "Aug 2025 – Jan 2026",
    highlight: "ID: NVP7J648OXR0",
    detail:
      "Completed foundational coursework in machine learning pipelines, data modeling, and applied generative AI engineering.",
  },
  {
    institution: "Great Learning",
    degree: "Android Application Development Track",
    period: "Sep 2024 – Feb 2025",
    highlight: "ID: GDJTZFQT",
    detail:
      "Built native Android mobile applications focusing on component lifecycle, REST API integration, and clean UI architecture.",
  },
  {
    institution: "SMAN 1 Situbondo",
    degree: "Natural Sciences Major",
    period: "Jul 2018 – Jun 2020",
    highlight: "SCaNIT Designer · 3 Years",
    detail:
      "Technical Designer at Smasa Computer and Networking IT (SCaNIT) student technology organization.",
  },
] as const;

export const PUBLICATIONS: readonly PublicationItem[] = [
  {
    id: "pub-sejurnal-2026",
    index: "01",
    title: "Hybrid Retrieval Using Reciprocal Rank Fusion (RRF) for Academic Service Chatbots",
    publisher: "SEJURNAL · Jurnal Ilmiah Kajian Multidisipliner",
    date: "Jul 2026",
    metricsBadge: "91.67% Recall · 1.00 MRR · 26× Speedup",
    summary:
      "Peer-reviewed evaluation combining Google Gemini embeddings, Supabase pgvector, BM25 keyword scoring, weighted RRF, Cohere Aya Expanse 32B, and Redis caching—cutting latency from 18.3s to 694ms.",
    href: "https://sejurnal.com/pub/index.php/jikm/article/view/9451",
  },
  {
    id: "pub-abdimas-2024",
    index: "02",
    title: "Digital Marketing Management & Strategy for Institutional School Outreach",
    publisher: "Jurnal Abdimas PHB · Vol. 7 No. 3 (Garuda & ResearchGate Indexed)",
    date: "Jul 2024",
    metricsBadge: "Peer-Reviewed · Vol. 7 No. 3",
    summary:
      "Community engineering and digital strategy publication detailing structured web outreach, brand communication systems, and measurable institutional engagement.",
    href: "https://ejournal.poltekharber.ac.id/index.php/abdimas/article/view/6751",
  },
] as const;

export const HONORS_AWARDS: readonly HonorAwardItem[] = [
  {
    id: "haki-posyandu-2025",
    title: "Registered Intellectual Property Copyright (HAKI / DJKI)",
    issuer: "Directorate General of Intellectual Property (DJKI), Indonesia",
    date: "Sep 2025",
    registryBadge: "Official PDKI · SINTA Indexed",
    summary:
      "National software copyright granted for the Digital Elderly Posyandu Health Module—an offline-first community healthcare PWA featuring patient QR IDs and automated clinical biometric classification.",
    href: "https://pdki-indonesia.dgip.go.id/detail/e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  },
] as const;

const GOOGLE_SKILLS_BADGE_BASE =
  "https://www.skills.google/public_profiles/9bc91f79-a2fd-4b45-88ba-bd3f6da6acb3/badges";

export const CERTIFICATIONS_LIST: readonly CertificationItem[] = [
  {
    id: "google-23497929",
    title: "AI Boost Bites: Content Generation with Gemini Made Easy",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Apr 2026",
    credentialId: "23497929",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/23497929`,
  },
  {
    id: "google-23132862",
    title: "Agent Fundamentals",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "23132862",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/23132862`,
  },
  {
    id: "google-23122015",
    title: "Gen AI: Unlock Foundational Concepts",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "23122015",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/23122015`,
  },
  {
    id: "google-23121785",
    title: "Generate and Edit Media in Agent Platform",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "23121785",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/23121785`,
  },
  {
    id: "google-23117336",
    title: "Enterprise Search on Generative AI App Builder",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "23117336",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/23117336`,
  },
  {
    id: "google-23116556",
    title: "Generative AI for Healthcare",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "23116556",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/23116556`,
  },
  {
    id: "google-23113539",
    title: "Introduction to Looker",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "23113539",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/23113539`,
  },
  {
    id: "google-22993549",
    title: "Prompt Design in Agent Platform",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22993549",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22993549`,
  },
  {
    id: "google-22990584",
    title: "Gen AI: Beyond the Chatbot",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22990584",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22990584`,
  },
  {
    id: "google-22943096",
    title: "AI Infrastructure: Deployment Types",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22943096",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22943096`,
  },
  {
    id: "google-22943004",
    title: "Gemini in Google Drive",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22943004",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22943004`,
  },
  {
    id: "google-22942516",
    title: "The Modern Data Platform and LookML",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22942516",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22942516`,
  },
  {
    id: "google-22936590",
    title: "Responsible AI: Applying AI Principles with Google Cloud",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22936590",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22936590`,
  },
  {
    id: "google-22928479",
    title: "Introduction to Large Language Models",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22928479",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22928479`,
  },
  {
    id: "google-22928080",
    title: "Introduction to Generative AI",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22928080",
    href: `${GOOGLE_SKILLS_BADGE_BASE}/22928080`,
  },
  {
    id: "codepolitan-ZBKJO0R",
    title: "Next.js Full-Stack with Headless CMS",
    issuer: "CODEPOLITAN",
    category: "Full-Stack & Backend",
    issued: "Dec 2025",
    credentialId: "ZBKJO0R",
    href: "https://codepolitan.com/c/ZBKJO0R",
  },
  {
    id: "codepolitan-BC8A9DL",
    title: "Nest.js Backend Development",
    issuer: "CODEPOLITAN",
    category: "Full-Stack & Backend",
    issued: "Dec 2025",
    credentialId: "BC8A9DL",
    href: "https://codepolitan.com/c/BC8A9DL",
  },
  {
    id: "codepolitan-BAYPF51",
    title: "React.js with Hooks & Data Fetching",
    issuer: "CODEPOLITAN",
    category: "Full-Stack & Backend",
    issued: "Dec 2025",
    credentialId: "BAYPF51",
    href: "https://codepolitan.com/c/BAYPF51",
  },
  {
    id: "codepolitan-GET3PNC",
    title: "RESTful APIs with Express.js",
    issuer: "CODEPOLITAN",
    category: "Full-Stack & Backend",
    issued: "Dec 2025",
    credentialId: "GET3PNC",
    href: "https://codepolitan.com/c/GET3PNC",
  },
  {
    id: "asean-ai-2026",
    title: "15 AI Learning Modules for Youth",
    issuer: "ASEAN Foundation",
    category: "AI & Mobile",
    issued: "Feb 2026",
    href: "https://www.aiclassasean.org/certificate/download/eyJpdiI6IkhWam0wOSs4SWV6RHA3aUVncENuUkE9PSIsInZhbHVlIjoiYW1NcDFIbllsWFpDM1YrQzk3SXYwUT09IiwibWFjIjoiNzU2MzE5N2M2YTFjNjRmYzEyZTRjNmYyMDQ5YWQ1Njc4OTE2ODU2ODZlNDQzZTc3ZTM2M2Y1ODFiMzhkODg4ZCIsInRhZyI6IiJ9",
  },
  {
    id: "dicoding-NVP7J648OXR0",
    title: "AI Fundamentals (Belajar Dasar AI)",
    issuer: "Dicoding Indonesia",
    category: "AI & Mobile",
    issued: "Nov 2025",
    credentialId: "NVP7J648OXR0",
    href: "https://www.dicoding.com/certificates/NVP7J648OXR0",
  },
  {
    id: "greatlearning-GDJTZFQT",
    title: "Android Application Development",
    issuer: "Great Learning",
    category: "AI & Mobile",
    issued: "Sep 2024",
    credentialId: "GDJTZFQT",
    href: "https://www.mygreatlearning.com/certificate/GDJTZFQT",
  },
] as const;

export const CERTIFICATIONS = CERTIFICATIONS_LIST.map((item) => item.title);

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Head of MediaTech Department",
    organization: "HIMAFORSI · Universitas Muhammadiyah Jember",
    period: "Aug 2022 – Oct 2024",
    summary:
      "Directed digital media platforms, visual brand identity standards, and technical communication campaigns for Information Systems students.",
    link: "https://www.instagram.com/himaforsi_umjember/",
    linkLabel: "@himaforsi_umjember",
  },
  {
    role: "Guest Speaker & Technical Session Leader",
    organization: "Information Systems Training Program, UMJ",
    period: "2024",
    summary:
      "Delivered workshops on UI design and programming fundamentals while sharing practical software engineering workflows with incoming undergraduates.",
  },
  {
    role: "Event Coordinator",
    organization: "Sisfo Insinco Cybersecurity Design Competition",
    period: "2024",
    summary:
      "Led planning and execution for a cybersecurity-themed design competition, managing logistics, judging rubrics, outreach, and participant operations.",
    link: "https://www.instagram.com/himaforsi_umjember/p/C7dkTyEOkvQ/",
    linkLabel: "Event Highlight",
  },
  {
    role: "Volunteer & Scratch Programming Tutor",
    organization: "Relawan TIK (RTIK) Jember",
    period: "2024",
    summary:
      "Mentored elementary school students in building interactive Scratch games and championed foundational digital literacy at SDN 2 Plalangan.",
    link: "https://www.instagram.com/rtikjember/p/DBDqEn5SpfI/",
    linkLabel: "@rtikjember",
  },
];
