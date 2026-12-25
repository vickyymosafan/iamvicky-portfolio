"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { FeaturedProject } from "@/domain/portfolio";
import { PortfolioInteractionsContext } from "@/shared/providers/PortfolioInteractionsContext";

const CommandPalette = dynamic(
  () => import("@/features/navigation/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);

const ProjectCaseStudyDialog = dynamic(
  () =>
    import("@/features/case-study/ProjectCaseStudyDialog").then(
      (m) => m.ProjectCaseStudyDialog
    ),
  { ssr: false }
);

/**
 * App-level client composition root for global interactive overlays
 * (Ctrl+K Command Palette & Project Case Study Dialog).
 */
export function PortfolioInteractions({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandLoaded, setCommandLoaded] = useState(false);
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null);
  const [dialogLoaded, setDialogLoaded] = useState(false);

  const openCommand = useCallback(() => {
    setCommandLoaded(true);
    setCommandOpen(true);
  }, []);

  const inspectProject = useCallback((project: FeaturedProject) => {
    setDialogLoaded(true);
    setActiveProject(project);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandLoaded(true);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Pause ambient CSS animations (ring spins, beams, scanlines, sails) in
  // sections that are off-screen so the compositor only animates what is
  // actually visible.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section, footer"));
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.setAttribute("data-ambient", entry.isIntersecting ? "on" : "off");
        }
      },
      { rootMargin: "12% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const value = useMemo(() => ({ openCommand, inspectProject }), [openCommand, inspectProject]);

  return (
    <PortfolioInteractionsContext.Provider value={value}>
      {children}

      {commandLoaded ? (
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={inspectProject}
        />
      ) : null}

      {dialogLoaded ? (
        <ProjectCaseStudyDialog project={activeProject} onClose={() => setActiveProject(null)} />
      ) : null}
    </PortfolioInteractionsContext.Provider>
  );
}
