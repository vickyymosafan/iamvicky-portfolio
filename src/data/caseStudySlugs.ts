export type FlagshipCaseStudySlug =
  | "buildflow-erp"
  | "arven-ecommerce"
  | "nexapip-marketplace"
  | "mcp-craftrig"
  | "beyond-rag";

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
