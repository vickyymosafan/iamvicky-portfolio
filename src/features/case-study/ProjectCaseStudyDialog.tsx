"use client";

import React, { useId, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Github,
  LockKeyhole,
  X,
} from "lucide-react";
import type { FeaturedProject } from "@/domain/portfolio";
import { ProjectArchitectureDiagram } from "@/features/case-study/ProjectArchitectureDiagram";
import { getReelMeta } from "@/features/work/reel-data";
import { useSmoothScroll } from "@/shared/providers";
import { useNativeDialog } from "@/shared/hooks/useNativeDialog";
import { HOME_COPY, PROJECT_COPY } from "@/content";
import { hasCaseStudyPage } from "@/domain/case-study";

const LINK_KIND_LABEL: Record<FeaturedProject["links"][number]["kind"], string> = {
  github: "Repository",
  live: "Situs langsung",
  profile: "Profil",
};

function ProjectLinkIcon({ kind }: { kind: FeaturedProject["links"][number]["kind"] }) {
  if (kind === "github") return <Github aria-hidden="true" />;
  return <ExternalLink aria-hidden="true" />;
}

interface ProjectCaseStudyDialogProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

/**
 * Native <dialog> "Cinema Dossier" case-study modal:
 * - showModal() supplies top-layer stacking, focus management, Esc and an
 *   inert backdrop; closedby="any" + hook fallback handle light dismiss.
 * - Desktop (>= 900px): a fixed project poster (cutout artwork, title, meta)
 *   beside a scrollable editorial dossier with a pinned action footer.
 * - Mobile / tablet: the same poster stacks above the dossier inside a single
 *   scroll container with a sticky footer; short landscape screens keep the
 *   two-pane layout so the dossier stays readable.
 * - Accents come from the Work reel (emerald, ivory, signal lime, electric
 *   sky, warm coral) so the modal never leaves the portfolio palette.
 */
