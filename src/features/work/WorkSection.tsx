"use client";

import React, { useMemo } from "react";
import { FEATURED_PROJECTS } from "@/content/projects";
import { hasCaseStudyPage } from "@/domain/case-study";
import { usePortfolioInteractions } from "@/shared/providers/PortfolioInteractionsContext";
import { VelocitySkewMarquee } from "@/shared/motion/velocity-skew-marquee";
import { HorizontalSystemsReel } from "./HorizontalSystemsReel";
import { StickyStackingSystems } from "./StickyStackingSystems";
import { ScrambleArchiveDirectory } from "./ScrambleArchiveDirectory";

const MARQUEE_TOP = [
  "BUILDFLOW 12-MODULE ERP",
  "CRAFTRIG MCP 40 TOOLS",
  "BEYOND-RAG EDGE WORKERS",
  "ARVEN ATOMIC COMMERCE",
  "NEXAPIP SHA-256 VAULT",
] as const;

const MARQUEE_BOTTOM = [
  "SEJURNAL 2026 · 91.67% RECALL",
  "REGISTERED IP (HAKI / DJKI)",
  "ZERO-TOKEN PLAYWRIGHT QA",
  "MQL5 5.0★ · 11 PRODUCTS",
  "21 PROJECTS · 22 VERIFIED CERTS",
] as const;

export interface WorkSectionProps {
  backdrops?: Record<string, React.ReactNode>;
}

/**
 * Chapter 03 Composition — Flagship Systems Scrollytelling:
 * - 3A: GSAP Pinned Horizontal Film Reel for the 5 full `/projects/[slug]` technical case studies.
 * - 3B: Sticky Stacking Depth Cards for the 3 additional flagship live systems.
 * - 3C: Scramble Portfolio Directory wall for the 6 shipped archive utilities.
 * - Velocity-Skew Dual Editorial Marquee bridge into Chapter 04.
 */
export function WorkSection({ backdrops }: WorkSectionProps) {
  const { inspectProject } = usePortfolioInteractions();
  void backdrops;

  const { deepDiveProjects, stackedProjects } = useMemo(() => {
    const deep = FEATURED_PROJECTS.filter((p) => hasCaseStudyPage(p.id));
    const stacked = FEATURED_PROJECTS.filter((p) => !hasCaseStudyPage(p.id));
    return { deepDiveProjects: deep, stackedProjects: stacked };
  }, []);

  return (
    <section
      id="projects"
      aria-label="Chapter 03 — Flagship Systems and Engineering Archive"
      className="relative border-t border-border"
    >
      <HorizontalSystemsReel
        projects={deepDiveProjects}
        onInspectProject={inspectProject}
      />

      <StickyStackingSystems
        projects={stackedProjects}
        onInspectProject={inspectProject}
      />

      <ScrambleArchiveDirectory />

      <VelocitySkewMarquee
        topItems={MARQUEE_TOP}
        bottomItems={MARQUEE_BOTTOM}
        label="Shipped engineering systems kinetic velocity marquee"
      />
    </section>
  );
}
