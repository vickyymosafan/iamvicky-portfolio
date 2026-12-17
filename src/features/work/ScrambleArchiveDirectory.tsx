"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp, FolderGit2 } from "lucide-react";
import { ADDITIONAL_PROJECTS } from "@/content/projects";
import {
  ARCHIVE_CATEGORIES,
  filterArchiveProjects,
  type ArchiveCategoryFilter,
} from "@/domain/portfolio";
import { DecodeText } from "@/shared/motion/motioncraft-primitives";

const INITIAL_ARCHIVE_ROWS = 7;

/**
 * MotionCraft Paket A — `scramble-portfolio-directory`:
 * - Brutalist typographic directory wall covering all 13 shipped archive repositories & apps
 *   (bringing the portfolio total to 21 verified LinkedIn projects).
 * - Hovering/focusing any row triggers a 340ms width-pinned A-Z character decode and updates
 *   the sticky preview dossier cleanly with zero overlaps.
 */
export function ScrambleArchiveDirectory() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategoryFilter>("All");
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [showAllRows, setShowAllRows] = useState(false);

  const filteredProjects = useMemo(
    () => filterArchiveProjects(ADDITIONAL_PROJECTS, activeCategory),
    [activeCategory]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<ArchiveCategoryFilter, number> = {
      All: ADDITIONAL_PROJECTS.length,
      "Full-Stack": 0,
      "Trading & Data": 0,
      Utilities: 0,
    };
    for (const item of ADDITIONAL_PROJECTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const shouldTruncate =
    activeCategory === "All" && !showAllRows && filteredProjects.length > INITIAL_ARCHIVE_ROWS;
  const visibleProjects = shouldTruncate
    ? filteredProjects.slice(0, INITIAL_ARCHIVE_ROWS)
    : filteredProjects;

  const safeIdx = Math.min(hoveredIdx, Math.max(0, visibleProjects.length - 1));
  const activeItem = visibleProjects[safeIdx] ?? visibleProjects[0];

  return (
    <div id="archive" className="relative border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Pure Domain Category Filters */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>03C // SCRAMBLE PORTFOLIO DIRECTORY ({ADDITIONAL_PROJECTS.length} ARCHIVE APPS)</span>
            </div>
            <h3 className="font-heading text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-4xl">
              3D Worlds, MCP Tools &amp;{" "}
              <span className="text-primary">Shipped Engineering Archive.</span>
            </h3>
          </div>

          <div
            role="group"
            aria-label="Filter archive projects by category"
            className="flex flex-wrap gap-2"
          >
            {ARCHIVE_CATEGORIES.map((category) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveCategory(category);
                    setHoveredIdx(0);
                    setShowAllRows(false);
                  }}
                  className={`min-h-10 cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface/80 text-muted hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  {category} ({categoryCounts[category]})
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Col Directory Index + Sticky Preview Dossier */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Scramble Index Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {visibleProjects.map((item, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <a
                    key={item.fileCode}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    className={`group flex min-h-20 flex-col justify-between gap-2 px-3 py-4 transition-colors sm:flex-row sm:items-center sm:px-4 ${
                      isSelected
                        ? "bg-primary-soft/55 text-foreground"
                        : "bg-transparent text-ink-secondary hover:bg-surface/70"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="w-6 shrink-0 font-chamfer text-xs font-bold text-primary">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
                          <DecodeText text={item.name} triggerOnHover durationMs={340} />
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-muted">
                          <span className="text-accent">{item.fileCode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.tags.join(" · ")}</span>
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                      <span>Open</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                );
              })}
            </div>

            {activeCategory === "All" && filteredProjects.length > INITIAL_ARCHIVE_ROWS ? (
              <div className="mt-5 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => setShowAllRows((prev) => !prev)}
                  aria-expanded={showAllRows}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                >
                  {showAllRows ? (
                    <>
                      <span>Show Compact Archive</span>
                      <ChevronUp className="h-4 w-4 text-primary" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Show All {filteredProjects.length} Archive Projects</span>
                      <ChevronDown className="h-4 w-4 text-primary" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </div>

          {/* Sticky Live Preview Dossier */}
          {activeItem ? (
            <aside className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="mc-liquid-glass mc-chamfer-panel overflow-hidden p-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-strong/70 bg-background">
                  <Image
                    key={activeItem.fileCode}
                    src={activeItem.image}
                    alt={`${activeItem.name} visual preview`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 440px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 rounded-md border border-primary/40 bg-background/85 px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
                    {activeItem.fileCode}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-heading text-xl font-bold text-foreground">
                      {activeItem.name}
                    </h4>
                    <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-accent">
                      {activeItem.category}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {activeItem.focus}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {activeItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={activeItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 font-mono text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
