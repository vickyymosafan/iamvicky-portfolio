"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Film,
  FolderGit2,
  RotateCcw,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as m from "framer-motion/m";
import { ADDITIONAL_PROJECTS } from "@/content/projects";
import { HOME_COPY } from "@/content";
import {
  ARCHIVE_CATEGORIES,
  filterArchiveProjects,
  type ArchiveCategoryFilter,
} from "@/domain/portfolio";
import { ARCHIVE_ASSETS as ARCHIVE_ART } from "./archive-assets";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INITIAL_ARCHIVE_ROWS = 6;
const CINEMATIC_QUERY =
  "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const DISPLAY_CATEGORY: Record<ArchiveCategoryFilter, string> = {
  All: "Semua",
  "AI & data": "AI & data",
  "Full-stack": "Full-stack",
  Mobile: "Mobile",
  Fintech: "Fintech",
  Research: "Riset",
  "Open source": "Open source",
};

/**
 * MotionCraft "Archive Vault" — contact sheet screening room:
 * - Desktop (fine pointer, motion-safe): a tall scroll track pins a 100svh
 *   stage. GSAP ScrollTrigger scrubs a diagonal 2.5D crane across a tilted
 *   contact-sheet wall (translate X/Y + tilt/roll/scale), sweeps the projector
 *   beam and spins the film reel. This is a crane/contact-sheet motion —
 *   distinct from the hero camera dive, Cara Kerja vertical dolly, Karya
 *   horizontal reel, and Workflow orbital turntable.
 * - Mobile / tablet / coarse pointer / reduced motion: a flat responsive
 *   contact grid with the same single preview panel and no pinning.
 * - Framer Motion handles tile lift/layout, preview swaps and the active
 *   spotlight; Nano Banana 3 assets come from Gemini Web (archive-vault,
 *   archive-reel, archive-projector).
 */
