import { describe, expect, it } from "vitest";
import {
  filterArchiveProjects,
  filterCertifications,
  filterFeaturedProjects,
  filterProjectsByDiscipline,
  filterSkillGroups,
  type AdditionalProject,
  type CertificationItem,
  type FeaturedProject,
  type SkillGroup,
} from "./index";

const MOCK_FEATURED: FeaturedProject[] = [
  {
    id: "buildflow-erp",
    index: "01",
    title: "BuildFlow ERP",
    subtitle: "Construction ERP",
    category: "Enterprise ERP",
    year: "2026",
    image: "/images/buildflow.webp",
    summary: "ERP summary",
    problem: "Problem",
    solution: "Solution",
    engineeringDecisions: ["Decision"],
    metrics: [{ label: "Modules", value: "12" }],
    tech: ["NestJS", "Next.js"],
    links: [{ label: "Repo", href: "https://example.com/erp", kind: "github" }],
    architecture: [],
    featuredTag: "Enterprise",
  },
  {
    id: "beyond-rag",
    index: "02",
    title: "Beyond-RAG",
    subtitle: "Hybrid Retrieval",
    category: "AI & RAG",
    year: "2025",
    image: "/images/rag.webp",
    summary: "RAG summary",
    problem: "Problem",
    solution: "Solution",
    engineeringDecisions: ["Decision"],
    metrics: [{ label: "Recall", value: "98%" }],
    tech: ["pgvector", "Hono"],
    links: [{ label: "Repo", href: "https://example.com/rag", kind: "github" }],
    architecture: [],
    featuredTag: "AI",
  },
  {
    id: "mcp-craftrig",
    index: "03",
    title: "Craftrig MCP",
    subtitle: "Agent Orchestration",
    category: "MCP & Agentic",
    year: "2026",
    image: "/images/craftrig.webp",
    summary: "MCP summary",
    problem: "Problem",
    solution: "Solution",
    engineeringDecisions: ["Decision"],
    metrics: [{ label: "Tools", value: "40" }],
    tech: ["TypeScript", "SQLite"],
    links: [{ label: "Repo", href: "https://example.com/mcp", kind: "github" }],
    architecture: [],
    featuredTag: "MCP",
  },
  {
    id: "arven-ecommerce",
    index: "04",
    title: "Arven",
    subtitle: "Luxury Storefront",
    category: "Full-Stack",
    year: "2026",
    image: "/images/arven.webp",
    summary: "Storefront summary",
    problem: "Problem",
    solution: "Solution",
    engineeringDecisions: ["Decision"],
    metrics: [{ label: "Checkout", value: "Midtrans" }],
    tech: ["Next.js", "BullMQ"],
    links: [{ label: "Repo", href: "https://example.com/arven", kind: "github" }],
    architecture: [],
    featuredTag: "Commerce",
  },
];

const MOCK_ARCHIVE: AdditionalProject[] = [
  {
    name: "MQL5 Signal Monitor",
    fileCode: "ARC-01",
    category: "Trading & Data",
    tags: ["MQL5", "WebSocket", "PostgreSQL"],
    image: "/images/mql5.webp",
    focus: "Real-time spread & drawdown telemetry for MetaTrader 5 accounts",
    href: "https://example.com/mql5",
  },
  {
    name: "Clinic Booking Portal",
    fileCode: "ARC-02",
    category: "Full-Stack",
    tags: ["Laravel", "MySQL", "Tailwind"],
    image: "/images/clinic.webp",
    focus: "Appointment queue and patient record scheduling",
    href: "https://example.com/clinic",
  },
  {
    name: "PDF Invoice Splitter",
    fileCode: "ARC-03",
    category: "Utilities",
    tags: ["Node.js", "CLI", "PDF"],
    image: "/images/pdf.webp",
    focus: "Batch PDF extraction and OCR naming tool",
    href: "https://example.com/pdf",
  },
];

const MOCK_SKILLS: SkillGroup[] = [
  {
    id: "ai-augmented",
    filterKey: "AI & Agents",
    badge: "AI & Agents",
    label: "AI-Augmented Engineering",
    description: "MCP governance & blueprint PRDs",
    items: ["Craftrig MCP"],
  },
  {
    id: "frontend",
    filterKey: "Frontend",
    badge: "Frontend",
    label: "Frontend Architecture",
    description: "React 19 & Next.js",
    items: ["React 19", "Next.js 16"],
  },
  {
    id: "backend",
    filterKey: "Backend",
    badge: "Backend",
    label: "Backend & APIs",
    description: "NestJS & Hono",
    items: ["NestJS", "Hono"],
  },
];

describe("filterFeaturedProjects", () => {
  it("returns all projects unchanged when category is All", () => {
    const result = filterFeaturedProjects(MOCK_FEATURED, "All");
    expect(result).toBe(MOCK_FEATURED);
    expect(result).toHaveLength(4);
  });

  it("filters projects by exact category while preserving order", () => {
    expect(filterFeaturedProjects(MOCK_FEATURED, "Enterprise ERP").map((p) => p.id)).toEqual([
      "buildflow-erp",
    ]);
    expect(filterFeaturedProjects(MOCK_FEATURED, "AI & RAG").map((p) => p.id)).toEqual([
      "beyond-rag",
    ]);
    expect(filterFeaturedProjects(MOCK_FEATURED, "MCP & Agentic").map((p) => p.id)).toEqual([
      "mcp-craftrig",
    ]);
    expect(filterFeaturedProjects(MOCK_FEATURED, "Full-Stack").map((p) => p.id)).toEqual([
      "arven-ecommerce",
    ]);
  });

  it("returns an empty list when no project matches", () => {
    expect(filterFeaturedProjects([], "AI & RAG")).toEqual([]);
  });
});

