import React from "react";
import type { CaseStudyRecord, UiScreenImage } from "@/domain/case-study";
import { WORK_REEL } from "@/features/work/reel-data";
import { withShowcaseImages } from "@/features/case-study/showcase-media";
import { CaseStudyTopBar } from "./CaseStudyTopBar";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyStory } from "./CaseStudyStory";
import { CaseStudyShowcase } from "./CaseStudyShowcase";
import { CaseStudyFlow } from "./CaseStudyFlow";
import { CaseStudyModules } from "./CaseStudyModules";
import { CaseStudyArchitecture } from "./CaseStudyArchitecture";
import { CaseStudyClosing } from "./CaseStudyClosing";

interface ProjectCaseStudyPageProps {
  study: CaseStudyRecord;
  prevStudy: CaseStudyRecord;
  nextStudy: CaseStudyRecord;
}

const CASE_STUDY_ACCENTS: Record<
  CaseStudyRecord["slug"],
  { accent: string; accent2: string }
> = {
  "buildflow-erp": { accent: "#7DD3FC", accent2: "#FF8A72" },
  "arven-ecommerce": { accent: "#E9E4DA", accent2: "#7DD3FC" },
  "nexapip-marketplace": { accent: "#C8F970", accent2: "#D7FB94" },
  "mcp-craftrig": { accent: "#C8F169", accent2: "#7DD3FC" },
  "beyond-rag": { accent: "#7DD3FC", accent2: "#FF8A72" },
};

/**
 * Full case-study field notes: real product captures, a short scrollytelling
 * story, the verified workflow, shipped modules, architecture and links.
 * All visible copy is authored in natural Indonesian.
 */
export function ProjectCaseStudyPage({
  study,
  prevStudy,
  nextStudy,
}: ProjectCaseStudyPageProps) {
  const reel = WORK_REEL[study.slug];
  const prevReel = WORK_REEL[prevStudy.slug];
  const nextReel = WORK_REEL[nextStudy.slug];
  const screens = withShowcaseImages(study.uiScreens);
  const prevScreens = withShowcaseImages(prevStudy.uiScreens);
  const nextScreens = withShowcaseImages(nextStudy.uiScreens);
  const hero = screens[0];
  const heroImage: UiScreenImage =
    hero?.images[0] ?? {
      src: study.heroImage,
      width: 1600,
      height: 900,
      kind: "desktop",
      alt: `Visual ${study.title}`,
      caption: study.tagline,
    };
  const accents = CASE_STUDY_ACCENTS[study.slug];
  const accent = accents.accent;
  const accent2 = accents.accent2;
  const storyArtwork = reel?.artwork || heroImage.src;
  const storyMode = reel?.artwork ? "cutout" : "shot";
  const prevArtwork = prevReel?.artwork || prevScreens[0]?.images[0]?.src || "";
  const nextArtwork = nextReel?.artwork || nextScreens[0]?.images[0]?.src || "";

  return (
    <div
      className="study-page"
      style={
        {
          "--study-accent": accent,
          "--study-accent-2": accent2,
        } as React.CSSProperties
      }
    >
      <CaseStudyTopBar study={study} />

      <main id="main-content">
        <CaseStudyHero
          study={study}
          heroImage={heroImage}
          heroRoute={hero?.routeBadge ?? study.category}
          accent={accent}
          accent2={accent2}
        />

        <CaseStudyStory
          storyIntro={study.storyIntro}
          chapters={study.storyChapters}
          artwork={storyArtwork}
          artworkMode={storyMode}
          eyebrow={reel?.eyebrow ?? study.category}
          accent={accent}
          accent2={accent2}
        />

        <CaseStudyShowcase
          study={study}
          screens={screens}
          accent={accent}
          accent2={accent2}
        />

        <CaseStudyFlow
          title={study.workflowTitle}
          subtitle={study.workflowSubtitle}
          steps={study.workflowSteps}
          accent={accent}
          accent2={accent2}
        />

        <CaseStudyModules
          shortTitle={study.shortTitle}
          moduleGroups={study.moduleGroups}
          modules={study.modules}
          accent={accent}
        />

        <CaseStudyArchitecture
          study={study}
          accent={accent}
          accent2={accent2}
        />

        <CaseStudyClosing
          study={study}
          prevStudy={prevStudy}
          nextStudy={nextStudy}
          prevArtwork={prevArtwork}
          nextArtwork={nextArtwork}
        />
      </main>
    </div>
  );
}
