"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight, BookOpen, ExternalLink, Github, Layers } from "lucide-react";
import { hasCaseStudyPage } from "@/domain/case-study";
import type { FeaturedProject } from "@/domain/portfolio";
import {
  RippleButton,
  RippleLink,
  SpotlightOverlay,
  SPRING_TACTILE,
  usePointerSpotlight,
} from "@/shared/motion";

export interface FeaturedProjectCardProps {
  project: FeaturedProject;
  slideIndex: number;
  totalSlides: number;
  isHighlighted: boolean;
  isDesktopHorizontal: boolean;
  onHighlight: (id: string) => void;
  onInspect: (project: FeaturedProject) => void;
}

export function FeaturedProjectCard({
  project,
  slideIndex,
  totalSlides,
  isHighlighted,
  isDesktopHorizontal,
  onHighlight,
  onInspect,
}: FeaturedProjectCardProps) {
  const { ref, onPointerEnter, onPointerMove } = usePointerSpotlight<HTMLDivElement>();
  const primaryLink = project.links[0];
  const hasFullCaseStudy = hasCaseStudyPage(project.id);
  const caseStudyHref = `/projects/${project.id}`;

  return (
    <m.div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      aria-label={`${slideIndex + 1} of ${totalSlides}: ${project.title}`}
      whileHover={{ y: -4 }}
      transition={SPRING_TACTILE}
      onPointerEnter={() => {
        onPointerEnter();
        onHighlight(project.id);
      }}
      onPointerMove={onPointerMove}
      onFocus={() => onHighlight(project.id)}
      className={`studio-spotlight-card group flex shrink-0 flex-col overflow-hidden rounded-2xl ${
        isDesktopHorizontal
          ? "w-[368px] xl:w-[388px]"
          : "w-[84vw] max-w-[348px] snap-start sm:w-[374px] lg:w-[380px]"
      } ${isHighlighted ? "studio-card-featured" : "studio-card"}`}
    >
      <SpotlightOverlay />

      <div className="relative z-10 flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em]">
        <span className="font-bold text-primary">
          {project.index} {"//"} {project.category}
        </span>
        <span className="text-muted">{project.year}</span>
      </div>

      {hasFullCaseStudy ? (
        <div className="relative z-10 aspect-[16/9] w-full overflow-hidden border-b border-border bg-[#0e1117]">
          <Link
            href={caseStudyHref}
            aria-label={`Open full UI/UX and architecture case study for ${project.title}`}
            className="relative block h-full w-full"
          >
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 768px) 86vw, 390px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
          </Link>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-3 rounded-full border border-white/20 bg-[#0b0e15]/90 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f5f6f8]"
          >
            Full UI/UX Page
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-[#0b0e15]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#f5a623]"
          >
            {project.featuredTag}
          </span>
        </div>
      ) : (
        <div className="relative z-10 aspect-[16/9] w-full overflow-hidden border-b border-border bg-[#0e1117]">
          <Image
            src={project.image}
            alt={`Visual showcase for ${project.title}`}
            fill
            sizes="(max-width: 768px) 86vw, 390px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
          <span className="absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-[#0b0e15]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#f5a623]">
            {project.featuredTag}
          </span>
        </div>
      )}

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-3.5 p-4 sm:p-5">
        <div className="space-y-2">
          <div>
            <h3 className="font-heading text-base font-bold leading-snug text-foreground sm:text-lg">
              {hasFullCaseStudy ? (
                <Link href={caseStudyHref} className="hover:text-primary">
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </h3>
            <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
              {project.subtitle}
            </p>
          </div>

          <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {project.tech.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-surface-elevated/80 px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5 pt-1">
          {hasFullCaseStudy ? (
            <Link
              href={caseStudyHref}
              data-case-study-link={project.id}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <RippleButton
              onClick={() => onInspect(project)}
              className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </RippleButton>
          )}

          {primaryLink ? (
            <RippleLink
              href={primaryLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-4 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
            >
              {primaryLink.kind === "github" ? (
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{primaryLink.kind === "live" ? "Live" : "GitHub"}</span>
            </RippleLink>
          ) : null}
        </div>
      </div>
    </m.div>
  );
}
