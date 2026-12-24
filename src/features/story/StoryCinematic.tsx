"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HOME_COPY } from "@/content";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { StoryActVisual } from "./StoryActVisual";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * "Cara Kerja" cinematic sequence:
 * - Desktop (fine pointer, motion-safe): a tall scroll track pins a full-viewport
 *   stage. One GSAP timeline moves a vertical dolly through four acts; each act
 *   enters with a clip-path curtain from the bottom, the background grid drifts
 *   slower than the focal object (parallax), and the HUD updates the act index.
 * - Mobile / reduced motion / no JS: the same four acts render as readable
 *   stacked blocks with their visuals, no pinning and no scroll hijack.
 * - Visuals come from Hero-style chapter artwork when available and fall back to
 *   a hand-built SVG/DOM scene otherwise.
 */
const ACT_COUNT = HOME_COPY.story.chapters.length;
const CINEMATIC_QUERY = "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)";
/** Nano Banana artwork already in public/assets (0-based act index -> file). */
const ARTWORK: Record<number, string> = {
  0: "/assets/chapter-01.webp",
  1: "/assets/chapter-02.webp",
  2: "/assets/chapter-03.webp",
  3: "/assets/chapter-04.webp",
};

/**
 * Real artwork when available; the hand-built SVG scene otherwise (or if the
 * image fails to load). Keeping it exclusive avoids the SVG peeking through
 * the transparent regions of a PNG and doubling the visual.
 */
function StoryActArtwork({ act }: { act: number }) {
  const [failed, setFailed] = useState(false);
  const src = ARTWORK[act];
  if (!src || failed) return <StoryActVisual act={act} />;
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      fill
      sizes="(min-width: 1024px) 46vw, 90vw"
      className="story-visual-image object-contain"
      onError={() => setFailed(true)}
    />
  );
}

export function StoryCinematic() {
  const scopeRef = useRef<HTMLElement>(null);
  const [activeAct, setActiveAct] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        CINEMATIC_QUERY,
        () => {
          const q = gsap.utils.selector(scopeRef);
          const track = q(".story-track")[0];
          const acts = q(".story-act") as HTMLElement[];
          const grids = q(".story-grid") as HTMLElement[];
          const hudIndex = q(".story-hud-index")[0];
          const hudBar = q(".story-hud-bar")[0];
          if (!track || acts.length === 0) return;

          acts.forEach((act, index) => {
            if (index === 0) return;
            gsap.set(act, { clipPath: "inset(100% 0% 0% 0%)" });
          });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: track,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (hudBar) hudBar.style.transform = `scaleX(${self.progress.toFixed(4)})`;
                const index = Math.min(ACT_COUNT - 1, Math.floor(self.progress * ACT_COUNT));
                setActiveAct(index);
                if (hudIndex) hudIndex.textContent = String(index + 1).padStart(2, "0");
              },
            },
          });

          // Lock the timeline duration to 1 so ScrollTrigger progress (0-1)
          // maps 1:1 to timeline time; transitions are centred on act boundaries.
          tl.to({}, { duration: 1 }, 0);

          const step = 1 / ACT_COUNT;
          const transition = step * 0.56;
          const half = transition / 2;
          acts.forEach((act, index) => {
            if (index === 0) return;
            const grid = grids[index];
            const boundary = index * step;
            const at = boundary - half;
            const exit = transition * 0.6;
            tl.to(acts[index - 1], { yPercent: -10, scale: 0.97, autoAlpha: 0, duration: exit }, at);
            if (grid) tl.fromTo(grid, { yPercent: 12 }, { yPercent: -12, duration: step }, at - step * 0.5);
            tl.to(act, { clipPath: "inset(0% 0% 0% 0%)", duration: transition }, at);
            tl.fromTo(act, { yPercent: 8 }, { yPercent: 0, duration: transition }, at);
          });

          return () => {
            acts.forEach((act) => gsap.set(act, { clearProps: "clipPath,yPercent,scale,autoAlpha" }));
          };
        }
      );

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  function handleChapterClick(index: number) {
    const pinned =
      typeof window.matchMedia === "function" && window.matchMedia(CINEMATIC_QUERY).matches;
    const track = scopeRef.current?.querySelector<HTMLElement>(".story-track");
    if (pinned && track) {
      const rect = track.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const distance = Math.max(0, rect.height - window.innerHeight);
      // Solo hold of act N is centred near (N + 0.5) / count on the scrub timeline.
      const progress = (index + 0.5) / ACT_COUNT;
      scrollTo(Math.round(top + progress * distance), 0);
      return;
    }
    // Stacked fallback: the act elements sit in normal flow, so anchor-scroll to them.
    scrollTo(`#story-act-${index + 1}`, -84);
  }

  return (
    <section
      ref={scopeRef}
      id="story"
      aria-label="Cara kerja dan pendekatan engineering"
      className="story-movie relative bg-surface/45"
    >
      <div className="story-track relative">
        <div className="story-stage">
          {/* Background film grid: drifts slower than the focal object */}
          <div aria-hidden="true" className="story-grid story-grid-base pointer-events-none absolute inset-0" />

          <header className="story-header relative z-20 mx-auto flex w-full max-w-7xl items-end justify-between gap-4 px-5 pt-8 sm:px-8 lg:px-10">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">{HOME_COPY.story.eyebrow}</p>
              <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4.2vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-foreground">
                {HOME_COPY.story.title}
              </h2>
            </div>
            <div className="story-hud shrink-0 font-mono text-[10px] tracking-[0.16em] text-muted">
              <span className="story-hud-index text-primary">01</span>
              <span className="h-1 w-28 overflow-hidden rounded-full bg-border">
                <span className="story-hud-bar block h-full w-full origin-left scale-x-0 bg-primary" />
              </span>
              <span>{String(ACT_COUNT).padStart(2, "0")}</span>
            </div>
          </header>

          {HOME_COPY.story.chapters.map((chapter, index) => (
            <article
              key={chapter.eyebrow}
              id={`story-act-${index + 1}`}
              aria-label={chapter.eyebrow}
              className={`story-act story-act-${index + 1}`}
            >
              <div aria-hidden="true" className="story-grid story-grid-act pointer-events-none absolute inset-0" />
              <div className="story-act-inner">
                <div className="story-act-copy">
                  <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                    {chapter.eyebrow}
                  </span>
                  <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,3.2rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-foreground">
                    {chapter.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">{chapter.body}</p>
                  <p className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {chapter.proof}
                  </p>
                </div>

                <div className="story-act-visual">
                  <div className="story-visual-frame">
                    <StoryActArtwork act={index} />
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Chapter navigation: jumps to each act's hold while pinned, scrolls to the block in the stacked fallback */}
          <nav aria-label="Navigasi babak cara kerja" className="story-chapter-nav relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center gap-2 px-5 pb-10 sm:px-8 lg:px-10">
            {HOME_COPY.story.chapters.map((chapter, index) => (
              <button
                key={chapter.eyebrow}
                type="button"
                onClick={() => handleChapterClick(index)}
                aria-current={activeAct === index ? "step" : undefined}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 px-1 font-mono text-[10px] transition-colors ${
                  activeAct === index
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
                {chapter.title}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
