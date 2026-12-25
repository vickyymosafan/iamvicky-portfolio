"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import * as m from "framer-motion/m";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { StoryChapter } from "@/domain/case-study";
import { ARCHITECTURAL_EASE, VIEWPORT_ONCE } from "@/shared/motion/tokens";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CaseStudyStoryProps {
  storyIntro: string;
  chapters: StoryChapter[];
  artwork: string;
  artworkMode: "cutout" | "shot";
  eyebrow: string;
  accent: string;
  accent2: string;
}

/**
 * Story scrollytelling: the cutout poster stays put on desktop while the three
 * story points scroll past. GSAP tracks the active point; Framer Motion handles
 * the label transition and card reveals. Mobile simply stacks the points.
 */
export function CaseStudyStory({
  storyIntro,
  chapters,
  artwork,
  artworkMode,
  eyebrow,
  accent,
  accent2,
}: CaseStudyStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pointRefs = useRef<Array<HTMLLIElement | null>>([]);
  const meterRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  useGSAP(
    () => {
      const points = pointRefs.current.filter(
        (point): point is HTMLLIElement => Boolean(point)
      );
      if (!points.length) return;

      const triggers = points.map((point, index) =>
        ScrollTrigger.create({
          trigger: point,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(index);
          },
        })
      );

      const meter = meterRef.current;
      const meterTrigger = meter
        ? ScrollTrigger.create({
            trigger: points[0],
            endTrigger: points[points.length - 1],
            start: "top 62%",
            end: "bottom 62%",
            onUpdate: (self) => {
              meter.style.transform = `scaleY(${self.progress.toFixed(3)})`;
            },
          })
        : null;

      return () => {
        triggers.forEach((trigger) => trigger.kill());
        meterTrigger?.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="cerita"
      className="study-section study-story"
      style={
        {
          "--study-accent": accent,
          "--study-accent-2": accent2,
        } as React.CSSProperties
      }
    >
      <div className="study-container">
        <header className="study-section-head">
          <p className="study-kicker">
            <span aria-hidden="true">01</span>
            <span>Cerita proyek</span>
          </p>
          <h2 className="study-h2">Kenapa ini dibangun</h2>
          <p className="study-lede">{storyIntro}</p>
        </header>

        <div className="study-story-grid">
          <div className="study-story-sticky">
            <div className="study-story-poster">
              <div className="study-story-poster-bg" aria-hidden="true">
                <span className="study-story-glow study-story-glow--a" />
                <span className="study-story-glow study-story-glow--b" />
                <span className="study-story-grid-lines" />
              </div>

              {artwork ? (
                <div className="study-story-art" data-mode={artworkMode} aria-hidden="true">
                  <Image
                    src={artwork}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 440px, 80vw"
                    className="study-story-art-image"
                  />
                </div>
              ) : null}

              <div className="study-story-poster-top">
                <span>{eyebrow}</span>
                <span className="study-story-meter">
                  <span ref={meterRef} />
                </span>
              </div>

              <div className="study-story-poster-bottom" aria-hidden="true">
                <m.p
                  key={activeChapter?.index ?? "0"}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                  className="study-story-number"
                >
                  {activeChapter?.index ?? "01"}
                </m.p>
                <div>
                  <p className="study-story-pointer">
                    Poin {activeIndex + 1} / {chapters.length}
                  </p>
                  <p className="study-story-pointer-label">
                    {activeChapter?.eyebrow}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ol className="study-story-points">
            {chapters.map((chapter, index) => (
              <m.li
                key={chapter.index}
                ref={(element) => {
                  pointRefs.current[index] = element;
                }}
                className="study-story-point"
                data-active={activeIndex === index ? "true" : "false"}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  ease: ARCHITECTURAL_EASE,
                  delay: index * 0.04,
                }}
              >
                <div className="study-story-point-head">
                  <span className="study-story-point-index">{chapter.index}</span>
                  <span className="study-story-point-eyebrow">
                    {chapter.eyebrow}
                  </span>
                </div>
                <h3>{chapter.title}</h3>
                <p>{chapter.body}</p>
                <div className="study-story-callout">
                  <span>{chapter.calloutLabel}</span>
                  <strong>{chapter.calloutValue}</strong>
                </div>
              </m.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