export function ProjectCaseStudyDialog({
  project,
  onClose,
}: ProjectCaseStudyDialogProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  const { dialogRef, close } = useNativeDialog({
    open: Boolean(project),
    onClose,
    initialFocusRef: closeBtnRef,
    onOpen: pauseScroll,
    onAfterClose: resumeScroll,
  });

  const hasPublicCaseStudy = Boolean(
    project &&
      project.access !== "local-exploration" &&
      hasCaseStudyPage(project.id)
  );
  const copy = project ? PROJECT_COPY[project.id] : null;
  const meta = project ? getReelMeta(project) : null;
  const hasCutoutArtwork = Boolean(meta?.artwork);
  const posterSrc = hasCutoutArtwork && meta ? meta.artwork : project?.image ?? "";
  const decisions = copy?.decisions ?? project?.engineeringDecisions ?? [];
  const primaryLink =
    !hasPublicCaseStudy && project?.links.length ? project.links[0] : null;
  const secondaryLinks = hasPublicCaseStudy
    ? project?.links ?? []
    : project?.links.slice(1) ?? [];
  const themeStyle = meta
    ? ({
        "--case-accent": meta.accent,
        "--case-accent-2": meta.accent2,
      } as React.CSSProperties)
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="native-modal case-modal"
      style={themeStyle}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {project && meta ? (
        <div className="case-shell">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={close}
            aria-label="Tutup dialog studi kasus"
            className="case-close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* ---- Project poster ---- */}
          <div className="case-poster">
            <div className="case-poster-bg" aria-hidden="true">
              <span className="case-poster-glow case-poster-glow--a" />
              <span className="case-poster-glow case-poster-glow--b" />
              <span className="case-poster-grid" />
              <span className="case-poster-ghost">{project.index}</span>
            </div>

            <div className="case-poster-inner">
              <p className="case-poster-kicker">
                <span className="case-poster-dot" aria-hidden="true" />
                <span>Studi kasus {project.index}</span>
              </p>

              <div
                className="case-poster-art"
                data-variant={hasCutoutArtwork ? "cutout" : "still"}
              >
                <Image
                  src={posterSrc}
                  alt=""
                  aria-hidden="true"
                  width={hasCutoutArtwork ? 1152 : 1440}
                  height={hasCutoutArtwork ? 864 : 810}
                  sizes="(min-width: 900px) 23rem, (min-width: 640px) 34vw, 38vw"
                  className="case-art-img"
                  draggable={false}
                />
              </div>

              <div className="case-poster-copy">
                <p className="case-poster-eyebrow">{meta.eyebrow}</p>
                <h2 id={titleId} className="case-title">
                  {project.title}
                </h2>
                <p className="case-subtitle">
                  {copy?.subtitle ?? project.subtitle}
                </p>
                <p className="case-poster-tags">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </p>
              </div>
            </div>
          </div>

          {/* ---- Dossier body ---- */}
          <div className="case-body">
            <div className="case-scroll" data-lenis-prevent>
              {/* Identity summary */}
              <section aria-labelledby={`${titleId}-identity`}>
                <h3 id={`${titleId}-identity`} className="case-kicker">
                  Ringkasan proyek
                </h3>
                <p className="case-lede">{project.summary}</p>
              </section>

              {/* Key metrics */}
              <section aria-labelledby={`${titleId}-metrics`}>
                <h3 id={`${titleId}-metrics`} className="case-kicker">
                  Metrik sumber
                </h3>
                <ul className="case-metrics">
                  {project.metrics.map((metric) => (
                    <li key={metric.label} className="case-metric">
                      <span className="case-metric-value">{metric.value}</span>
                      <span className="case-metric-label">{metric.label}</span>
                      {metric.detail ? (
                        <span className="case-metric-detail">{metric.detail}</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Local-only access notice (no public links) */}
              {project.access === "local-exploration" ? (
                <section
                  aria-labelledby={`${titleId}-access`}
                  className="case-access"
                >
                  <span className="case-access-mark" aria-hidden="true">
                    <LockKeyhole className="h-4 w-4" />
                  </span>
                  <div className="case-access-copy">
                    <p id={`${titleId}-access`} className="case-access-title">
                      {HOME_COPY.work.localExploration}
                    </p>
                    <p className="case-access-detail">
                      {HOME_COPY.work.localExplorationDetail}
                    </p>
                  </div>
                  <span className="case-access-tag">Tanpa link publik</span>
                </section>
              ) : null}

              {/* Problem & approach */}
              <section
                aria-labelledby={`${titleId}-problem`}
                className="case-pillars"
              >
                <h3 id={`${titleId}-problem`} className="sr-only">
                  Masalah dan pendekatan
                </h3>
                <div className="case-pillar">
                  <h4>Tantangan engineering</h4>
                  <p>{copy?.problem ?? project.problem}</p>
                </div>
                <div className="case-pillar case-pillar--alt">
                  <h4>Arsitektur dan delivery</h4>
                  <p>{copy?.solution ?? project.solution}</p>
                </div>
              </section>

              {/* Engineering decisions */}
              <section aria-labelledby={`${titleId}-decisions`}>
                <h3 id={`${titleId}-decisions`} className="case-kicker">
                  Keputusan engineering dan hasil yang diverifikasi
                </h3>
                <ol className="case-decisions">
                  {decisions.map((decision, index) => (
                    <li key={decision} className="case-decision">
                      <span className="case-decision-index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Architecture flow */}
              {project.architecture.length > 0 ? (
                <section aria-labelledby={`${titleId}-architecture`}>
                  <h3 id={`${titleId}-architecture`} className="case-kicker">
                    Arsitektur
                  </h3>
                  <ProjectArchitectureDiagram nodes={project.architecture} />
                </section>
              ) : null}

              {/* Tech stack */}
              <section aria-labelledby={`${titleId}-tech`}>
                <h3 id={`${titleId}-tech`} className="case-kicker">
                  Teknologi yang digunakan
                </h3>
                <ul className="case-tech">
                  {project.tech.map((item) => (
                    <li key={item} className="case-tech-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* External artifacts appendix */}
              {secondaryLinks.length > 0 ? (
                <section aria-labelledby={`${titleId}-links`}>
                  <h3 id={`${titleId}-links`} className="case-kicker">
                    Tautan proyek
                  </h3>
                  <ul className="case-links">
                    {secondaryLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-link"
                        >
                          <span className="case-link-icon">
                            <ProjectLinkIcon kind={link.kind} />
                          </span>
                          <span className="case-link-label">{link.label}</span>
                          <span className="case-link-kind">
                            {LINK_KIND_LABEL[link.kind]}
                          </span>
                          <ArrowUpRight
                            className="case-link-arrow"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            {/* Footer actions */}
            <div className="case-footer">
              {hasPublicCaseStudy || primaryLink ? (
                <div className="case-actions">
                  {hasPublicCaseStudy ? (
                    <Link
                      href={`/projects/${project.id}`}
                      onClick={close}
                      className="case-cta case-cta--primary"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Buka studi kasus lengkap</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : primaryLink ? (
                    <a
                      href={primaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-cta case-cta--primary"
                    >
                      <ProjectLinkIcon kind={primaryLink.kind} />
                      <span>{primaryLink.label}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}

              <button type="button" onClick={close} className="case-dismiss">
                Tutup
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
