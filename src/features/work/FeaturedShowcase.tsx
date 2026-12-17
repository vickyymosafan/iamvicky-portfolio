"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { m } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { FEATURED_PROJECTS } from "@/content/projects";
import {
  FEATURED_CATEGORIES,
  filterFeaturedProjects,
  type FeaturedCategoryFilter,
} from "@/domain/portfolio";
import { useDesktopFinePointer } from "@/shared/hooks/useDesktopFinePointer";
import {
  RippleButton,
  RippleLink,
  SlidingPill,
  useIsReducedMotionHydrated,
} from "@/shared/motion";
import { usePortfolioInteractions, useSmoothScroll } from "@/shared/providers";
import {
  DesktopRunwayDriver,
  type DesktopRunwayMotionValues,
} from "./DesktopRunwayDriver";
import { FeaturedProjectCard } from "./FeaturedProjectCard";

export function FeaturedShowcase() {
  const { inspectProject: onInspectProject } = usePortfolioInteractions();
  const { scrollTo } = useSmoothScroll();
  const isDesktopFine = useDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();

  const [activeCategory, setActiveCategory] = useState<FeaturedCategoryFilter>("All");
  const [selectedFeaturedId, setSelectedFeaturedId] = useState<string>(
    FEATURED_PROJECTS[0]?.id ?? ""
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [statusAnnouncement, setStatusAnnouncement] = useState("");
  const [mobileScrollProgress, setMobileScrollProgress] = useState(0);
  const [desktopMotion, setDesktopMotion] = useState<DesktopRunwayMotionValues | null>(null);

  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [metrics, setMetrics] = useState({ maxShift: 0, stageHeight: 760 });

  const filteredProjects = useMemo(
    () => filterFeaturedProjects(FEATURED_PROJECTS, activeCategory),
    [activeCategory]
  );

  // Measure horizontal track & sticky viewport via ResizeObserver (zero layout reads on scroll)
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const viewportWidth = viewport.clientWidth;
      const trackWidth = track.scrollWidth;
      const maxShift = Math.max(0, Math.round(trackWidth - viewportWidth));
      const stageHeight = Math.max(640, window.innerHeight);
      setMetrics((prev) =>
        prev.maxShift === maxShift && prev.stageHeight === stageHeight
          ? prev
          : { maxShift, stageHeight }
      );
    };

    const rafId = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [filteredProjects.length, isDesktopFine]);

  const isDesktopHorizontal = isDesktopFine && !shouldReduceMotion && metrics.maxShift > 24;
  const travelDistance = Math.round(metrics.maxShift * 0.85);
  const runwayHeight = metrics.stageHeight + travelDistance;

  const handleDesktopSlideChange = useCallback((idx: number) => {
    setActiveSlideIndex((prev) => (prev === idx ? prev : idx));
  }, []);

  // Mobile / reduced-motion native snap track scroll sync (rAF-throttled)
  useEffect(() => {
    if (isDesktopHorizontal) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    let rafId = 0;
    const syncNativeScroll = () => {
      rafId = 0;
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll)) : 1;
      setMobileScrollProgress(ratio);
      if (filteredProjects.length > 1) {
        const idx = Math.round(ratio * (filteredProjects.length - 1));
        setActiveSlideIndex((prev) => (prev === idx ? prev : idx));
      } else {
        setActiveSlideIndex(0);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncNativeScroll);
    };

    rafId = window.requestAnimationFrame(syncNativeScroll);
    viewport.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      viewport.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDesktopHorizontal, filteredProjects.length]);

  const handleCategoryChange = useCallback(
    (category: FeaturedCategoryFilter) => {
      setActiveCategory(category);
      setActiveSlideIndex(0);
      setMobileScrollProgress(0);

      if (viewportRef.current && !isDesktopHorizontal) {
        viewportRef.current.scrollTo({ left: 0, behavior: "auto" });
      }
      if (runwayRef.current && isDesktopHorizontal) {
        const rect = runwayRef.current.getBoundingClientRect();
        if (rect.top < -24) {
          const runwayTop = window.scrollY + rect.top;
          scrollTo(runwayTop, 0);
        }
      }
    },
    [isDesktopHorizontal, scrollTo]
  );

  const goToSlide = useCallback(
    (targetIdx: number) => {
      const total = filteredProjects.length;
      if (total <= 1) return;
      const wrapped = ((targetIdx % total) + total) % total;
      const targetProject = filteredProjects[wrapped];
      setActiveSlideIndex(wrapped);
      if (targetProject) {
        setSelectedFeaturedId(targetProject.id);
        setStatusAnnouncement(`Project ${wrapped + 1} of ${total}: ${targetProject.title}`);
      }

      if (isDesktopHorizontal && runwayRef.current) {
        const runwayTop = window.scrollY + runwayRef.current.getBoundingClientRect().top;
        const fraction = wrapped / (total - 1);
        const targetScrollY = Math.round(runwayTop + fraction * travelDistance);
        scrollTo(targetScrollY, 0);
        return;
      }

      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const slideEl = track.children[wrapped] as HTMLElement | undefined;
      if (!slideEl) return;
      viewport.scrollTo({
        left: Math.max(0, slideEl.offsetLeft),
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    },
    [filteredProjects, isDesktopHorizontal, scrollTo, shouldReduceMotion, travelDistance]
  );

  const clampedActiveIndex = Math.min(
    activeSlideIndex,
    Math.max(0, filteredProjects.length - 1)
  );
  const currentPadded = String(clampedActiveIndex + 1).padStart(2, "0");
  const totalPadded = String(filteredProjects.length).padStart(2, "0");

  return (
    <div
      ref={runwayRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured engineering projects horizontal showcase"
      className="relative"
      style={isDesktopHorizontal ? { height: `${runwayHeight}px` } : undefined}
    >
      {isDesktopHorizontal ? (
        <DesktopRunwayDriver
          runwayRef={runwayRef}
          maxShift={metrics.maxShift}
          totalSlides={filteredProjects.length}
          onSlideIndexChange={handleDesktopSlideChange}
          onMotionValues={setDesktopMotion}
        />
      ) : null}

      <div
        ref={stageRef}
        className={
          isDesktopHorizontal
            ? "sticky top-0 flex min-h-svh flex-col justify-center gap-4 pt-20 pb-5"
            : "space-y-5"
        }
      >
        <div className="flex flex-col gap-3 border-y border-border bg-background/85 py-3.5 backdrop-blur-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="inline-flex h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span className="font-bold text-primary tabular-nums">
              {`${currentPadded} / ${totalPadded}`}
            </span>
            <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
            <span className="font-heading text-base font-bold text-foreground sm:text-lg">
              Featured Projects
            </span>
            <span className="hidden rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] text-muted xl:inline-flex">
              {isDesktopHorizontal ? "Scroll to glide" : "Swipe horizontally"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface/90 p-1"
              role="tablist"
              aria-label="Filter featured engineering projects by category"
            >
              {FEATURED_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <RippleButton
                    key={category}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`min-h-9 cursor-pointer rounded-full px-3 py-1.5 font-mono text-xs font-medium ${
                      isSelected
                        ? "bg-primary font-semibold text-primary-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {isSelected ? (
                      <SlidingPill className="pointer-events-none absolute inset-0 rounded-full bg-primary shadow-[0_0_20px_-4px_var(--primary-glow)]" />
                    ) : null}
                    <span className="relative z-10">{category}</span>
                  </RippleButton>
                );
              })}
            </div>

            {filteredProjects.length > 1 ? (
              <div className="flex items-center gap-1.5">
                <RippleButton
                  onClick={() => goToSlide(clampedActiveIndex - 1)}
                  aria-label="Previous featured project"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground hover:border-primary hover:text-primary"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </RippleButton>
                <RippleButton
                  onClick={() => goToSlide(clampedActiveIndex + 1)}
                  aria-label="Next featured project"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground hover:border-primary hover:text-primary"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </RippleButton>
              </div>
            ) : null}

            <RippleLink
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
            >
              <span>All Repos</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </RippleLink>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div
            aria-hidden="true"
            className="h-1.5 flex-1 overflow-hidden rounded-full border border-border bg-surface-elevated"
          >
            {isDesktopHorizontal && desktopMotion ? (
              <m.div
                className="h-full w-full rounded-full bg-gradient-to-r from-primary via-primary-hover to-accent"
                style={{
                  scaleX: desktopMotion.progressScale,
                  transformOrigin: "left center",
                }}
              />
            ) : (
              <div
                className="h-full w-full rounded-full bg-gradient-to-r from-primary via-primary-hover to-accent transition-transform duration-150"
                style={{
                  transform: `scaleX(${Math.max(0.08, mobileScrollProgress)})`,
                  transformOrigin: "left center",
                }}
              />
            )}
          </div>

          {filteredProjects.length > 1 ? (
            <nav
              aria-label="Jump to featured project"
              className="flex flex-wrap items-center gap-1"
            >
              {filteredProjects.map((project, idx) => {
                const isCurrent = idx === clampedActiveIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-current={isCurrent ? "true" : undefined}
                    aria-label={`Go to project ${idx + 1}: ${project.title}`}
                    className="inline-flex min-h-7 min-w-7 cursor-pointer items-center justify-center rounded-full px-1 py-1"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2 rounded-full transition-all duration-200 ${
                        isCurrent
                          ? "w-7 bg-primary ring-2 ring-primary/30"
                          : "w-2 bg-border-strong hover:bg-primary/60"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          ) : null}
        </div>

        <div
          ref={viewportRef}
          data-horizontal-showcase-viewport
          className={
            isDesktopHorizontal
              ? "w-full overflow-hidden py-1"
              : "horizontal-snap-track w-full py-1 pb-3"
          }
        >
          <m.div
            ref={trackRef}
            data-featured-grid
            style={
              isDesktopHorizontal && desktopMotion ? { x: desktopMotion.smoothX } : undefined
            }
            className="flex w-max items-stretch gap-5 will-change-transform"
          >
            {filteredProjects.map((project, idx) => {
              const isHighlighted =
                selectedFeaturedId === project.id ||
                (idx === clampedActiveIndex &&
                  !filteredProjects.some((p) => p.id === selectedFeaturedId));

              return (
                <FeaturedProjectCard
                  key={project.id}
                  project={project}
                  slideIndex={idx}
                  totalSlides={filteredProjects.length}
                  isHighlighted={isHighlighted}
                  isDesktopHorizontal={isDesktopHorizontal}
                  onHighlight={setSelectedFeaturedId}
                  onInspect={onInspectProject}
                />
              );
            })}
          </m.div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {statusAnnouncement}
        </p>
      </div>
    </div>
  );
}
