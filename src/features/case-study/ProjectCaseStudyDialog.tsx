"use client";

import React, { useId, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CheckCircle2, ExternalLink, Github, X } from "lucide-react";
import type { FeaturedProject } from "@/domain/portfolio";
import { ProjectArchitectureDiagram } from "@/features/case-study/ProjectArchitectureDiagram";
import { useSmoothScroll } from "@/shared/providers";
import { useNativeDialog } from "@/shared/hooks/useNativeDialog";
import { HOME_COPY, PROJECT_COPY } from "@/content";
import { hasCaseStudyPage } from "@/domain/case-study";

interface ProjectCaseStudyDialogProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

/**
 * Native <dialog> Architecture Case Study Modal:
 * - Uses showModal() for built-in top layer, focus management, Esc, and inert backdrop
 * - Uses closedby="any" + Safari pointerdown/pointerup fallback
 * - Uses overscroll-behavior: contain on dialog:modal & dialog::backdrop (zero body scroll lock)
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
  const hasPublicCaseStudy = Boolean(project && project.access !== "local-exploration" && hasCaseStudyPage(project.id));
  const copy = project ? PROJECT_COPY[project.id] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="native-modal"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {project ? (
        <div className="flex max-h-[86dvh] w-full flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-7 sm:py-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="font-bold text-primary">STUDI KASUS {project.index}</span>
                <span className="text-muted">·</span>
                <span className="text-muted">{project.category}</span>
                <span className="text-muted">·</span>
                <span className="text-muted">{project.year}</span>
              </div>
              <h2
                id={titleId}
                className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="font-mono text-xs text-muted">{copy?.subtitle ?? project.subtitle}</p>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
               aria-label="Tutup dialog studi kasus"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-foreground hover:border-primary hover:text-primary cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Dossier Content */}
          <div data-lenis-prevent className="space-y-8 overflow-y-auto px-5 py-6 sm:px-7">
            {/* Identity summary */}
            <section aria-labelledby={`${titleId}-identity`} className="space-y-2">
              <h3
                id={`${titleId}-identity`}
                className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted"
              >
                Ringkasan proyek
              </h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{project.summary}</p>
            </section>

            {/* Key Metrics */}
            <section aria-labelledby={`${titleId}-metrics`} className="space-y-3">
              <h3
                id={`${titleId}-metrics`}
                className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted"
              >
                Metrik sumber
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-border bg-surface-elevated/80 p-4"
                  >
                    <div className="font-heading text-2xl font-bold text-primary">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      {metric.label}
                    </div>
                    {metric.detail ? (
                      <div className="mt-1 text-xs text-muted">{metric.detail}</div>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            {project.access === "local-exploration" ? (
              <section
                aria-labelledby={`${titleId}-access`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-accent-soft/40 p-4"
              >
                <div>
                  <p
                    id={`${titleId}-access`}
                    className="font-mono text-xs font-bold tracking-[0.14em] text-accent"
                  >
                    {HOME_COPY.work.localExploration}
                  </p>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {HOME_COPY.work.localExplorationDetail}
                  </p>
                </div>
                <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[10px] text-accent">
                  MOBILE
                </span>
              </section>
            ) : null}

            {/* Problem & Approach */}
            <section aria-labelledby={`${titleId}-problem`} className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <h3 id={`${titleId}-problem`} className="sr-only">
                Masalah dan pendekatan
              </h3>
              <div className="rounded-xl border border-border bg-background/60 p-4 sm:p-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                  Tantangan engineering
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {copy?.problem ?? project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-4 sm:p-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                  Arsitektur dan delivery
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {copy?.solution ?? project.solution}
                </p>
              </div>
            </section>

            {/* Engineering Decisions */}
            <section aria-labelledby={`${titleId}-decisions`} className="space-y-3">
              <h3
                id={`${titleId}-decisions`}
                className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted"
              >
                Keputusan engineering dan hasil yang diverifikasi
              </h3>
              <ul className="space-y-2.5">
                {(copy?.decisions ?? project.engineeringDecisions).map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-3.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Architecture Flow */}
            {project.architecture.length > 0 ? (
              <section aria-labelledby={`${titleId}-architecture`} className="space-y-3">
                <h3
                  id={`${titleId}-architecture`}
                  className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Arsitektur
                </h3>
                <ProjectArchitectureDiagram nodes={project.architecture} />
              </section>
            ) : null}

            {/* Tech Stack */}
            <section aria-labelledby={`${titleId}-tech`} className="space-y-2.5">
              <h3
                id={`${titleId}-tech`}
                className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted"
              >
                Teknologi yang digunakan
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-elevated/60 px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center gap-2.5">
               {hasPublicCaseStudy ? (
                <Link
                  href={`/projects/${project.id}`}
                  onClick={close}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                   <span>Buka studi kasus lengkap</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-semibold ${
                     hasPublicCaseStudy
                      ? "border border-border-strong bg-surface text-foreground hover:border-primary hover:text-primary"
                      : "bg-primary text-primary-foreground hover:bg-primary-hover"
                  }`}
                >
                  {link.kind === "github" ? (
                    <Github className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-11 items-center rounded-xl border border-border bg-surface px-4 py-2 font-mono text-xs font-medium text-foreground hover:border-primary cursor-pointer"
            >
               Tutup
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
