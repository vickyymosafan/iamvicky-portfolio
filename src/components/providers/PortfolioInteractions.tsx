"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { FeaturedProject } from "@/domain/portfolio";

const CommandPalette = dynamic(
  () => import("@/components/navigation/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);

const ProjectCaseStudyDialog = dynamic(
  () =>
    import("@/components/sections/ProjectCaseStudyDialog").then(
      (m) => m.ProjectCaseStudyDialog
    ),
  { ssr: false }
);

interface PortfolioInteractionsValue {
  openCommand: () => void;
  inspectProject: (project: FeaturedProject) => void;
}

const PortfolioInteractionsContext = createContext<PortfolioInteractionsValue>({
  openCommand: () => {},
  inspectProject: () => {},
});

/**
 * Client island holding the home page's interactive state (⌘K palette + case
 * study dialog). Sections are rendered by the Server Component page and passed
 * as children, so only components that actually need this state hydrate it.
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

  const value = useMemo(() => ({ openCommand, inspectProject }), [openCommand, inspectProject]);

  return (
    <PortfolioInteractionsContext.Provider value={value}>
      {children}

      {/* Native <dialog> Command Palette */}
      {commandLoaded ? (
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={inspectProject}
        />
      ) : null}

      {/* Native <dialog> Project Case Study Modal */}
      {dialogLoaded ? (
        <ProjectCaseStudyDialog project={activeProject} onClose={() => setActiveProject(null)} />
      ) : null}
    </PortfolioInteractionsContext.Provider>
  );
}

export function usePortfolioInteractions() {
  return useContext(PortfolioInteractionsContext);
}
