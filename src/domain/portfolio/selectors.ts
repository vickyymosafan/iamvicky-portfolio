import type {
  AdditionalProject,
  ArchiveCategoryFilter,
  CertificationFilter,
  CertificationItem,
  FeaturedCategoryFilter,
  FeaturedProject,
  SkillFilter,
  SkillGroup,
} from "./types";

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
    const categoryMatch = category === "All" || item.category === category;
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
