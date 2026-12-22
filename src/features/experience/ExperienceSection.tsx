"use client";

import React, { useState } from "react";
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
import { EXPERIENCES } from "@/content/experiences";
import { DecodeText } from "@/shared/motion/motioncraft-primitives";

/**
 * MotionCraft Paket A Chapter 05 — `chronicle-career-monograph`:
 * - Editorial timeline stage driven by a tactile horizontal milestone ruler scrubber.
 * - Instant chapter switching via milestone ruler ticks, keyboard/prev/next buttons, or cards.
 */
export function ExperienceSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = EXPERIENCES[activeIdx] ?? EXPERIENCES[0];

  const progressPercent =
    EXPERIENCES.length > 1 ? (activeIdx / (EXPERIENCES.length - 1)) * 100 : 100;

  const LEAD_CHRONICLE =
    "Lima babak karier, dikerjakan secara end-to-end: dari riset dan arsitektur sampai rilis produk yang dipakai pengguna nyata.";

  return (
    <section
      id="experience"
      aria-label="Pengalaman kerja"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>05 // PENGALAMAN KERJA</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl">
              Produk yang dikirim di{" "}
              <span className="text-primary">fintech, health, dan enterprise.</span>
            </h2>
            <p aria-label="Lead chronicle" className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {LEAD_CHRONICLE}
            </p>
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setActiveIdx((prev) => (prev - 1 + EXPERIENCES.length) % EXPERIENCES.length)
              }
               aria-label="Tonggak karier sebelumnya"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground hover:border-primary hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[82px] text-center font-chamfer text-xs font-bold tracking-[0.16em] text-primary">
               PERAN 0{activeIdx + 1} / 0{EXPERIENCES.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => (prev + 1) % EXPERIENCES.length)}
               aria-label="Tonggak karier berikutnya"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground hover:border-primary hover:text-primary"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tactile Horizontal Milestone Ruler Scrubber */}
        <div className="mc-liquid-glass rounded-3xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
             <span>TERBARU · DES 2026</span>
             <span className="hidden text-primary sm:inline">LINIMASA KARIER</span>
             <span>FEB 2025 · AWAL</span>
          </div>

          {/* Precision Ruler Track */}
          <div className="relative mt-4 mb-5">
            <div className="h-1 w-full rounded-full bg-border" />
            <div
              className="absolute top-0 left-0 h-1 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
              style={{ width: `${Math.max(8, progressPercent)}%` }}
            />

            {/* Ruler Micro-Ticks: active chapter tick carries a readable period marker */}
            <div
              aria-hidden="true"
              className="mt-2 flex justify-between opacity-35"
            >
              {Array.from({ length: 25 }).map((_, i) => {
                const isChapterTick = i % 6 === 0;
                const chapterNo = i / 6;
                const chapterExp = isChapterTick && chapterNo < EXPERIENCES.length ? EXPERIENCES[chapterNo] : null;
                return (
                  <span
                    key={i}
                    className={`block w-px ${
                      isChapterTick ? "h-3 bg-primary" : "h-1.5 bg-foreground/50"
                    }`}
                  >
                    {chapterExp ? (
                      <span
                        className={`absolute -top-5 -left-2 whitespace-nowrap font-chamfer text-[10px] font-bold tracking-[0.1em] ${
                          chapterNo === activeIdx ? "text-primary opacity-100" : "opacity-0"
                        }`}
                      >
                        {chapterExp.period}
                      </span>
                    ) : null}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Interactive Milestone Tabs */}
          <div
            role="tablist"
             aria-label="Tonggak linimasa karier"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
          >
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex min-h-16 cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all ${
                    isSelected
                      ? "border-primary bg-primary-soft/75 text-foreground shadow-[0_0_24px_-8px_var(--primary-glow)]"
                      : "border-border bg-background/60 text-muted hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-chamfer text-[11px] font-bold tracking-[0.12em]">
                    <span className="shrink-0 text-primary">{exp.index}</span>
                    <span className="truncate text-[11px] text-muted">{exp.period}</span>
                  </div>
                  <div className="mt-1.5 truncate font-heading text-xs font-bold text-foreground sm:text-sm">
                    {exp.company.split("·")[0]?.trim()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Journal Sheet */}
        <article
          key={active.id}
          aria-label={`${active.role} — ${active.company}`}
          className="mc-liquid-glass-subtle mc-chamfer-panel exp-journal-sheet overflow-hidden border border-border-strong/70 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Journal Details */}
            <div className="space-y-5 lg:col-span-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span className="rounded-md border border-primary/40 bg-primary-soft px-2.5 py-0.5 font-chamfer font-bold text-primary">
                    <DecodeText
                      text={active.period}
                      triggerKey={active.id}
                    />
                  </span>
                  <span className="text-muted">·</span>
                  <span className="text-accent">{active.locationOrMode}</span>
                </div>
                <div
                  className="mc-chapter-number shrink-0 font-chamfer text-5xl font-black leading-none tracking-tight text-primary/25 sm:text-6xl"
                >
                  BABAK {active.index}
                </div>
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {active.role}
                </h3>
                <p className="mt-1 font-mono text-sm font-semibold text-primary">
                  {active.company}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                {active.summary}
              </p>

              <ul className="divide-y divide-border border-t border-border">
                {active.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 py-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {active.links.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {active.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-primary/50 bg-primary-soft px-3.5 py-1.5 font-mono text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        {link.kind === "github" ? (
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : link.kind === "live" ? (
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Right Visual Plate: film-strip frame */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-border-strong/75 bg-background">
                <Image
                  key={active.id}
                  src={active.image}
                  alt={`Pratinjau milestone engineering ${active.company}`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 480px"
                  className="exp-chapter-plate object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between border-b border-foreground/10 bg-background/60 px-4 py-1.5 font-chamfer text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/70"
                >
                  <span>KARIR · FRAME {active.index}</span>
                  <span className="text-primary">EXP-JOURNAL</span>
                </div>
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between font-mono text-xs">
                  <span className="text-primary">{active.period}</span>
                  <span className="text-foreground">{active.index} / 05</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
