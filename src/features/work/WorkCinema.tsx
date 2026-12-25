"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as m from "framer-motion/m";
import { AnimatePresence, type MotionProps, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
} from "lucide-react";
import { HOME_COPY, PROJECT_COPY } from "@/content";
import type { FeaturedProject } from "@/domain/portfolio";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";
import { WorkFrameVisual } from "./WorkFrameVisual";
import { getReelMeta } from "./reel-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const WORK_CINEMATIC_QUERY =
  "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeCinematic(onChange: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const query = window.matchMedia(WORK_CINEMATIC_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getCinematicSnapshot() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(WORK_CINEMATIC_QUERY).matches;
}

function getCinematicServerSnapshot() {
  return false;
}

function useWorkCinematicGate() {
  return useSyncExternalStore(
    subscribeCinematic,
    getCinematicSnapshot,
    getCinematicServerSnapshot
  );
}

const COPY_CONTAINER: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const COPY_ITEM: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: ARCHITECTURAL_EASE },
  },
};

interface WorkCinemaProps {
  projects: readonly FeaturedProject[];
  onInspectProject: (project: FeaturedProject) => void;
}

/**
 * "Karya Terpilih" horizontal film reel:
 * - Desktop (fine pointer, motion-safe): a 500svh scroll track pins a 100svh
 *   stage via sticky positioning; GSAP ScrollTrigger scrubs a 5-frame rail
 *   horizontally (5 × 100vw) with a 0.7s scrub and no snap/scroll hijack.
 * - Mobile / tablet / coarse pointer / reduced motion: the same five frames
 *   stack vertically (4:3 artwork above editorial copy), no pinning.
 * - Framer Motion animates only inner content (staggered active copy, artwork
 *   reveal and pointer tilt) so it never competes with GSAP's rail transform.
 */
