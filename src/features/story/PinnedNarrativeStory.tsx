"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CheckCircle2, Cpu, Database, Layers, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { DecodeText } from "@/shared/motion/motioncraft-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface NarrativeBeat {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  metric: string;
  metricLabel: string;
  body: string;
  proofs: readonly string[];
  image: string;
  imageAlt: string;
  accentTone: "primary" | "accent";
  icon: React.ElementType;
}

const NARRATIVE_BEATS: readonly NarrativeBeat[] = [
  {
    id: "structure",
    index: "01",
    eyebrow: "ACT 01 // STRUCTURE FIRST",
    title: "Classic Software Fundamentals Before Any Prompt",
    metric: "PRD + ERD",
    metricLabel: "Locked Contracts Up Front",
    body: PROFILE.aboutParagraphs[0],
    proofs: [
      "Clean Architecture layer isolation with automated Vitest boundary tests",
      "Relational PostgreSQL 16 schemas, OpenAPI specs & RBAC matrices",
      "Zero blind prompting—every build starts from verifiable specifications",
    ],
    image: "/images/redesign/hero-work-monolith.jpg",
    imageAlt: "Architectural blueprint monolith representing structured full-stack engineering",
    accentTone: "primary",
    icon: Layers,
  },
  {
    id: "craftrig",
    index: "02",
    eyebrow: "ACT 02 // DETERMINISTIC GOVERNANCE",
    title: "Built Craftrig MCP to Keep AI Agents Disciplined",
    metric: "40 Tools",
    metricLabel: "88/88 Strict TS Tests PASS",
    body: PROFILE.aboutParagraphs[1],
    proofs: [
      "Kahn critical-path DAG scheduler compiles blueprint phases cleanly",
      "Case-insensitive SHA-256 file write locks prevent agent overwrite collisions",
      "Zero-token 13-viewport Playwright + axe-core WCAG 2.2 AA verification",
    ],
    image: "/images/redesign/proj-mcp-craftrig.jpg",
    imageAlt: "Craftrig MCP autonomous governance and orchestration console",
    accentTone: "accent",
    icon: Cpu,
  },
  {
    id: "enterprise",
    index: "03",
    eyebrow: "ACT 03 // PRODUCTION SYSTEMS",
    title: "From 12-Module Construction ERP to Atomic Marketplaces",
    metric: "12 Slices",
    metricLabel: "Outbox & Atomic Locking",
    body: PROFILE.aboutParagraphs[2],
    proofs: [
      "BuildFlow ERP: BOQ costing, 3-way procurement, Redis + BullMQ outbox, double-entry GL",
      "Arven Luxury D2C: atomic stock reservations + idempotent Midtrans webhooks",
      "NexaPip MT5 Store: SHA-256 verified .ex5 binary vault outside public/",
    ],
    image: "/images/redesign/proj-buildflow-erp.jpg",
    imageAlt: "BuildFlow Construction ERP enterprise modular architecture",
    accentTone: "primary",
    icon: Database,
  },
  {
    id: "proof",
    index: "04",
    eyebrow: "ACT 04 // MEASURABLE VELOCITY",
    title: "Academic Rigor Paired with Sub-Second Engineering Proof",
    metric: "26× Faster",
    metricLabel: "18.3s → 694ms Cached RAG",
    body: `${PROFILE.aboutShortBio} Motto: "${PROFILE.motto}"`,
    proofs: [
      "Undergraduate Thesis Hybrid wRRF RAG: 91.67% Recall & 1.00 MRR score",
      "Beyond-RAG Edge Platform: Cloudflare Workers + Hono + 4-LLM automatic failover",
      "5.0 / 5.0 global customer rating across 11 shipped MetaTrader 5 products",
    ],
    image: "/images/redesign/proj-hybrid-rag.jpg",
    imageAlt: "Hybrid retrieval academic AI chatbot and latency telemetry",
    accentTone: "accent",
    icon: ShieldCheck,
  },
];

/**
 * MotionCraft Paket A Chapter 02 — `scrollytelling-pinned-chapters`:
 * - Multi-chapter narrative spine powered by `@gsap/react` `useGSAP` + `ScrollTrigger`.
 * - Scrubbed top progress bar (`scaleX: 0 -> 1`) + sticky liquid-glass architectural stage on desktop.
 * - Strictly gated via `gsap.matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 768px)')`
 *   so mobile & reduced-motion degrade seamlessly into readable narrative cards.
 */
