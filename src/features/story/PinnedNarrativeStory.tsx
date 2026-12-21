"use client";

import React, { useState } from "react";
import { ArrowRight, Check, FileText, GitBranch, ShieldCheck, Sparkles } from "lucide-react";
import { HOME_COPY } from "@/content";
import { SystemObject } from "@/shared/motion/SystemObject";

const CHAPTER_ICONS = [FileText, GitBranch, Sparkles, ShieldCheck] as const;

export function PinnedNarrativeStory() {
  const [activeChapter, setActiveChapter] = useState(0);
  const active = HOME_COPY.story.chapters[activeChapter] ?? HOME_COPY.story.chapters[0];
  const ActiveIcon = CHAPTER_ICONS[activeChapter] ?? FileText;

  return (
    <section id="story" aria-label="Cara kerja dan pendekatan engineering" className="relative border-y border-border bg-surface/45 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">{HOME_COPY.story.eyebrow}</p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(2.8rem,6vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-foreground">{HOME_COPY.story.title}</h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-secondary">{HOME_COPY.story.intro}</p>

            <div className="mt-10 space-y-2">
              {HOME_COPY.story.chapters.map((chapter, index) => {
                const isActive = index === activeChapter;
                return (
                  <button key={chapter.eyebrow} type="button" onClick={() => setActiveChapter(index)} aria-pressed={isActive} className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors ${isActive ? "border-primary/60 bg-primary-soft" : "border-border bg-background/30 hover:border-border-strong"}`}>
                    <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[10px] ${isActive ? "border-primary bg-primary text-primary-foreground" : "border-border-strong text-muted"}`}>{String(index + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className={`block font-mono text-[10px] tracking-[0.15em] ${isActive ? "text-primary" : "text-muted"}`}>{chapter.eyebrow}</span>
                      <span className="mt-1 block font-display text-lg font-semibold text-foreground">{chapter.title}</span>
                    </span>
                    <ArrowRight className={`ml-auto mt-2 h-4 w-4 shrink-0 transition-transform ${isActive ? "text-primary" : "text-muted group-hover:translate-x-1"}`} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[2rem] border border-border-strong bg-background/55 p-4 shadow-[0_28px_80px_-42px_rgba(0,0,0,.95)] sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl border border-primary/40 bg-primary-soft text-primary"><ActiveIcon className="h-4 w-4" aria-hidden="true" /></span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-primary">BAB {String(activeChapter + 1).padStart(2, "0")} / 04</p>
                    <p className="font-display text-lg font-semibold text-foreground">{active.title}</p>
                  </div>
                </div>
                <span className="hidden rounded-full border border-border px-3 py-1 font-mono text-[10px] text-muted sm:inline-flex">{active.proof}</span>
              </div>

              <div className="relative mt-5 overflow-hidden rounded-2xl border border-border bg-surface p-4 sm:p-8">
                <SystemObject activeChapter={activeChapter} interactive={false} className="mx-auto max-w-[420px]" />
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-border bg-background/80 p-3 backdrop-blur-sm sm:inset-x-8">
                  <p className="text-sm leading-relaxed text-ink-secondary">{active.body}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {HOME_COPY.story.chapters.map((chapter, index) => (
                  <div key={`${chapter.proof}-${index}`} className={`flex items-center gap-2 rounded-xl border px-3 py-2 font-mono text-[10px] ${index === activeChapter ? "border-primary/40 text-primary" : "border-border text-muted"}`}>
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {chapter.proof}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
