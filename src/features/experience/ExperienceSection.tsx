"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as m from "framer-motion/m";
import { EXPERIENCES } from "@/content/experiences";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { EXPERIENCE_ASSETS } from "./experience-assets";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CINEMATIC_QUERY =
  "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const LEAD_CHRONICLE =
  "Lima fase karier yang saya jalani end-to-end: dari riset dan arsitektur sampai rilis produk yang dipakai pengguna nyata.";

/**
 * MotionCraft Chapter 05 — "Career Monograph":
 * - Desktop (fine pointer, motion-safe): a 420svh track pins a 100svh library
 *   desk. GSAP ScrollTrigger scrubs a folio page-turn: each full experience
 *   leaf rotates -180° around its left spine (rotateY, origin left) before the
 *   next leaf underneath takes over. The hourglass turns and progress fills as
 *   pages flip. This page-turn/rotation-origin motion is distinct from the hero
 *   camera dive, Cara Kerja vertical dolly, Karya horizontal reel, Workflow
 *   orbital turntable, and Archive Z-depth film gate.
 * - Mobile / tablet / coarse pointer / reduced motion: the active leaf renders
 *   flat above the tab list with no pinning or 3D rotation.
 * - Framer Motion handles the active-tab indicator and micro-interactions;
 *   Nano Banana 3 artwork (folio, hourglass, totem) comes from Gemini Web. No
 *   Three.js is used.
 */