describe("filterProjectsByDiscipline", () => {
  it("filters projects by discipline while preserving order", () => {
    expect(filterProjectsByDiscipline(MOCK_FEATURED, "Mobile")).toEqual([]);
    expect(filterProjectsByDiscipline(MOCK_FEATURED, "AI & data").map((p) => p.id)).toEqual([
      "beyond-rag",
    ]);
  });
});

describe("filterArchiveProjects", () => {
  it("returns all items when category is All and query is empty or whitespace", () => {
    expect(filterArchiveProjects(MOCK_ARCHIVE, "All")).toHaveLength(3);
    expect(filterArchiveProjects(MOCK_ARCHIVE, "All", "   ")).toHaveLength(3);
  });

  it("filters by category alone", () => {
    expect(filterArchiveProjects(MOCK_ARCHIVE, "Trading & Data").map((p) => p.fileCode)).toEqual([
      "ARC-01",
    ]);
    expect(filterArchiveProjects(MOCK_ARCHIVE, "Utilities").map((p) => p.fileCode)).toEqual([
      "ARC-03",
    ]);
  });

  it("matches case-insensitive trimmed queries across name, focus, and tags", () => {
    // Match by name
    expect(filterArchiveProjects(MOCK_ARCHIVE, "All", "  clinic ").map((p) => p.fileCode)).toEqual([
      "ARC-02",
    ]);
    // Match by focus
    expect(filterArchiveProjects(MOCK_ARCHIVE, "All", "METATRADER").map((p) => p.fileCode)).toEqual(
      ["ARC-01"]
    );
    // Match by tag
    expect(filterArchiveProjects(MOCK_ARCHIVE, "All", "ocr").map((p) => p.fileCode)).toEqual([
      "ARC-03",
    ]);
    expect(filterArchiveProjects(MOCK_ARCHIVE, "All", "laravel").map((p) => p.fileCode)).toEqual([
      "ARC-02",
    ]);
  });

  it("applies category and search query with AND semantics", () => {
    expect(filterArchiveProjects(MOCK_ARCHIVE, "Full-Stack", "MQL5")).toEqual([]);
    expect(
      filterArchiveProjects(MOCK_ARCHIVE, "Trading & Data", "websocket").map((p) => p.fileCode)
    ).toEqual(["ARC-01"]);
  });
});

describe("filterSkillGroups", () => {
  it("returns all groups when filter is All", () => {
    expect(filterSkillGroups(MOCK_SKILLS, "All")).toBe(MOCK_SKILLS);
  });

  it("returns only matching filterKey groups", () => {
    expect(filterSkillGroups(MOCK_SKILLS, "Frontend").map((g) => g.id)).toEqual(["frontend"]);
    expect(filterSkillGroups(MOCK_SKILLS, "AI & Agents").map((g) => g.id)).toEqual([
      "ai-augmented",
    ]);
  });

  it("returns empty array when no skill group matches filter", () => {
    expect(filterSkillGroups(MOCK_SKILLS, "Languages")).toEqual([]);
  });
});

const MOCK_CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-llm",
    title: "Introduction to Large Language Models",
    issuer: "Google",
    category: "Google Cloud & AI",
    issued: "Mar 2026",
    credentialId: "22928479",
    href: "https://example.com/google-llm",
  },
  {
    id: "codepolitan-nest",
    title: "Nest.js Backend Development",
    issuer: "CODEPOLITAN",
    category: "Full-Stack & Backend",
    issued: "Dec 2025",
    credentialId: "BC8A9DL",
    href: "https://example.com/nest",
  },
  {
    id: "dicoding-ai",
    title: "AI Fundamentals",
    issuer: "Dicoding Indonesia",
    category: "AI & Mobile",
    issued: "Nov 2025",
    credentialId: "NVP7J648OXR0",
    href: "https://example.com/dicoding",
  },
];

describe("filterCertifications", () => {
  it("returns all certifications unchanged when category is All", () => {
    const result = filterCertifications(MOCK_CERTIFICATIONS, "All");
    expect(result).toBe(MOCK_CERTIFICATIONS);
    expect(result).toHaveLength(3);
  });

  it("filters certifications by exact category while preserving order", () => {
    expect(
      filterCertifications(MOCK_CERTIFICATIONS, "Google Cloud & AI").map((c) => c.id)
    ).toEqual(["google-llm"]);
    expect(
      filterCertifications(MOCK_CERTIFICATIONS, "Full-Stack & Backend").map((c) => c.id)
    ).toEqual(["codepolitan-nest"]);
    expect(filterCertifications(MOCK_CERTIFICATIONS, "AI & Mobile").map((c) => c.id)).toEqual([
      "dicoding-ai",
    ]);
  });

  it("returns an empty array when no certification matches", () => {
    expect(filterCertifications([], "Google Cloud & AI")).toEqual([]);
  });
});
