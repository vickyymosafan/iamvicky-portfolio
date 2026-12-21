"use client";

import React from "react";
import { FEATURED_PROJECTS } from "@/content/projects";
import { HOME_COPY } from "@/content";
import { usePortfolioInteractions } from "@/shared/providers/PortfolioInteractionsContext";
import { ProjectOrbit } from "./ProjectOrbit";
import { ScrambleArchiveDirectory } from "./ScrambleArchiveDirectory";

export function WorkSection() {
  const { inspectProject } = usePortfolioInteractions();

  return (
    <section id="projects" aria-label="Karya dan arsip proyek" className="relative border-t border-border bg-background px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <ProjectOrbit projects={FEATURED_PROJECTS} onInspectProject={inspectProject} />
        <div className="mt-16 grid gap-2 border-y border-border py-4 font-mono text-[10px] tracking-[0.14em] text-muted sm:grid-cols-3">
          <span>21 PROYEK DIKIRIM</span>
          <span className="text-primary">CRAFT RIG / 40 TOOLS</span>
          <span className="sm:text-right">MOBILE / AI / FULL-STACK</span>
        </div>
        <p className="sr-only">{HOME_COPY.archive.intro}</p>
      </div>
    </section>
  );
}

export function ProjectArchiveSection() {
  return (
    <section className="relative border-t border-border bg-background px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl"><ScrambleArchiveDirectory /></div>
    </section>
  );
}