export function ScrambleArchiveDirectory() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategoryFilter>("All");
  const [showAllRows, setShowAllRows] = useState(false);
  const [activeFileCode, setActiveFileCode] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  const filteredProjects = useMemo(
    () => filterArchiveProjects(ADDITIONAL_PROJECTS, activeCategory),
    [activeCategory]
  );
  const visibleProjects =
    activeCategory === "All" && !showAllRows
      ? filteredProjects.slice(0, INITIAL_ARCHIVE_ROWS)
      : filteredProjects;
  const counts = useMemo(
    () =>
      Object.fromEntries(
        ARCHIVE_CATEGORIES.map((category) => [
          category,
          filterArchiveProjects(ADDITIONAL_PROJECTS, category).length,
        ])
      ) as Record<ArchiveCategoryFilter, number>,
    []
  );

  const activeProject =
    visibleProjects.find((item) => item.fileCode === activeFileCode) ?? visibleProjects[0];
  const activeIndex = activeProject
    ? visibleProjects.findIndex((item) => item.fileCode === activeProject.fileCode)
    : 0;
  const selectedProgress =
    visibleProjects.length > 1 ? Math.max(0, activeIndex) / (visibleProjects.length - 1) : 0;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(CINEMATIC_QUERY, () => {
        const track = section.querySelector<HTMLElement>(".archive-track");
        const wall = wallRef.current;
        const reel = reelRef.current;
        const beam = beamRef.current;
        const bar = progressRef.current;
        if (!track || !wall) return;

        const applyProgress = (raw: number) => {
          const p = Math.min(1, Math.max(0, raw));
          wall.style.setProperty("--arch-x", `${((0.5 - p) * 8).toFixed(2)}%`);
          wall.style.setProperty("--arch-y", `${((0.5 - p) * 7).toFixed(2)}%`);
          wall.style.setProperty("--arch-roll", `${(-2.2 + p * 4.4).toFixed(2)}deg`);
          wall.style.setProperty("--arch-tilt", `${(15 - p * 6).toFixed(2)}deg`);
          wall.style.setProperty("--arch-scale", `${(1.05 - p * 0.08).toFixed(3)}`);
          if (reel) reel.style.setProperty("--arch-reel-rot", `${(p * 220).toFixed(2)}deg`);
          if (beam) beam.style.setProperty("--arch-beam-x", `${(p * 100).toFixed(2)}%`);
          if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
        };

        const trigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
          onRefresh: (self) => applyProgress(self.progress),
        });
        applyProgress(trigger.progress);

        return () => {
          trigger.kill();
          wall.style.removeProperty("--arch-x");
          wall.style.removeProperty("--arch-y");
          wall.style.removeProperty("--arch-roll");
          wall.style.removeProperty("--arch-tilt");
          wall.style.removeProperty("--arch-scale");
          if (reel) reel.style.removeProperty("--arch-reel-rot");
          if (beam) beam.style.removeProperty("--arch-beam-x");
          if (bar) bar.style.transform = "";
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const selectCategory = (category: ArchiveCategoryFilter) => {
    setActiveCategory(category);
    setShowAllRows(false);
    setActiveFileCode(null);
  };

  const selectProject = (fileCode: string) => {
    setActiveFileCode(fileCode);
  };

  const handleTileKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    fileCode: string
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectProject(fileCode);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="archive"
      aria-label="Arsip proyek"
      className="archive-vault"
      style={{ "--archive-progress": selectedProgress.toFixed(4) } as React.CSSProperties}
    >
      <div className="archive-track">
        <div className="archive-stage">
          <div className="archive-atmosphere" aria-hidden="true">
            <span className="archive-glow archive-glow--a" />
            <span className="archive-glow archive-glow--b" />
            <span className="archive-grid-lines" />
            <span ref={beamRef} className="archive-beam" />
            <span className="archive-grain" />
            <span className="archive-scanline" />
            <span className="archive-vignette" />
            <span className="archive-frame-corners" />
            <span className="archive-sprocket archive-sprocket--left" />
            <span className="archive-sprocket archive-sprocket--right" />
            <div className="archive-vault-art">
              <Image
                src={ARCHIVE_ART.vault.src}
                alt=""
                width={ARCHIVE_ART.vault.width}
                height={ARCHIVE_ART.vault.height}
                sizes="46vw"
                loading="eager"
              />
            </div>
          </div>

          <div className="archive-stage-content">
            <header className="archive-header">
              <div className="archive-header-copy">
                <p className="archive-kicker">
                  <FolderGit2 aria-hidden="true" />
                  <span>{HOME_COPY.archive.eyebrow}</span>
                </p>
                <h2 className="archive-title">{HOME_COPY.archive.title}</h2>
                <p className="archive-intro">{HOME_COPY.archive.intro}</p>
              </div>

              <div className="archive-controls">
                <div
                  role="group"
                  aria-label="Filter arsip proyek"
                  className="archive-filters"
                >
                  {ARCHIVE_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={category === activeCategory}
                      onClick={() => selectCategory(category)}
                      className="archive-filter"
                    >
                      {DISPLAY_CATEGORY[category]}{" "}
                      <span className="archive-filter-count">({counts[category]})</span>
                    </button>
                  ))}
                </div>
                <p className="archive-hud" aria-hidden="true">
                  <Film />
                  CONTACT SHEET · {String(visibleProjects.length).padStart(2, "0")} FRAMES
                </p>
              </div>
            </header>

            {activeProject ? (
              <div className="archive-body">
                <div className="archive-visual">
                  <div className="archive-projector-art" aria-hidden="true">
                    <Image
                      src={ARCHIVE_ART.projector.src}
                      alt=""
                      width={ARCHIVE_ART.projector.width}
                      height={ARCHIVE_ART.projector.height}
                      sizes="180px"
                      loading="eager"
                    />
                  </div>

                  <div className="archive-reel-art" aria-hidden="true">
                    <div ref={reelRef} className="archive-reel-spin">
                      <Image
                        src={ARCHIVE_ART.reel.src}
                        alt=""
                        width={ARCHIVE_ART.reel.width}
                        height={ARCHIVE_ART.reel.height}
                        sizes="160px"
                        loading="eager"
                      />
                    </div>
                  </div>

                  <div className="archive-wall-viewport">
                    <div
                      ref={wallRef}
                      className="archive-wall"
                      data-density={visibleProjects.length > INITIAL_ARCHIVE_ROWS ? "dense" : "normal"}
                    >
                      {visibleProjects.map((item, index) => {
                        const isActive = item.fileCode === activeProject.fileCode;
                        return (
                          <m.button
                            key={item.fileCode}
                            layout
                            type="button"
                            aria-pressed={isActive}
                            aria-label={`Pilih pratinjau ${item.name}`}
                            onClick={() => selectProject(item.fileCode)}
                            onKeyDown={(event) => handleTileKeyDown(event, item.fileCode)}
                            initial={{ opacity: 0, y: 16, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                              duration: 0.34,
                              delay: Math.min(index * 0.028, 0.22),
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="archive-tile"
                            data-active={isActive ? "true" : "false"}
                          >
                            <m.span
                              className="archive-tile-inner"
                              animate={{
                                scale: isActive ? 1.055 : 1,
                                y: isActive ? -4 : 0,
                              }}
                              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            >
                              <span className="archive-tile-media">
                                <Image
                                  src={item.image}
                                  alt=""
                                  fill
                                  sizes="(min-width: 1024px) 15vw, 44vw"
                                  className="archive-tile-img"
                                />
                                <span className="archive-tile-shade" aria-hidden="true" />
                                <span className="archive-tile-index" aria-hidden="true">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                {isActive ? (
                                  <span className="archive-tile-spot" aria-hidden="true" />
                                ) : null}
                              </span>
                              <span className="archive-tile-copy">
                                <strong>{item.name}</strong>
                                <small>
                                  {item.fileCode} · {item.tags.slice(0, 2).join(" · ")}
                                </small>
                              </span>
                            </m.span>
                          </m.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="archive-wall-hud" aria-hidden="true">
                    <span>ARCHIVE REEL · 05</span>
                    <span>
                      FRAME {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(visibleProjects.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <aside
                  className="archive-preview"
                  aria-label={`Pratinjau ${activeProject.name}`}
                >
                  <m.div
                    key={activeProject.fileCode}
                    className="archive-preview-card"
                    initial={{ opacity: 0, y: 16, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="archive-preview-media">
                      <Image
                        key={`${activeProject.fileCode}-img`}
                        src={activeProject.image}
                        alt={`Pratinjau ${activeProject.name}`}
                        fill
                        sizes="(max-width: 1023px) 92vw, 440px"
                        loading="eager"
                        className="archive-preview-img"
                      />
                      <span className="archive-preview-shade" aria-hidden="true" />
                      <span className="archive-preview-code">{activeProject.fileCode}</span>
                      <span className="archive-preview-cat">{activeProject.category}</span>
                    </div>

                    <div className="archive-preview-body">
                      <p className="archive-preview-kicker">
                        <Film aria-hidden="true" />
                        <span>Entri {String(activeIndex + 1).padStart(2, "0")}</span>
                      </p>
                      <h4>{activeProject.name}</h4>
                      <p className="archive-preview-focus">{activeProject.focus}</p>
                      <ul className="archive-preview-tags">
                        {activeProject.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <a
                        href={activeProject.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="archive-preview-link"
                      >
                        <span>{HOME_COPY.archive.open}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </m.div>
                </aside>
              </div>
            ) : (
              <div className="archive-empty">
                <p className="archive-empty-title">{HOME_COPY.archive.empty}</p>
                <button
                  type="button"
                  onClick={() => selectCategory("All")}
                  className="archive-empty-reset"
                >
                  <RotateCcw aria-hidden="true" />
                  <span>{HOME_COPY.archive.reset}</span>
                </button>
              </div>
            )}

            <footer className="archive-footer">
              <div className="archive-expand-wrap">
                {activeCategory === "All" &&
                filteredProjects.length > INITIAL_ARCHIVE_ROWS ? (
                  <button
                    type="button"
                    aria-expanded={showAllRows}
                    onClick={() => {
                      setShowAllRows((value) => !value);
                      setActiveFileCode(null);
                    }}
                    className="archive-expand"
                  >
                    <span>
                      {showAllRows
                        ? "Tampilkan ringkas"
                        : `Tampilkan semua ${filteredProjects.length} proyek`}
                    </span>
                    {showAllRows ? (
                      <ChevronUp aria-hidden="true" />
                    ) : (
                      <ChevronDown aria-hidden="true" />
                    )}
                  </button>
                ) : null}
              </div>

              {activeProject ? (
                <div className="archive-progress-wrap" aria-hidden="true">
                  <span className="archive-progress-label">ARCHIVE REEL</span>
                  <span className="archive-progress">
                    <span ref={progressRef} />
                  </span>
                  <span className="archive-progress-count">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(visibleProjects.length).padStart(2, "0")}
                  </span>
                </div>
              ) : null}
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
