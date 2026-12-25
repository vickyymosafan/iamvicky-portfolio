"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Github,
  MonitorPlay,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { CaseStudyRecord, UiScreenImage } from "@/domain/case-study";
import {
  KineticTextReveal,
  StaggerGroup,
  StaggerItem,
} from "@/shared/motion/reveals";
import { useSmoothScroll } from "@/shared/providers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CaseStudyHeroProps {
  study: CaseStudyRecord;
  heroImage: UiScreenImage;
  heroRoute: string;
  accent: string;
  accent2: string;
}

/**
 * Opening spread: oversized editorial title, real product capture, proof stats.
 * The capture drifts gently on scroll with GSAP (motion-safe desktop only).
 */
export function CaseStudyHero({
  study,
  heroImage,
  heroRoute,
  accent,
  accent2,
}: CaseStudyHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const media = sectionRef.current?.querySelector(".study-hero-media img");
          if (!media) return;

          const tween = gsap.to(media, {
            yPercent: -4,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });

          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault();
    scrollTo(target, window.innerWidth < 900 ? -102 : -76);
  };

  return (
    <section
      ref={sectionRef}
      id="atas"
      className="study-hero"
      style={
        {
          "--study-accent": accent,
          "--study-accent-2": accent2,
        } as React.CSSProperties
      }
    >
      <div className="study-hero-bg" aria-hidden="true">
        <span className="study-hero-glow study-hero-glow--a" />
        <span className="study-hero-glow study-hero-glow--b" />
        <span className="study-hero-grid" />
      </div>

      <div className="study-container study-hero-inner">
        <div className="study-hero-copy">
          <p className="study-eyebrow">
            <span className="study-eyebrow-dot" aria-hidden="true" />
            <span>Studi kasus {study.index}</span>
            <span className="study-eyebrow-sep" aria-hidden="true" />
            <span>{study.category}</span>
          </p>

          <h1 className="study-hero-title">
            <KineticTextReveal text={study.title} trigger="mount" />
          </h1>

          <p className="study-hero-subtitle">{study.subtitle}</p>
          <p className="study-hero-lede">{study.tagline}</p>

          <dl className="study-hero-meta">
            <div>
              <dt>Peran</dt>
              <dd>{study.role}</dd>
            </div>
            <div>
              <dt>Ruang lingkup</dt>
              <dd>{study.scopeBadge}</dd>
            </div>
            <div>
              <dt>Tahun</dt>
              <dd>{study.year}</dd>
            </div>
          </dl>

          <div className="study-hero-actions">
            <a
              href="#ui-asli"
              className="study-btn study-btn--primary"
              onClick={(event) => goTo(event, "#ui-asli")}
            >
              <MonitorPlay aria-hidden="true" />
              <span>Lihat UI aslinya</span>
            </a>
            <a
              href="#cerita"
              className="study-btn study-btn--ghost"
              onClick={(event) => goTo(event, "#cerita")}
            >
              <BookOpen aria-hidden="true" />
              <span>Baca ceritanya</span>
            </a>
            <a
              href={study.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="study-btn study-btn--quiet"
            >
              <Github aria-hidden="true" />
              <span>{study.repoLabel}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="study-hero-figure">
          <div className="study-hero-frame">
            <div className="study-frame-chrome" aria-hidden="true">
              <span className="study-chrome-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="study-chrome-route">{heroRoute}</span>
              <span className="study-chrome-live">
                <Sparkles aria-hidden="true" />
                asli
              </span>
            </div>
            <div
              className="study-hero-media"
              data-kind={heroImage.kind}
              style={
                {
                  "--study-ratio": `${heroImage.width} / ${heroImage.height}`,
                } as React.CSSProperties
              }
            >
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                priority
                sizes="(max-width: 1024px) 92vw, 620px"
                className="study-hero-image"
              />
              <span className="study-hero-shade" aria-hidden="true" />
            </div>
          </div>
          <figcaption className="study-hero-caption">
            <span>Tangkapan asli</span>
            <span>{heroImage.caption}</span>
          </figcaption>
        </figure>
      </div>

      <StaggerGroup className="study-container study-stats">
        {study.stats.map((stat) => (
          <StaggerItem key={stat.label} className="study-stat">
            <p className="study-stat-value">{stat.value}</p>
            <p className="study-stat-label">{stat.label}</p>
            <p className="study-stat-detail">{stat.detail}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