export function WorkCinema({ projects, onInspectProject }: WorkCinemaProps) {
  const scopeRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isCinematic = useWorkCinematicGate();
  const { scrollTo } = useSmoothScroll();
  const count = projects.length;
  const safeIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;
  const activeProject = projects[safeIndex];
  const activeMeta = activeProject ? getReelMeta(activeProject) : null;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(WORK_CINEMATIC_QUERY, () => {
        if (count < 2) return;
        const q = gsap.utils.selector(scopeRef);
        const scrollEl = q(".work-scroll")[0];
        const rail = q(".work-rail")[0];
        const bar = q(".work-progress-bar")[0] as HTMLElement | undefined;
        if (!scrollEl || !rail) return;

        const lastIndex = count - 1;
        // Shift the rail so the final frame (index count - 1) rests flush
        // against the viewport: 5 equal frames → xPercent -80.
        const shift = -(lastIndex / count) * 100;
        if (bar) bar.style.transform = "scaleX(0)";

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: scrollEl,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              if (bar) bar.style.transform = `scaleX(${progress.toFixed(4)})`;
              const next = Math.min(
                lastIndex,
                Math.max(0, Math.round(progress * lastIndex))
              );
              setActiveIndex(next);
            },
          },
        });

        tl.to({}, { duration: 1 }, 0);
        tl.to(rail, { xPercent: shift, duration: 1 }, 0);

        return () => {
          gsap.set(rail, { clearProps: "transform" });
          if (bar) bar.style.transform = "";
        };
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  // Stacked fallback: keep the HUD + filmstrip in sync while the user scrolls.
  // Track every frame's current visibility ratio in a map (not just the
  // entries changed in this callback) and pick the most-visible frame. This
  // stays accurate for tall stacked frames (e.g. reduced-motion desktop)
  // that can never reach a high single threshold.
  useEffect(() => {
    if (isCinematic || count === 0) return;
    const frames = Array.from(
      scopeRef.current?.querySelectorAll<HTMLElement>(".work-frame") ?? []
    );
    if (!frames.length || typeof IntersectionObserver === "undefined") return;

    const ratios = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (index >= 0 && index < count) {
            ratios.set(index, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
        }
        let bestIndex = -1;
        let bestRatio = 0;
        for (const [index, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestIndex = index;
            bestRatio = ratio;
          }
        }
        if (bestIndex >= 0) setActiveIndex(bestIndex);
      },
      {
        threshold: [0, 0.05, 0.15, 0.3, 0.5, 0.7, 0.9],
        rootMargin: "-12% 0px -20% 0px",
      }
    );

    frames.forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, [count, isCinematic]);

  // Stacked fallback: progress bar reflects the active frame (in the pinned
  // sequence GSAP owns this element's transform directly per scroll frame).
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar || isCinematic || count === 0) return;
    // Skip the brief pre-hydration tick when the cinematic gate is actually
    // active; GSAP owns this element's transform in that mode.
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia(WORK_CINEMATIC_QUERY).matches
    ) {
      return;
    }
    bar.style.transform = `scaleX(${(((safeIndex + 1) / count).toFixed(4))})`;
  }, [count, isCinematic, safeIndex]);

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      const target = ((index % count) + count) % count;
      setActiveIndex(target);

      if (isCinematic) {
        const scrollEl =
          scopeRef.current?.querySelector<HTMLElement>(".work-scroll");
        if (scrollEl) {
          const rect = scrollEl.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const distance = Math.max(0, rect.height - window.innerHeight);
          // Each frame holds the viewport at progress i / (count - 1).
          const progress = count > 1 ? target / (count - 1) : 0;
          scrollTo(Math.round(top + progress * distance), 0);
          return;
        }
      }

      scrollTo(`#work-frame-${target + 1}`, -84);
    },
    [count, isCinematic, scrollTo]
  );

  if (!activeProject || !activeMeta) return null;

  const totalLabel = String(count).padStart(2, "0");

  return (
    <section
      ref={scopeRef}
      id="projects"
      aria-label="Karya terpilih"
      className="work-cinema"
      style={
        {
          "--reel-accent": activeMeta.accent,
          "--reel-accent-2": activeMeta.accent2,
        } as React.CSSProperties
      }
    >
      <div className="work-scroll">
        <div className="work-stage">
          <header className="work-header">
            <div className="work-header-lead">
              <p className="work-kicker">{HOME_COPY.work.eyebrow}</p>
              <h2 className="work-heading">{HOME_COPY.work.title}</h2>
              <p className="work-intro">{HOME_COPY.work.intro}</p>
            </div>
            <div className="work-hud-wrap">
              <p className="work-hud">
                {`REEL ${String(safeIndex + 1).padStart(2, "0")} / ${totalLabel} — ${activeMeta.shortName}`}
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={activeProject.id}
                  className="work-reel-stamp"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                >
                  {`FRAME ${String(safeIndex + 1).padStart(2, "0")} — ${activeMeta.displayTitle}`}
                </m.span>
              </AnimatePresence>
            </div>
          </header>

          <nav aria-label="Navigasi karya terpilih" className="work-nav">
            <div className="work-nav-row">
              <button
                type="button"
                className="work-nav-arrow"
                aria-label="Proyek sebelumnya"
                onClick={() => goTo(safeIndex - 1)}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="work-filmstrip">
                {projects.map((project, index) => {
                  const meta = getReelMeta(project);
                  const current = index === safeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      className="work-film"
                      aria-current={current ? "step" : undefined}
                      aria-label={`Pilih proyek ${meta.displayTitle}`}
                      onClick={() => goTo(index)}
                    >
                      <span className="work-film-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="work-film-name">{meta.shortName}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="work-nav-arrow"
                aria-label="Proyek berikutnya"
                onClick={() => goTo(safeIndex + 1)}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="work-progress" aria-hidden="true">
              <span ref={progressBarRef} className="work-progress-bar" />
            </div>
          </nav>

          <div className="work-rail-viewport">
            <div className="work-rail">
              {projects.map((project, index) => {
                const meta = getReelMeta(project);
                const copy = PROJECT_COPY[project.id];
                const subtitle = copy?.subtitle ?? project.subtitle;
                const summary = copy?.summary ?? project.summary;
                const primaryLink = project.links[0];
                const isLocal = project.access === "local-exploration";
                const active = index === safeIndex;
                const frameLabel = meta.eyebrow;
                const copyMotion: MotionProps = isCinematic
                  ? { initial: false, animate: active ? "show" : "hidden" }
                  : {
                      initial: "hidden",
                      whileInView: "show",
                      viewport: { once: true, amount: 0.25 },
                    };

                return (
                  <article
                    key={project.id}
                    id={`work-frame-${index + 1}`}
                    data-index={index}
                    aria-label={project.title}
                    className="work-frame"
                    data-active={active ? "true" : "false"}
                    inert={isCinematic && !active ? true : undefined}
                    style={
                      {
                        "--reel-accent": meta.accent,
                        "--reel-accent-2": meta.accent2,
                      } as React.CSSProperties
                    }
                  >
                    <div aria-hidden="true" className="work-frame-bg">
                      <span className="work-glow-a" />
                      <span className="work-glow-b" />
                      <span className="work-grid" />
                      <span className="work-ghost">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="work-frame-inner">
                      <WorkFrameVisual
                        artwork={meta.artwork}
                        scene={meta.scene}
                        label={meta.displayTitle}
                        active={active}
                        cinematic={isCinematic}
                        eager={index === 0}
                      />

                      <div className="work-copy">
                        <m.div
                          className="work-copy-inner"
                          variants={COPY_CONTAINER}
                          {...copyMotion}
                        >
                          <m.div variants={COPY_ITEM} className="work-frame-meta">
                            <span className="work-frame-num">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span aria-hidden="true">/</span>
                            <span>{frameLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.year}</span>
                          </m.div>

                          <m.h3 variants={COPY_ITEM} className="work-frame-title">
                            {meta.displayTitle}
                          </m.h3>

                          <m.p variants={COPY_ITEM} className="work-frame-subtitle">
                            {subtitle}
                          </m.p>

                          <m.p variants={COPY_ITEM} className="work-frame-summary">
                            {summary}
                          </m.p>

                          <m.dl variants={COPY_ITEM} className="work-metrics">
                            {project.metrics.slice(0, 3).map((metric) => (
                              <div key={metric.label} className="work-metric">
                                <dt className="work-metric-label">
                                  {metric.label}
                                </dt>
                                <dd className="work-metric-value">
                                  {metric.value}
                                </dd>
                                {metric.detail ? (
                                  <dd className="work-metric-detail">
                                    {metric.detail}
                                  </dd>
                                ) : null}
                              </div>
                            ))}
                          </m.dl>

                          <m.div variants={COPY_ITEM} className="work-tech">
                            {project.tech.slice(0, 4).map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </m.div>

                          <m.div variants={COPY_ITEM} className="work-actions">
                            <button
                              type="button"
                              className="work-cta"
                              aria-label={HOME_COPY.work.openCaseStudy(
                                project.title
                              )}
                              onClick={() => onInspectProject(project)}
                            >
                              Buka studi kasus
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </button>

                            {primaryLink ? (
                              <a
                                className="work-link"
                                href={primaryLink.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {primaryLink.kind === "github" ? (
                                  <Github
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <ExternalLink
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                )}
                                {primaryLink.label}
                              </a>
                            ) : null}

                            {isLocal ? (
                              <p className="work-local">
                                <span
                                  aria-hidden="true"
                                  className="work-local-dot"
                                />
                                <span>
                                  <strong>
                                    {HOME_COPY.work.localExploration}
                                  </strong>{" "}
                                  · {HOME_COPY.work.localExplorationDetail}
                                </span>
                              </p>
                            ) : null}
                          </m.div>
                        </m.div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
