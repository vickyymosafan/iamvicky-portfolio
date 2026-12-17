import type { FlagshipCaseStudySlug } from "./types";

export const CASE_STUDY_SLUGS: readonly FlagshipCaseStudySlug[] = [
  "buildflow-erp",
  "arven-ecommerce",
  "nexapip-marketplace",
  "mcp-craftrig",
  "beyond-rag",
] as const;

export function isCaseStudySlug(value: string): value is FlagshipCaseStudySlug {
  return (CASE_STUDY_SLUGS as readonly string[]).includes(value);
}

export function hasCaseStudyPage(projectId: string): boolean {
  return isCaseStudySlug(projectId);
}

export function getAdjacentCaseStudySlugs(slug: FlagshipCaseStudySlug): {
  prevSlug: FlagshipCaseStudySlug;
  nextSlug: FlagshipCaseStudySlug;
} {
  const idx = CASE_STUDY_SLUGS.indexOf(slug);
  const total = CASE_STUDY_SLUGS.length;
  return {
    prevSlug: CASE_STUDY_SLUGS[(idx - 1 + total) % total],
    nextSlug: CASE_STUDY_SLUGS[(idx + 1) % total],
  };
}

/**
 * Pure circular previous/next lookup over any slug-keyed case study map.
 */
export function getAdjacentCaseStudies<T>(
  slug: FlagshipCaseStudySlug,
  studies: Record<FlagshipCaseStudySlug, T>
): { prev: T; next: T } {
  const { prevSlug, nextSlug } = getAdjacentCaseStudySlugs(slug);
  return {
    prev: studies[prevSlug],
    next: studies[nextSlug],
  };
}