export function PinnedNarrativeStory() {
  const scopeRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.to(".mc-story-progress-bar", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".mc-story-container",
            start: "top 15%",
            end: "bottom 80%",
            scrub: 0.35,
            fastScrollEnd: true,
          },
        });

        NARRATIVE_BEATS.forEach((_, idx) => {
          ScrollTrigger.create({
            trigger: `.mc-story-beat-${idx}`,
            start: "top 52%",
            end: "bottom 48%",
            fastScrollEnd: true,
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  const active = NARRATIVE_BEATS[activeIdx] ?? NARRATIVE_BEATS[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="story"
      ref={scopeRef}
      aria-label="Chapter 02 — Engineering Philosophy & Narrative Story"
      className="mc-story-container relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Intro Header */}
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
              <span>02 // PINNED ENGINEERING NARRATIVE</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl">
              {PROFILE.aboutHeadline.split(",")[0]},{" "}
              <span className="text-primary">Paired with Craftrig MCP.</span>
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs leading-relaxed text-muted">
            Scroll through the 4 engineering acts below—each beat updates the pinned
            architectural stage in real time.
          </p>
        </div>

        {/* Sticky Scrubbed Progress Track */}
        <div className="sticky top-[4.5rem] z-20 mb-10 rounded-full border border-border/80 bg-background/85 px-4 py-2.5 shadow-lg">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-chamfer text-[11px] font-bold tracking-[0.18em] uppercase text-primary">
              <span>ACT {active.index} / 0{NARRATIVE_BEATS.length}</span>
              <span className="hidden text-muted sm:inline">·</span>
              <span className="hidden text-foreground sm:inline">{active.eyebrow.split("//")[1]}</span>
            </div>

            <div className="flex items-center gap-1">
              {NARRATIVE_BEATS.map((beat, idx) => (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Inspect Act ${beat.index}: ${beat.title}`}
                  aria-pressed={idx === activeIdx}
                  className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-1.5 transition-colors hover:bg-surface-elevated"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all ${
                      idx === activeIdx
                        ? "w-6 bg-primary"
                        : "w-2 bg-border-strong"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-border">
            <div className="mc-story-progress-bar h-full w-full origin-left scale-x-0 bg-gradient-to-r from-primary via-primary-hover to-accent" />
          </div>
        </div>

        {/* 12-Col Scrollytelling Layout: Left Scrolling Beats + Right Sticky Visual Stage */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 lg:gap-12">
          {/* Left 5-Col Narrative Beats */}
          <div className="space-y-8 md:col-span-5 md:space-y-16 md:py-6">
            {NARRATIVE_BEATS.map((beat, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <article
                  key={beat.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`mc-story-beat-${idx} cursor-pointer rounded-3xl border p-6 transition-all duration-300 md:min-h-[44vh] md:flex md:flex-col md:justify-center ${
                    isCurrent
                      ? "border-primary/75 bg-surface shadow-[0_0_38px_-14px_var(--primary-glow)]"
                      : "border-border bg-surface/85 hover:border-border-strong"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-chamfer text-xs font-bold tracking-[0.18em] uppercase text-primary">
                      {beat.eyebrow}
                    </span>
                    <span className="rounded-full border border-border-strong bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                      {beat.metric}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-[1.75rem]">
                    {beat.title}
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                    {beat.body}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-border/80 pt-4">
                    {beat.proofs.map((proof) => (
                      <li
                        key={proof}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{proof}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Right 7-Col Sticky Liquid Glass Architectural Stage */}
          <div className="md:sticky md:top-36 md:col-span-7">
            <div className="mc-liquid-glass mc-chamfer-panel overflow-hidden p-5 sm:p-7">
              {/* Top Stage Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/40 bg-primary-soft text-primary">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-chamfer text-[11px] font-bold tracking-[0.18em] uppercase text-primary">
                      <DecodeText text={active.eyebrow} triggerKey={active.id} />
                    </div>
                    <div className="font-mono text-xs text-muted">{active.metricLabel}</div>
                  </div>
                </div>

                <div className="font-heading text-2xl font-bold tabular-nums text-foreground sm:text-3xl">
                  <span className={active.accentTone === "primary" ? "text-primary" : "text-accent"}>
                    {active.metric}
                  </span>
                </div>
              </div>

              {/* Crossfading Architectural Visual Plate */}
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-strong/70 bg-background">
                {NARRATIVE_BEATS.map((beat, idx) => (
                  <div
                    key={beat.id}
                    className={`absolute inset-0 transition-all duration-500 ease-out ${
                      idx === activeIdx
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-[1.04] opacity-0"
                    }`}
                  >
                    <Image
                      src={beat.image}
                      alt={beat.imageAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 680px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"
                    />
                  </div>
                ))}

                {/* Corner Viewfinder Reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-primary/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-accent/80"
                />

                {/* Bottom Overlay Telemetry Caption */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                      CHAPTER TELEMETRY · {active.index}
                    </span>
                    <p className="font-heading text-lg font-bold text-foreground sm:text-xl">
                      {active.title}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stage Footer Metrics + Jump to Flagship Reel */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex flex-wrap items-center gap-4">
                  {PROFILE.journeyHighlights.map((item) => (
                    <div key={item.label} className="flex items-baseline gap-1.5">
                      <span className="font-heading text-lg font-bold text-primary tabular-nums">
                        {item.value}
                      </span>
                      <span className="font-mono text-[11px] text-muted">{item.label}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollTo("#projects", -84)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-4 py-1.5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                >
                  <span>Watch Flagship Reel</span>
                  <ArrowRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
