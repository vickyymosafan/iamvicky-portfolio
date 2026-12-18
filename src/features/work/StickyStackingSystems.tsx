"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2, ExternalLink, Github, Layers } from "lucide-react";
import type { FeaturedProject } from "@/domain/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StickyStackingSystemsProps {
  projects: readonly FeaturedProject[];
  onInspectProject: (project: FeaturedProject) => void;
}

/**
 * MotionCraft Paket A — `sticky-stacking-cards`:
 * - Scroll-pinned stacking depth deck where each production system card pins cleanly
 *   and recedes gently in scale (`1 -> 0.95`) as the next card overlaps it.
 * - Gated cleanly inside `gsap.matchMedia()` for reduced-motion & desktop polish.
 */
export function StickyStackingSystems({
  projects,
  onInspectProject,
}: StickyStackingSystemsProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".mc-stack-card");
        cards.forEach((card, idx) => {
          if (idx === cards.length - 1) return;
          const nextCard = cards[idx + 1];
          if (!nextCard) return;

          gsap.to(card, {
            scale: 0.945,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 82%",
              end: "top 24%",
              scrub: 0.4,
              fastScrollEnd: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [projects.length] }
  );

  return (
    <div id="more-systems" ref={scopeRef} className="relative border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-accent">
              <span className="h-2 w-2 rotate-45 bg-accent" aria-hidden="true" />
              <span>03B // LIVE PRODUCTION LAUNCHES</span>
            </div>
            <h3 className="font-heading text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-4xl">
              Production AI, Healthcare PWA &amp;{" "}
              <span className="text-primary">Fintech Launches.</span>
            </h3>
          </div>
          <p className="max-w-sm font-mono text-xs text-muted">
            Additional shipped systems spanning peer-reviewed academic AI research, community
            healthcare, and financial transparency.
          </p>
        </div>

        <div className="space-y-8 md:space-y-12">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              style={{
                top: `calc(5.25rem + ${idx * 1.15}rem)`,
              }}
              className="mc-stack-card origin-top rounded-3xl border border-border-strong/75 bg-surface/95 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] will-change-transform sm:p-8 md:sticky"
            >
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                {/* Left Content */}
                <div className="space-y-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="rounded-md border border-primary/40 bg-primary-soft px-2.5 py-0.5 font-chamfer font-bold text-primary">
                      LIVE 0{idx + 1} / 0{projects.length}
                    </span>
                    <span className="text-muted">·</span>
                    <span className="text-accent">{project.category}</span>
                    <span className="text-muted">·</span>
                    <span className="text-ink-secondary">{project.featuredTag}</span>
                  </div>

                  <div>
                    <h4 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {project.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-muted">{project.subtitle}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="space-y-2 border-t border-border/80 pt-4">
                    {project.engineeringDecisions.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="mc-chamfer-btn inline-flex min-h-11 cursor-pointer items-center gap-2 bg-primary px-4 py-2 font-chamfer text-xs font-bold tracking-[0.1em] uppercase text-primary-foreground hover:bg-primary-hover"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect Architecture</span>
                    </button>

                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-strong bg-background/70 px-4 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                      >
                        {link.kind === "github" ? (
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right Plate & Metrics */}
                <div className="space-y-4 lg:col-span-5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-strong/70 bg-background">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 1024px) 92vw, 440px"
                      className="object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-border bg-background/75 p-3"
                      >
                        <div className="font-heading text-base font-bold text-primary tabular-nums sm:text-lg">
                          {metric.value}
                        </div>
                        <div className="font-mono text-[11px] font-semibold uppercase text-foreground">
                          {metric.label}
                        </div>
                        {metric.detail ? (
                          <div className="truncate text-[11px] text-muted">{metric.detail}</div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
