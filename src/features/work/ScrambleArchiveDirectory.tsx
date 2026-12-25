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
 * MotionCraft "Archive Film Gate" — exploded depth stack:
 * - Desktop (fine pointer, motion-safe): a 260svh track pins a 100svh
 *   screening room. GSAP ScrollTrigger pushes the camera along Z and fans an
 *   exploded stack of film frames (translate3d + rotateX + rotateZ) while the
 *   gate, projector beam, film strip and reel react to scroll. This depth/stack
 *   explosion is distinct from the hero camera dive, Cara Kerja vertical dolly,
 *   Karya horizontal reel, Workflow orbital turntable, and the previous archive
 *   contact-sheet crane.
 * - Mobile / tablet / coarse pointer / reduced motion: the active frame sits
 *   flat above its preview, with a touch-friendly selector grid; no pinning.
 * - Framer Motion handles preview swaps, selector entry and active state;
 *   Nano Banana 3 artwork comes from Gemini Web (gate, strip, projector, reel,
 *   vault) and no Three.js is used.
 */
export function ScrambleArchiveDirectory() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategoryFilter>("All");
  const [showAllRows, setShowAllRows] = useState(false);
  const [activeFileCode, setActiveFileCode] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLSpanElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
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
    ? Math.max(
        0,
        visibleProjects.findIndex((item) => item.fileCode === activeProject.fileCode)
      )
    : 0;
  const selectedProgress =
    visibleProjects.length > 1 ? activeIndex / (visibleProjects.length - 1) : 0;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(CINEMATIC_QUERY, () => {
        const track = section.querySelector<HTMLElement>(".archive-track");
        const deck = deckRef.current;
        const reel = reelRef.current;
        const beam = beamRef.current;
        const strip = stripRef.current;
        const bar = progressRef.current;
        if (!track || !deck) return;

        const applyProgress = (raw: number) => {
          const p = Math.min(1, Math.max(0, raw));
          deck.style.setProperty("--arch-spread", `${(0.3 + p * 0.7).toFixed(3)}`);
          deck.style.setProperty("--arch-tilt", `${(9 - p * 16).toFixed(2)}deg`);
          deck.style.setProperty("--arch-z", `${(-70 + p * 120).toFixed(1)}px`);
          deck.style.setProperty("--arch-roll", `${(-2.4 + p * 4.8).toFixed(2)}deg`);
          if (reel) reel.style.setProperty("--arch-reel-rot", `${(p * 240).toFixed(2)}deg`);
          if (beam) beam.style.setProperty("--arch-beam-x", `${(p * 100).toFixed(2)}%`);
          if (strip) strip.style.setProperty("--arch-strip-x", `${(-p * 120).toFixed(1)}px`);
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
          deck.style.removeProperty("--arch-spread");
          deck.style.removeProperty("--arch-tilt");
          deck.style.removeProperty("--arch-z");
          deck.style.removeProperty("--arch-roll");
          if (reel) reel.style.removeProperty("--arch-reel-rot");
          if (beam) beam.style.removeProperty("--arch-beam-x");
          if (strip) strip.style.removeProperty("--arch-strip-x");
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

  const handleSelectorKeyDown = (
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
            <span className="archive-rail archive-rail--top" />
            <span className="archive-rail archive-rail--bottom" />
            <div className="archive-vault-art">
              <Image
                src={ARCHIVE_ART.vault.src}
                alt=""
                width={ARCHIVE_ART.vault.width}
                height={ARCHIVE_ART.vault.height}
                sizes="40vw"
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
                  SCREENING ROOM · {String(visibleProjects.length).padStart(2, "0")} FRAMES
                </p>
              </div>
            </header>

            {activeProject ? (
              <div className="archive-body">
                {/* Exploded film-gate stack (purely visual; selector + preview are accessible) */}
                <div className="archive-visual" aria-hidden="true">
                  <div className="archive-projector-art">
                    <Image
                      src={ARCHIVE_ART.projector.src}
                      alt=""
                      width={ARCHIVE_ART.projector.width}
                      height={ARCHIVE_ART.projector.height}
                      sizes="180px"
                      loading="lazy"
                    />
                  </div>

                  <div className="archive-reel-art">
                    <div ref={reelRef} className="archive-reel-spin">
                      <Image
                        src={ARCHIVE_ART.reel.src}
                        alt=""
                        width={ARCHIVE_ART.reel.width}
                        height={ARCHIVE_ART.reel.height}
                        sizes="160px"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="archive-gate-art">
                    <Image
                      src={ARCHIVE_ART.gate.src}
                      alt=""
                      width={ARCHIVE_ART.gate.width}
                      height={ARCHIVE_ART.gate.height}
                      sizes="46vw"
                      loading="lazy"
                    />
                  </div>

                  <div className="archive-strip-art">
                    <div ref={stripRef} className="archive-strip-move">
                      <Image
                        src={ARCHIVE_ART.strip.src}
                        alt=""
                        width={ARCHIVE_ART.strip.width}
                        height={ARCHIVE_ART.strip.height}
                        sizes="34vw"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="archive-deck-viewport">
                    <div ref={deckRef} className="archive-deck">
                      {visibleProjects.map((item, index) => {
                        const isActive = item.fileCode === activeProject.fileCode;
                        const layer =
                          (index - activeIndex + visibleProjects.length) %
                          visibleProjects.length;
                        const near = layer <= 4;
                        return (
                          <figure
                            key={item.fileCode}
                            className="archive-frame-card"
                            data-active={isActive ? "true" : "false"}
                            data-near={near ? "true" : "false"}
                            style={
                              {
                                "--arch-k": layer,
                                "--arch-dir": layer % 2 === 0 ? -1 : 1,
                              } as React.CSSProperties
                            }
                          >
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 44vw, 84vw"
                              loading="lazy"
                              decoding="async"
                              className="archive-frame-img"
                            />
                            <span className="archive-frame-shade" />
                            <figcaption className="archive-frame-caption">
                              <span className="archive-frame-index">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="archive-frame-label">
                                {isActive ? "NOW SCREENING" : item.category}
                              </span>
                            </figcaption>
                          </figure>
                        );
                      })}
                    </div>
                  </div>

                  <div className="archive-deck-hud">
                    <span>ARCHIVE FILM GATE · 05</span>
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
                        loading="lazy"
                        decoding="async"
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

            {activeProject ? (
              <nav className="archive-selector" aria-label="Pilih proyek arsip">
                <div className="archive-selector-strip">
                  {visibleProjects.map((item, index) => {
                    const isActive = item.fileCode === activeProject.fileCode;
                    return (
                      <m.button
                        key={item.fileCode}
                        type="button"
                        aria-pressed={isActive}
                        aria-label={`Pilih pratinjau ${item.name}`}
                        onClick={() => selectProject(item.fileCode)}
                        onKeyDown={(event) => handleSelectorKeyDown(event, item.fileCode)}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: Math.min(index * 0.025, 0.18),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="archive-selector-item"
                        data-active={isActive ? "true" : "false"}
                      >
                        <span className="archive-selector-thumb">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="96px"
                            className="archive-selector-img"
                          />
                        </span>
                        <span className="archive-selector-copy">
                          <strong>{item.name}</strong>
                          <small>
                            {item.fileCode} · {item.tags.slice(0, 2).join(" · ")}
                          </small>
                        </span>
                        <span className="archive-selector-index" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </m.button>
                    );
                  })}
                </div>
              </nav>
            ) : null}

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
