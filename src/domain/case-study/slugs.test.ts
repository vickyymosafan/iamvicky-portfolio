import { describe, expect, it } from "vitest";
import {
  CASE_STUDY_SLUGS,
  getAdjacentCaseStudies,
  getAdjacentCaseStudySlugs,
  hasCaseStudyPage,
  isCaseStudySlug,
  type FlagshipCaseStudySlug,
} from "./index";

describe("case-study slug domain rules", () => {
  it("exposes the 5 canonical flagship slugs in deterministic order", () => {
    expect(CASE_STUDY_SLUGS).toEqual([
      "buildflow-erp",
      "arven-ecommerce",
      "nexapip-marketplace",
      "mcp-craftrig",
      "beyond-rag",
    ]);
  });

  it("validates flagship slugs strictly via isCaseStudySlug and hasCaseStudyPage", () => {
    for (const slug of CASE_STUDY_SLUGS) {
      expect(isCaseStudySlug(slug)).toBe(true);
      expect(hasCaseStudyPage(slug)).toBe(true);
    }

    const invalid = ["", "unknown-project", "BuildFlow-ERP", "buildflow", "arven-ecommerce "];
    for (const value of invalid) {
      expect(isCaseStudySlug(value)).toBe(false);
      expect(hasCaseStudyPage(value)).toBe(false);
    }
  });

  it("resolves circular previous and next slugs at start, middle, and end", () => {
    expect(getAdjacentCaseStudySlugs("buildflow-erp")).toEqual({
      prevSlug: "beyond-rag",
      nextSlug: "arven-ecommerce",
    });

    expect(getAdjacentCaseStudySlugs("nexapip-marketplace")).toEqual({
      prevSlug: "arven-ecommerce",
      nextSlug: "mcp-craftrig",
    });

    expect(getAdjacentCaseStudySlugs("beyond-rag")).toEqual({
      prevSlug: "mcp-craftrig",
      nextSlug: "buildflow-erp",
    });
  });

  it("maps adjacent entries over any slug-indexed record map", () => {
    const studies: Record<FlagshipCaseStudySlug, { id: string }> = {
      "buildflow-erp": { id: "01" },
      "arven-ecommerce": { id: "02" },
      "nexapip-marketplace": { id: "03" },
      "mcp-craftrig": { id: "04" },
      "beyond-rag": { id: "05" },
    };

    expect(getAdjacentCaseStudies("buildflow-erp", studies)).toEqual({
      prev: { id: "05" },
      next: { id: "02" },
    });

    expect(getAdjacentCaseStudies("beyond-rag", studies)).toEqual({
      prev: { id: "04" },
      next: { id: "01" },
    });
  });
});
