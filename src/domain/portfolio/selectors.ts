import type {
  AdditionalProject,
  ArchiveCategoryFilter,
  CertificationFilter,
  CertificationItem,
  FeaturedCategoryFilter,
  FeaturedProjectCategory,
  FeaturedProject,
  ProjectDiscipline,
  SkillFilter,
  SkillGroup,
} from "./types";

export const PROJECT_DISCIPLINES = [
  "All",
  "AI & data",
  "AI systems",
  "Full-stack",
  "Enterprise",
  "Mobile",
] as const;

export type ProjectDisciplineFilter = (typeof PROJECT_DISCIPLINES)[number];

const DISCIPLINE_BY_CATEGORY: Partial<Record<FeaturedProjectCategory, ProjectDiscipline>> = {
  "AI & RAG": "AI & data",
  "MCP & Agentic": "AI systems",
  "Full-Stack": "Full-stack",
  "Enterprise ERP": "Enterprise",
  Mobile: "Mobile",
};

/**
 * Filters flagship portfolio projects by category while preserving order.
 */
export function filterFeaturedProjects(
  projects: readonly FeaturedProject[],
  category: FeaturedCategoryFilter
): readonly FeaturedProject[] {
  if (category === "All") return projects;
  return projects.filter((project) => project.category === category);
}

export function filterProjectsByDiscipline(
  projects: readonly FeaturedProject[],
  discipline: ProjectDisciplineFilter
): readonly FeaturedProject[] {
  if (discipline === "All") return projects;
  return projects.filter(
    (project) => (project.discipline ?? DISCIPLINE_BY_CATEGORY[project.category]) === discipline
  );
}

/**
 * Filters archive projects by category and optional case-insensitive search query
 * across project name, engineering focus, and tags.
 */
export function filterArchiveProjects(
  projects: readonly AdditionalProject[],
  category: ArchiveCategoryFilter,
  query = ""
): AdditionalProject[] {
  const normalizedQuery = query.trim().toLowerCase();
  return projects.filter((item) => {
    const searchText = `${item.name} ${item.focus} ${item.tags.join(" ")} ${item.href}`.toLowerCase();
    const categoryMatch = category === "All" ||
      (category === "AI & data" && /\b(ai|rag|mcp|gemini|three\.js|webgl)\b/.test(searchText)) ||
      (category === "Full-stack" && item.category === "Full-Stack") ||
      (category === "Mobile" && /mobile|flutter|android|kotlin|dart/.test(searchText)) ||
      (category === "Fintech" && /trading|mql5|market|finance|pos|payment/.test(searchText)) ||
      (category === "Research" && /research|academic|paper|analysis/.test(searchText)) ||
      (category === "Open source" && item.href.includes("github.com"));
    if (!categoryMatch) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.focus.toLowerCase().includes(normalizedQuery) ||
      item.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  });
}

/**
 * Filters technical stack skill groups by domain filter key.
 */
export function filterSkillGroups(
  groups: readonly SkillGroup[],
  filter: SkillFilter
): readonly SkillGroup[] {
  if (filter === "All") return groups;
  return groups.filter((group) => group.filterKey === filter);
}

/**
 * Filters verified certifications by category while preserving order.
 */
export function filterCertifications(
  items: readonly CertificationItem[],
  category: CertificationFilter
): readonly CertificationItem[] {
  if (category === "All") return items;
  return items.filter((item) => item.category === category);
}
