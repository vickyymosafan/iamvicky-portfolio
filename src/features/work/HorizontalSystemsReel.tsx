"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, BookOpen, ExternalLink, Github, Layers } from "lucide-react";
import type { FeaturedProject } from "@/domain/portfolio";
import { hasCaseStudyPage } from "@/domain/case-study";
import { DecodeText } from "@/shared/motion/motioncraft-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HorizontalSystemsReelProps {
  projects: readonly FeaturedProject[];
  onInspectProject: (project: FeaturedProject) => void;
}

/**
 * MotionCraft Paket A — `gsap-horizontal-scrollytelling`:
 * - Pins the viewport on desktop (`>= 1024px` + `prefers-reduced-motion: no-preference`)
 *   and translates vertical scroll seamlessly into a horizontal widescreen cinema film reel.
 * - Scrubbed progress bar + frame telemetry readout (`REEL 01 / 05`).
 * - Degrades cleanly to effortless stacked cards on mobile/tablet and reduced-motion.
 */
export function HorizontalSystemsReel({
  projects,
  onInspectProject,
}: HorizontalSystemsReelProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const triggerRef = useRef<ScrollTrigger | null>(null);

  const jumpToSlide = (targetIdx: number) => {
    const st = triggerRef.current;
    if (st && projects.length > 1) {
      const ratio = targetIdx / (projects.length - 1);
      const scrollTarget = st.start + (st.end - st.start) * ratio;
      window.scrollTo({ top: scrollTarget, behavior: "smooth" });
      setActiveSlide(targetIdx);
      return;
    }
    setActiveSlide(targetIdx);
  };

  useGSAP(
    () => {
      const pinEl = pinRef.current;
      const trackEl = trackRef.current;
      if (!pinEl || !trackEl || projects.length <= 1) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const getScrollDistance = () =>
          Math.max(0, trackEl.scrollWidth - pinEl.clientWidth + 48);

        const tween = gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top 78px",
            end: () => `+=${Math.max(760, getScrollDistance() * 0.72)}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
            onUpdate: (self) => {
              const idx = Math.min(
                projects.length - 1,
                Math.round(self.progress * (projects.length - 1))
              );
              setActiveSlide(idx);
            },
          },
        });
        triggerRef.current = tween.scrollTrigger ?? null;

        gsap.to(".mc-reel-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top 78px",
            end: () => `+=${Math.max(760, getScrollDistance() * 0.72)}`,
            scrub: 0.3,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        });

        return () => {
          triggerRef.current = null;
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [projects.length] }
  );

  return (
    <div ref={sectionRef} className="relative">
      <div
        ref={pinRef}
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:overflow-hidden lg:py-8"
      >
        {/* Reel Header & Scrubbed Progress Telemetry */}
        <div className="mb-6 flex flex-col gap-4 lg:mb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
              <span>03 // FEATURED CASE STUDIES</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl">
              Deep-Dive Flagship{" "}
              <span className="text-primary">Case Studies.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="flex items-center gap-3 font-chamfer text-xs font-bold tracking-[0.16em] uppercase">
              <span className="text-primary">
                CASE {String(activeSlide + 1).padStart(2, "0")} / 0{projects.length}
              </span>
              <span aria-hidden="true" className="text-muted">·</span>
              <span className="text-ink-secondary">
                {projects[activeSlide]?.title ?? ""}
              </span>
            </div>
            <div className="hidden items-center gap-1.5 lg:flex">
              {projects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => jumpToSlide(idx)}
                  aria-label={`Lompat ke slide ${String(idx + 1).padStart(2, "0")}: ${proj.title}`}
                  className={`min-h-7 min-w-8 cursor-pointer rounded-full border px-2 font-mono text-[11px] font-semibold transition-colors ${
                    idx === activeSlide
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface text-muted hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
            <div className="hidden h-1 w-64 overflow-hidden rounded-full bg-border lg:block">
              <div className="mc-reel-progress h-full w-full origin-left scale-x-0 bg-gradient-to-r from-primary to-accent" />
            </div>
          </div>
        </div>

        {/* Horizontal Cinema Track (Desktop Pinned) / Vertical Stack (Mobile & Tablet) */}
        <div
          ref={trackRef}
          data-horizontal-reel
          className="flex flex-col gap-6 lg:w-max lg:flex-row lg:items-stretch lg:gap-7 lg:will-change-transform"
        >
          {projects.map((project, idx) => {
            const hasFullStudy = hasCaseStudyPage(project.id);
            const isActive = idx === activeSlide;

            return (
              <article
                key={project.id}
                className={`mc-liquid-glass-subtle flex flex-col justify-between overflow-hidden rounded-3xl border transition-colors lg:w-[min(78vw,940px)] lg:shrink-0 ${
                  isActive ? "border-primary/55" : "border-border"
                }`}
              >
                <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
                  {/* Visual Plate Column */}
                  <div className="space-y-4 lg:col-span-6">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-strong/70 bg-background">
                      <Image
                        src={project.image}
                        alt={`${project.title} visual architecture showcase`}
                        fill
                        sizes="(max-width: 1024px) 92vw, 480px"
                        className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent"
                      />
                      <div className="absolute top-3 right-3 left-3 flex flex-wrap items-center gap-2">
                        <span className="mc-chamfer-btn bg-primary px-2.5 py-1 font-chamfer text-[11px] font-bold tracking-[0.14em] text-primary-foreground">
                          CASE {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded-full border border-border-strong bg-background/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground">
                          {project.category}
                        </span>
                      </div>
                      <div className="absolute right-3 bottom-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-primary/40 bg-background/90 px-3 py-1 font-mono text-[11px] font-semibold text-primary">
                        {project.featuredTag}
                      </div>
                    </div>

                    {/* Compact 4-Node Architecture Strip */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {project.architecture.map((node) => (
                        <div
                          key={node.id}
                          className="rounded-xl border border-border bg-background/70 px-2.5 py-2"
                        >
                          <div className="truncate font-mono text-[11px] font-bold text-primary">
                            {node.label}
                          </div>
                          <div className="truncate text-[11px] text-muted">
                            {node.sublabel}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Narrative & Telemetry Column */}
                  <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
                    <div className="space-y-3">
                      <div className="font-mono text-[11px] text-muted">
                        {project.subtitle} · {project.year}
                      </div>
                      <h3 className="font-heading text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {project.summary}
                      </p>
                    </div>

                    {/* 3 Tabular Metrics */}
                    <div className="grid grid-cols-3 gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-border bg-background/65 p-3"
                        >
                          <div className="font-heading text-lg font-bold text-primary tabular-nums sm:text-xl">
                            {m.value}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] font-semibold uppercase text-foreground">
                            {m.label}
                          </div>
                          {m.detail ? (
                            <div className="truncate text-[11px] text-muted">{m.detail}</div>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 6).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-border bg-surface-elevated/80 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* CTA Row */}
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                      {hasFullStudy ? (
                        <Link
                          href={`/projects/${project.id}`}
                          className="cta-glow mc-chamfer-btn inline-flex min-h-11 items-center gap-2 bg-primary px-4 py-2 font-chamfer text-xs font-bold tracking-[0.1em] uppercase text-primary-foreground hover:bg-primary-hover"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <DecodeText text="Full Case Study" triggerOnHover />
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                      >
                        <Layers className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span>Quick Inspect</span>
                      </button>

                      {project.links[0] ? (
                        <a
                          href={project.links[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-background/70 px-3.5 py-2 font-mono text-xs text-muted hover:border-primary hover:text-foreground"
                        >
                          {project.links[0].kind === "github" ? (
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{project.links[0].label}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
