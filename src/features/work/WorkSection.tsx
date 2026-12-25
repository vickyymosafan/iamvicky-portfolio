"use client";

import React from "react";
import { FEATURED_PROJECTS } from "@/content/projects";
import { usePortfolioInteractions } from "@/shared/providers/PortfolioInteractionsContext";
import { WorkCinema } from "./WorkCinema";
import { ScrambleArchiveDirectory } from "./ScrambleArchiveDirectory";

const REEL_PROJECTS = FEATURED_PROJECTS.slice(0, 5);

export function WorkSection() {
  const { inspectProject } = usePortfolioInteractions();

  return <WorkCinema projects={REEL_PROJECTS} onInspectProject={inspectProject} />;
}

export function ProjectArchiveSection() {
  return (
    <section className="relative border-t border-border bg-background px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl"><ScrambleArchiveDirectory /></div>
    </section>
  );
}
