import type { FeaturedProject } from "@/domain/portfolio";

export interface WorkReelMeta {
  /** Short editorial headline shown inside each reel frame. */
  displayTitle: string;
  /** Compact label used by the filmstrip nav and HUD. */
  shortName: string;
  /** Small mono kicker: discipline · focus. */
  eyebrow: string;
  /** Primary project accent (CTA, metric value, active nav). */
  accent: string;
  /** Secondary accent for glows and progress gradient. */
  accent2: string;
  /** Transparent 4:3 artwork in public/assets. */
  artwork: string;
  /** Index of the hand-built SVG scene used when artwork fails. */
  scene: number;
}

export const WORK_REEL: Record<string, WorkReelMeta> = {
  kora: {
    displayTitle: "Kora",
    shortName: "Kora",
    eyebrow: "Mobile · Audio intelligence",
    accent: "#C8F169",
    accent2: "#7DD3FC",
    artwork: "/assets/work-01-kora.webp",
    scene: 0,
  },
  "hybrid-rag-thesis": {
    displayTitle: "Hybrid RAG",
    shortName: "Hybrid RAG",
    eyebrow: "AI & RAG · Riset terbit",
    accent: "#7DD3FC",
    accent2: "#C8F169",
    artwork: "/assets/work-02-hybrid-rag.webp",
    scene: 1,
  },
  "beyond-rag": {
    displayTitle: "Beyond RAG",
    shortName: "Beyond RAG",
    eyebrow: "AI & RAG · Agentic search",
    accent: "#7DD3FC",
    accent2: "#FF8A72",
    artwork: "/assets/work-03-beyond-rag.webp",
    scene: 2,
  },
  "mcp-craftrig": {
    displayTitle: "Craftrig MCP",
    shortName: "Craftrig MCP",
    eyebrow: "MCP & Agentic · Governance",
    accent: "#C8F169",
    accent2: "#7DD3FC",
    artwork: "/assets/work-04-craftrig-mcp.webp",
    scene: 3,
  },
  "buildflow-erp": {
    displayTitle: "BuildFlow ERP",
    shortName: "BuildFlow ERP",
    eyebrow: "Enterprise ERP · Konstruksi",
    accent: "#7DD3FC",
    accent2: "#FF8A72",
    artwork: "/assets/work-05-buildflow-erp.webp",
    scene: 4,
  },
};

export function getReelMeta(
  project: Pick<FeaturedProject, "id" | "title" | "index">
): WorkReelMeta {
  const known = WORK_REEL[project.id];
  if (known) return known;
  const sceneCandidate = Number.parseInt(project.index, 10) - 1;
  return {
    displayTitle: project.title,
    shortName: project.title,
    eyebrow: "Karya terpilih",
    accent: "#C8F169",
    accent2: "#7DD3FC",
    artwork: "",
    scene: Number.isFinite(sceneCandidate) ? Math.abs(sceneCandidate) % 5 : 0,
  };
}