export function ExperienceSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const hourglassRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const activeRef = useRef(0);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(CINEMATIC_QUERY, () => {
        const track = section.querySelector<HTMLElement>(".exp-track");
        const leaves = Array.from(
          section.querySelectorAll<HTMLElement>(".exp-leaf")
        );
        const hourglass = hourglassRef.current;
        const bar = progressRef.current;
        if (!track || leaves.length < 2) return;

        const flippable = leaves.slice(0, -1);
        const segment = 1 / flippable.length;
        const pageSpan = Math.max(1, EXPERIENCES.length - 1);

        const applyMeta = (progress: number) => {
          const p = Math.min(1, Math.max(0, progress));
          if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
          if (hourglass) {
            hourglass.style.setProperty("--exp-hour-rot", `${(p * 360).toFixed(1)}deg`);
          }
          const next = Math.min(
            EXPERIENCES.length - 1,
            Math.max(0, Math.round(p * pageSpan))
          );
          if (activeRef.current !== next) {
            activeRef.current = next;
            setActiveIdx(next);
          }
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => applyMeta(self.progress),
            onRefresh: (self) => applyMeta(self.progress),
          },
        });

        tl.to({}, { duration: 1 }, 0);
        flippable.forEach((leaf, index) => {
          tl.fromTo(
            leaf,
            { rotateY: 0 },
            { rotateY: -180, duration: segment, ease: "power1.inOut" },
            index * segment
          );
        });

        applyMeta(tl.scrollTrigger?.progress ?? 0);

        return () => {
          gsap.set(leaves, { clearProps: "transform" });
          if (bar) bar.style.transform = "";
          if (hourglass) hourglass.style.removeProperty("--exp-hour-rot");
          activeRef.current = 0;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const selectExperience = useCallback(
    (index: number) => {
      const total = EXPERIENCES.length;
      const next = ((index % total) + total) % total;
      activeRef.current = next;
      setActiveIdx(next);

      if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
      if (!window.matchMedia(CINEMATIC_QUERY).matches) return;

      const track = sectionRef.current?.querySelector<HTMLElement>(".exp-track");
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const distance = Math.max(0, rect.height - window.innerHeight);
      const pageSpan = Math.max(1, total - 1);
      scrollTo(Math.round(top + (next / pageSpan) * distance), 0);
    },
    [scrollTo]
  );

  const selectedProgress =
    EXPERIENCES.length > 1 ? activeIdx / (EXPERIENCES.length - 1) : 0;

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Pengalaman kerja"
      className="exp-vault"
      style={
        {
          "--exp-progress": selectedProgress.toFixed(4),
        } as React.CSSProperties
      }
    >
      <div className="exp-track">
        <div className="exp-stage">
          <div className="exp-atmosphere" aria-hidden="true">
            <span className="exp-glow exp-glow--a" />
            <span className="exp-glow exp-glow--b" />
            <span className="exp-grid-lines" />
            <span className="exp-beam" />
            <span className="exp-grain" />
            <span className="exp-scanline" />
            <span className="exp-vignette" />
            <span className="exp-frame-corners" />

            <div className="exp-folio-art">
              <Image
                src={EXPERIENCE_ASSETS.folio.src}
                alt=""
                width={EXPERIENCE_ASSETS.folio.width}
                height={EXPERIENCE_ASSETS.folio.height}
                sizes="72vw"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="exp-totem-art">
              <Image
                src={EXPERIENCE_ASSETS.totem.src}
                alt=""
                width={EXPERIENCE_ASSETS.totem.width}
                height={EXPERIENCE_ASSETS.totem.height}
                sizes="140px"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="exp-hourglass-art">
              <div ref={hourglassRef} className="exp-hourglass-spin">
                <Image
                  src={EXPERIENCE_ASSETS.hourglass.src}
                  alt=""
                  width={EXPERIENCE_ASSETS.hourglass.width}
                  height={EXPERIENCE_ASSETS.hourglass.height}
                  sizes="120px"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="exp-stage-content">
            <header className="exp-header">
              <div className="exp-header-copy">
                <p className="exp-kicker">
                  <Calendar aria-hidden="true" />
                  <span>05 // PENGALAMAN KERJA</span>
                </p>
                <h2 className="exp-title">
                  Produk yang dikirim di{" "}
                  <span>fintech, kesehatan, dan enterprise.</span>
                </h2>
                <p aria-label="Lead chronicle" className="exp-intro">
                  {LEAD_CHRONICLE}
                </p>
              </div>

              <div className="exp-controls">
                <button
                  type="button"
                  onClick={() => selectExperience(activeIdx - 1)}
                  aria-label="Tonggak karier sebelumnya"
                  className="exp-arrow"
                >
                  <ArrowLeft aria-hidden="true" />
                </button>
                <span className="exp-counter" aria-hidden="true">
                  FOLIO 0{activeIdx + 1} / 0{EXPERIENCES.length}
                </span>
                <button
                  type="button"
                  onClick={() => selectExperience(activeIdx + 1)}
                  aria-label="Tonggak karier berikutnya"
                  className="exp-arrow"
                >
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="exp-book">
              {EXPERIENCES.map((exp, index) => {
                const isActive = index === activeIdx;
                return (
                  <article
                    key={exp.id}
                    className="exp-leaf"
                    data-active={isActive ? "true" : "false"}
                    aria-hidden={isActive ? undefined : "true"}
                    aria-label={`${exp.role} — ${exp.company}`}
                    style={{ zIndex: EXPERIENCES.length - index }}
                  >
                    <div className="exp-leaf-page">
                      <div className="exp-leaf-left">
                        <div className="exp-leaf-meta">
                          <span className="exp-leaf-chapter">BABAK {exp.index}</span>
                          <span className="exp-leaf-period">{exp.period}</span>
                          <span className="exp-leaf-mode">{exp.locationOrMode}</span>
                        </div>

                        <h3 className="exp-leaf-role">{exp.role}</h3>
                        <p className="exp-leaf-company">{exp.company}</p>
                        <p className="exp-leaf-summary">{exp.summary}</p>

                        <ul className="exp-leaf-highlights">
                          {exp.highlights.map((highlight) => (
                            <li key={highlight}>
                              <CheckCircle2 aria-hidden="true" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="exp-leaf-bottom">
                          <ul className="exp-leaf-stack" aria-label={`Stack ${exp.company}`}>
                            {exp.stack.map((tech) => (
                              <li key={tech}>{tech}</li>
                            ))}
                          </ul>

                          {isActive && exp.links.length > 0 ? (
                            <div className="exp-leaf-links">
                              {exp.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="exp-link"
                                >
                                  {link.kind === "github" ? (
                                    <Github aria-hidden="true" />
                                  ) : link.kind === "live" ? (
                                    <ExternalLink aria-hidden="true" />
                                  ) : (
                                    <ArrowUpRight aria-hidden="true" />
                                  )}
                                  <span>{link.label}</span>
                                </a>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>

                      <div className="exp-leaf-right">
                        <figure className="exp-plate">
                          <Image
                            src={exp.image}
                            alt={`Pratinjau milestone engineering ${exp.company}`}
                            fill
                            sizes="(min-width: 1024px) 34vw, 92vw"
                            loading={isActive ? "eager" : "lazy"}
                            className="exp-plate-img"
                          />
                          <span className="exp-plate-shade" aria-hidden="true" />
                          <span className="exp-plate-code" aria-hidden="true">
                            FOLIO · {exp.index}
                          </span>
                          <figcaption className="exp-plate-hud">
                            <span>{exp.period}</span>
                            <span>
                              {exp.index} / {String(EXPERIENCES.length).padStart(2, "0")}
                            </span>
                          </figcaption>
                        </figure>
                      </div>
                    </div>
                    <span className="exp-leaf-spine" aria-hidden="true" />
                  </article>
                );
              })}
            </div>

            <div className="exp-tabs-wrap">
              <div
                role="tablist"
                aria-label="Tonggak linimasa karier"
                className="exp-tabs"
              >
                {EXPERIENCES.map((exp, index) => {
                  const isSelected = index === activeIdx;
                  return (
                    <m.button
                      key={exp.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => selectExperience(index)}
                      className="exp-tab"
                      data-active={isSelected ? "true" : "false"}
                    >
                      {isSelected ? (
                        <m.span
                          layoutId="exp-tab-indicator"
                          className="exp-tab-indicator"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="exp-tab-index" aria-hidden="true">
                        {exp.index}
                      </span>
                      <span className="exp-tab-copy">
                        <strong>{exp.company.split("·")[0]?.trim()}</strong>
                        <small>{exp.period}</small>
                      </span>
                    </m.button>
                  );
                })}
              </div>

              <div className="exp-progress-wrap" aria-hidden="true">
                <span className="exp-progress-label">CAREER FOLIO</span>
                <span className="exp-progress">
                  <span ref={progressRef} />
                </span>
                <span className="exp-progress-count">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(EXPERIENCES.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
