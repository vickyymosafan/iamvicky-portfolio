import "server-only";
import {
  CASE_STUDY_SLUGS,
  getAdjacentCaseStudies as getAdjacentCaseStudiesFromMap,
  hasCaseStudyPage,
  isCaseStudySlug,
  type CaseStudyRecord,
  type FlagshipCaseStudySlug,
} from "@/domain/case-study";
import { ARVEN_CASE_STUDY } from "./arven";
import { BEYOND_RAG_CASE_STUDY } from "./beyond-rag";
import { BUILDFLOW_CASE_STUDY } from "./buildflow";
import { CRAFTRIG_CASE_STUDY } from "./craftrig";
import { NEXAPIP_CASE_STUDY } from "./nexapip";

export {
  CASE_STUDY_SLUGS,
  hasCaseStudyPage,
  isCaseStudySlug,
  type CaseStudyRecord,
  type FlagshipCaseStudySlug,
};

export const CASE_STUDIES: Record<FlagshipCaseStudySlug, CaseStudyRecord> = {
  "buildflow-erp": BUILDFLOW_CASE_STUDY,
  "arven-ecommerce": ARVEN_CASE_STUDY,
  "nexapip-marketplace": NEXAPIP_CASE_STUDY,
  "mcp-craftrig": CRAFTRIG_CASE_STUDY,
  "beyond-rag": BEYOND_RAG_CASE_STUDY,
};

export function getCaseStudyBySlug(slug: string): CaseStudyRecord | null {
  if (!isCaseStudySlug(slug)) return null;
  return CASE_STUDIES[slug];
}

export function getAdjacentCaseStudies(slug: FlagshipCaseStudySlug): {
  prev: CaseStudyRecord;
  next: CaseStudyRecord;
} {
  return getAdjacentCaseStudiesFromMap(slug, CASE_STUDIES);
}
