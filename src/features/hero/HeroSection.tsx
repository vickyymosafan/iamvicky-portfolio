"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, FileDown, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { DecodeText, SpecularTiltCard } from "@/shared/motion/motioncraft-primitives";
import { WebGLFlowmapBackdrop } from "@/shared/motion/webgl-flowmap-backdrop";
import { RippleLink } from "@/shared/motion/ripple";

interface HeroScene {
  id: string;
  code: string;
  label: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  image: string;
  isMasterPlate?: boolean;
  metricBadge: string;
  targetAnchor: string;
}

const HERO_SCENES: readonly HeroScene[] = [
  {
    id: "craft",
    code: "01",
    label: "IDENTITY & CRAFT",
    eyebrow: "CHAPTER 01 // PRECISION ENGINEERING",
    headlineTop: "FULL-STACK CRAFT.",
    headlineAccent: "AI-AUGMENTED SPEED.",
    description:
      "Pairing classic software fundamentals—PRDs, ERDs, Clean Architecture, PostgreSQL, Kotlin, and Rust—with deterministic AI workflows so production systems ship fast without breaking under load.",
    image: "/assets/img/background.webp",
    isMasterPlate: true,
    metricBadge: "NEXT.JS 16 · NESTJS · RUST · KOTLIN",
    targetAnchor: "#story",
  },
  {
    id: "craftrig",
    code: "02",
    label: "CRAFTRIG MCP RIG",
    eyebrow: "CHAPTER 02 // MULTI-AGENT GOVERNANCE",
    headlineTop: "DETERMINISTIC RIG.",
    headlineAccent: "40 TOOLS · 88/88 TESTS.",
    description:
      "Creator of Craftrig MCP: a strict TypeScript control layer with Kahn critical-path DAG scheduling, SHA-256 file locks, and zero-token 13-viewport Playwright QA.",
    image: "/images/redesign/proj-mcp-craftrig.jpg",
    metricBadge: "ZERO HIDDEN LLMS · ZERO DRIFT",
    targetAnchor: "#workflow",
  },
  {
    id: "enterprise",
    code: "03",
    label: "ENTERPRISE SYSTEMS",
    eyebrow: "CHAPTER 03 // PRODUCTION ARCHITECTURES",
    headlineTop: "12-MODULE ERP.",
    headlineAccent: "ATOMIC PRODUCTION.",
    description:
      "From BuildFlow Construction ERP (BOQ costing, 3-way procurement, BullMQ outbox) to Arven Atomic E-Commerce, NexaPip .ex5 Marketplace, and 11 MetaTrader 5 apps rated 5.0 / 5.0.",
    image: "/images/redesign/proj-buildflow-erp.jpg",
    metricBadge: "21 SHIPPED PROJECTS · 5.0★ MQL5",
    targetAnchor: "#projects",
  },
  {
    id: "rag",
    code: "04",
    label: "HYBRID AI & RAG",
    eyebrow: "CHAPTER 04 // MEASURABLE PERFORMANCE",
    headlineTop: "91.67% RECALL.",
    headlineAccent: "26× CACHE SPEEDUP.",
    description:
      "Peer-reviewed Weighted RRF (pgvector + BM25) and Redis caching cutting LLM latency from 18.3s to 694ms (SEJURNAL 2026), paired with a registered IP (HAKI / DJKI) healthcare PWA.",
    image: "/images/redesign/proj-hybrid-rag.jpg",
    metricBadge: "SEJURNAL 2026 · 2 PAPERS · 1 IP",
    targetAnchor: "#publications",
  },
];

/**
 * MotionCraft Paket A Hero — `chamfer-cinema-hero` + `flowmap-fluid-hero` (Zero-Parallax):
 * - 1px octagonal chamfered hairline perimeter with animated SVG draw entrance.
 * - Stationary architectural backdrop plates enhanced by MotionCraft's zero-dependency WebGL 2
 *   Dual-FBO Ping-Pong Flowmap (`webgl2-pingpong-flowmap`) for liquid chromatic UV refraction
 *   under cursor/click wakes—zero background parallax translation.
 * - 4-scene left index rail with 400ms width-pinned A-Z decode labels & crossfading plates.
 * - 3-cell hairline bottom dock handing off seamlessly into the scrolling story.
 */
