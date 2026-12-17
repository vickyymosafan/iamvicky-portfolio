"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { FEATURED_PROJECTS } from "@/content/projects";
import {
  ARCHITECTURAL_EASE,
  KineticScrollBand,
  KineticTextReveal,
  RippleLink,
  ScrollDepthParallax,
} from "@/shared/motion";
import { useSmoothScroll } from "@/shared/providers";
import type { BackdropSlots } from "@/shared/ui/backdrops/types";
import { ArchiveVault } from "./ArchiveVault";
import { FeaturedShowcase } from "./FeaturedShowcase";

export interface WorkSectionProps {
  backdrops: BackdropSlots;
}

const WORK_KINETIC_ITEMS = [
  "PRODUCTION WEB APPS",
  "HORIZONTAL SHOWCASE",
  "HYBRID RAG & AI SEARCH",
  "CRAFTRIG MCP GOVERNANCE",
  "12-MODULE BUILDFLOW ERP",
  "NEXAPIP MT5 MARKETPLACE",
] as const;

export function WorkSection({ backdrops }: WorkSectionProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="projects" className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-28">
      {backdrops.work}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-72 left-6 z-20 hidden flex-col items-center gap-3 2xl:flex"
      >
        <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
          Scroll Down
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-primary/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <m.div
            initial={{ y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/90 px-4 py-1.5 font-mono text-xs font-medium text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-primary">01</span>
              <span className="text-muted">/</span>
              <span>Featured Engineering Work</span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[54px]">
              <KineticTextReveal text="Production Web Apps," />{" "}
              <KineticTextReveal text="AI Search" delay={0.1} className="text-primary" />{" "}
              <span className="text-foreground">&amp;</span>{" "}
              <KineticTextReveal text="MCP Tooling." delay={0.18} className="text-accent" />
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              From architecting 12-module BuildFlow ERP and building NexaPip Marketplace to hybrid
              RAG engines and Craftrig MCP, every system starts with clear boundaries and ships
              with measured proof.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects/buildflow-erp"
                className="cta-glow group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-6 py-3 font-mono text-xs font-semibold text-primary-foreground hover:bg-primary-hover sm:text-sm"
              >
                <span>Explore BuildFlow ERP Case Study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <RippleLink
                href="#film"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#film", -80);
                }}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-border-strong bg-surface/90 px-5 py-3 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary sm:text-sm"
              >
                <Play className="h-3.5 w-3.5 fill-current text-primary" aria-hidden="true" />
                <span>Watch Process Film</span>
              </RippleLink>
            </div>
          </m.div>

          <ScrollDepthParallax
            distance={26}
            className="relative mx-auto w-full max-w-[500px] lg:col-span-5 lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full opacity-80"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, var(--primary-glow) 0%, var(--accent-soft) 44%, transparent 72%)",
              }}
            />
            <div className="relative overflow-visible">
              <div className="studio-visual-blend relative aspect-[16/11] w-full overflow-hidden">
                <Image
                  src="/images/redesign/hero-work-monolith.jpg"
                  alt="Obsidian VM engineering emblem surrounded by golden orbital rings"
                  fill
                  sizes="(max-width: 1024px) 92vw, 520px"
                  className="animate-studio-float scale-[1.06] object-cover"
                />
              </div>
              <div className="studio-card absolute right-3 bottom-2 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="font-heading text-xs font-bold text-foreground">
                    {FEATURED_PROJECTS.length} Flagship Case Studies
                  </p>
                  <p className="font-mono text-[11px] text-muted">
                    Benchmarked · Horizontal Showcase
                  </p>
                </div>
              </div>
            </div>
          </ScrollDepthParallax>
        </div>

        <KineticScrollBand items={WORK_KINETIC_ITEMS} direction="left" />

        <FeaturedShowcase />

        <ArchiveVault backdrop={backdrops.archive} />
      </div>
    </section>
  );
}