export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLElement>(null);

  const activeScene = HERO_SCENES[activeIdx] ?? HERO_SCENES[0];

  return (
    <section
      id="hero"
      ref={stageRef}
      aria-label="M. Vicky Mosafan — Chamfered Architectural Cinema Hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-3 pt-24 pb-4 sm:px-6 sm:pt-28 sm:pb-6"
    >
      {/* Layer 0: Stationary Architectural Plates + MotionCraft WebGL 2 Dual-FBO Flowmap Refraction (Zero Parallax) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {HERO_SCENES.map((scene, idx) => {
          const isCurrent = idx === activeIdx;
          const visibleOpacity = scene.isMasterPlate ? "opacity-90" : "opacity-40";
          return (
            <div
              key={scene.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? visibleOpacity : "opacity-0"
              }`}
            >
              <Image
                src={scene.image}
                alt=""
                fill
                priority={idx === 0}
                sizes="100vw"
                className={
                  scene.isMasterPlate
                    ? "object-cover object-[62%_52%]"
                    : "object-cover object-center"
                }
              />
            </div>
          );
        })}

        {/* MotionCraft MCP `webgl2-pingpong-flowmap`: interactive liquid UV refraction without parallax */}
        <WebGLFlowmapBackdrop
          imageSrc={activeScene.image}
          focalPoint={activeScene.isMasterPlate ? [0.62, 0.52] : [0.5, 0.5]}
          eventTargetRef={stageRef}
          opacityClassName={activeScene.isMasterPlate ? "opacity-90" : "opacity-42"}
        />

        {/* Directional Solar-Obsidian Cinema Scrim: keeps architectural pavilion luminous while locking AAA text contrast */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: activeScene.isMasterPlate
              ? "linear-gradient(96deg, rgba(7, 9, 14, 0.84) 0%, rgba(7, 9, 14, 0.62) 44%, rgba(7, 9, 14, 0.18) 72%, rgba(7, 9, 14, 0.46) 100%)"
              : "radial-gradient(64% 58% at 72% 40%, rgba(245, 166, 35, 0.14) 0%, rgba(7, 9, 14, 0.72) 55%, rgba(7, 9, 14, 0.96) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: activeScene.isMasterPlate
              ? "linear-gradient(180deg, rgba(7, 9, 14, 0.76) 0%, rgba(7, 9, 14, 0.14) 36%, rgba(7, 9, 14, 0.24) 70%, rgba(7, 9, 14, 0.96) 100%)"
              : "linear-gradient(180deg, rgba(7, 9, 14, 0.88) 0%, rgba(7, 9, 14, 0.45) 45%, rgba(7, 9, 14, 0.98) 100%)",
          }}
        />
      </div>

      {/* Layer 1: Chamfered 1px Hairline Architectural Frame Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between">
        <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-8 lg:p-10">
          {/* Animated 45° Chamfer Octagonal SVG Hairline Frame */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 720"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <path
              d="M 28 1 L 1172 1 L 1199 28 L 1199 692 L 1172 719 L 28 719 L 1 692 L 1 28 Z"
              stroke="rgba(245, 246, 248, 0.16)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className="mc-hairline-svg-path"
            />
            {/* Top-left & bottom-right amber/cyan structural corner chamfers */}
            <path
              d="M 1 64 L 1 28 L 28 1 L 78 1"
              stroke="#f5a623"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 1199 656 L 1199 692 L 1172 719 L 1122 719"
              stroke="#38bdf8"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Top Frame Telemetry Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary-glow)]"
              />
              <span className="font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-primary">
                <DecodeText
                  text={activeScene.eyebrow}
                  triggerOnMount
                  triggerKey={activeScene.id}
                />
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <span aria-hidden="true" className="hidden text-muted sm:inline">|</span>
              <span className="inline-flex items-center gap-1.5 text-accent">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeScene.metricBadge}</span>
              </span>
            </div>
          </div>

          {/* Main Stage Grid: Left Chapter Rail + Center Editorial Copy + Right Identity Reticle */}
          <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12 lg:py-10">
            {/* Left Vertical 4-Scene Chapter Switcher Rail (Stratum-class) */}
            <div className="order-3 lg:order-1 lg:col-span-3">
              <p className="mb-3 font-chamfer text-[11px] font-semibold tracking-[0.2em] uppercase text-muted">
                SELECT STAGE // 01–04
              </p>
              <div
                role="tablist"
                aria-label="Hero showcase scenes"
                className="grid grid-cols-2 gap-2 lg:grid-cols-1"
              >
                {HERO_SCENES.map((scene, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveIdx(idx)}
                      className={`group flex min-h-11 cursor-pointer items-center gap-3 border px-3 py-2 text-left transition-all ${
                        isCurrent
                          ? "border-primary/70 bg-primary-soft/80 text-foreground"
                          : "border-border/70 bg-surface/50 text-muted hover:border-border-strong hover:text-foreground"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 transition-transform ${
                          isCurrent
                            ? "scale-110 bg-primary shadow-[0_0_10px_var(--primary-glow)]"
                            : "border border-muted/60 bg-transparent group-hover:border-primary"
                        }`}
                      />
                      <span className="min-w-0 font-chamfer text-[11px] font-semibold tracking-[0.14em] uppercase">
                        <span className="mr-1.5 text-primary">{scene.code}</span>
                        <DecodeText text={scene.label} triggerOnHover />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center Monumental Masked Display Copy */}
            <div className="order-1 space-y-5 lg:order-2 lg:col-span-5">
              <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-primary/35 bg-primary-soft px-3 py-1.5 font-mono text-[11px] font-semibold text-primary sm:rounded-full">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="leading-snug">{PROFILE.availability}</span>
              </div>

              <h1
                key={`h1-${activeScene.id}`}
                className="font-heading text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-foreground sm:text-5xl xl:text-[3.5rem]"
              >
                <span className="block overflow-hidden">
                  <span className="mc-mask-rise-line block">{activeScene.headlineTop}</span>
                </span>
                <span className="mt-1 block overflow-hidden text-primary">
                  <span
                    className="mc-mask-rise-line block"
                    style={{ animationDelay: "90ms" }}
                  >
                    {activeScene.headlineAccent}
                  </span>
                </span>
              </h1>

              <p
                key={`desc-${activeScene.id}`}
                className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base"
              >
                {activeScene.description}
              </p>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo(activeScene.targetAnchor, -84)}
                  className="cta-glow mc-chamfer-btn group inline-flex min-h-12 cursor-pointer items-center gap-2.5 bg-primary px-6 py-3 font-chamfer text-xs font-bold tracking-[0.14em] uppercase text-primary-foreground hover:bg-primary-hover"
                >
                  <DecodeText text="Enter Scrolling Story" triggerOnHover />
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>

                <RippleLink
                  href={PROFILE.cvPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-surface/80 px-5 py-3 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                >
                  <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Resume PDF</span>
                </RippleLink>
              </div>
            </div>

            {/* Right Specular 3D Tilt Identity & Proof Reticle Card */}
            <div className="order-2 lg:order-3 lg:col-span-4">
              <SpecularTiltCard
                maxDeg={7}
                className="mc-liquid-glass mc-chamfer-panel ml-auto w-full max-w-[360px] p-4 sm:p-5"
              >
                <div className="space-y-4">
                  {/* Portrait Frame with Corner Reticle */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border-strong/70 bg-background">
                    <Image
                      src="/profile.webp"
                      alt="M. Vicky Mosafan — Full-Stack Developer & AI-Augmented Engineer"
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 380px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                      <div>
                        <p className="font-heading text-base font-bold text-foreground">
                          {PROFILE.fullName}
                        </p>
                        <p className="font-mono text-[11px] text-primary">
                          {PROFILE.roleTitle}
                        </p>
                      </div>
                      <span className="rounded-md border border-primary/40 bg-background/85 px-2 py-0.5 font-mono text-[11px] font-bold text-primary">
                        GPA {PROFILE.metrics.gpa}
                      </span>
                    </div>
                  </div>

                  {/* 3 Proof Telemetry Metrics */}
                  <div className="grid grid-cols-3 gap-2">
                    {PROFILE.heroProofMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-border bg-background/70 p-2.5 text-center"
                      >
                        <div className="font-heading text-lg font-bold text-primary tabular-nums sm:text-xl">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] font-semibold text-foreground">
                          {metric.label}
                        </div>
                        <div className="text-[11px] text-muted">{metric.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpecularTiltCard>
            </div>
          </div>

          {/* Bottom 3-Cell Chamfered Hairline Dock (Stratum-class) */}
          <div className="relative z-10 grid grid-cols-1 divide-y divide-border/80 border-t border-border/80 pt-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center justify-between py-2 sm:justify-start sm:gap-3 sm:pr-4">
              <span className="font-chamfer text-[11px] font-semibold tracking-[0.18em] uppercase text-muted">
                CORE STACK
              </span>
              <span className="font-mono text-xs text-ink-secondary">
                Next.js · NestJS · PG · Rust
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollTo("#story", -84)}
              className="group flex min-h-10 cursor-pointer items-center justify-center gap-2 py-2 font-chamfer text-xs font-bold tracking-[0.18em] uppercase text-primary hover:text-primary-hover sm:px-4"
            >
              <span>SCROLL TO EXPLORE STORY</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <div className="flex items-center justify-between py-2 sm:justify-end sm:gap-4 sm:pl-4">
              <button
                type="button"
                onClick={() => scrollTo("#projects", -84)}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-xs font-semibold text-foreground hover:text-primary"
              >
                <span>21 Shipped Projects</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
