"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp, FolderGit2, RotateCcw } from "lucide-react";
import { ADDITIONAL_PROJECTS } from "@/content/projects";
import { HOME_COPY } from "@/content";
import { ARCHIVE_CATEGORIES, filterArchiveProjects, type ArchiveCategoryFilter } from "@/domain/portfolio";

const INITIAL_ARCHIVE_ROWS = 6;
const DISPLAY_CATEGORY: Record<ArchiveCategoryFilter, string> = {
  All: "Semua",
  "AI & data": "AI & data",
  "Full-stack": "Full-stack",
  Mobile: "Mobile",
  Fintech: "Fintech",
  Research: "Riset",
  "Open source": "Open source",
};

export function ScrambleArchiveDirectory() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategoryFilter>("All");
  const [showAllRows, setShowAllRows] = useState(false);
  const [activeFileCode, setActiveFileCode] = useState<string | null>(null);
  const filteredProjects = useMemo(() => filterArchiveProjects(ADDITIONAL_PROJECTS, activeCategory), [activeCategory]);
  const visibleProjects = activeCategory === "All" && !showAllRows ? filteredProjects.slice(0, INITIAL_ARCHIVE_ROWS) : filteredProjects;
  const counts = useMemo(() => Object.fromEntries(ARCHIVE_CATEGORIES.map((category) => [category, filterArchiveProjects(ADDITIONAL_PROJECTS, category).length])) as Record<ArchiveCategoryFilter, number>, []);
  const activeProject = visibleProjects.find((item) => item.fileCode === activeFileCode) ?? visibleProjects[0];

  const selectCategory = (category: ArchiveCategoryFilter) => {
    setActiveCategory(category);
    setShowAllRows(false);
    setActiveFileCode(null);
  };

  return (
    <div id="archive" className="relative">
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl"><div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-primary"><FolderGit2 className="h-4 w-4" aria-hidden="true" />{HOME_COPY.archive.eyebrow}</div><h3 className="mt-3 font-display text-[clamp(2.2rem,5vw,4.7rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-foreground">{HOME_COPY.archive.title}</h3><p className="mt-4 text-base text-ink-secondary">{HOME_COPY.archive.intro}</p></div>
        <div role="group" aria-label="Filter arsip proyek" className="flex max-w-xl flex-wrap gap-2">
          {ARCHIVE_CATEGORIES.map((category) => <button key={category} type="button" aria-pressed={category === activeCategory} onClick={() => selectCategory(category)} className={`min-h-10 rounded-full border px-4 font-mono text-xs font-semibold transition-colors ${category === activeCategory ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-muted hover:border-primary hover:text-foreground"}`}>{DISPLAY_CATEGORY[category]} <span className="opacity-60">({counts[category]})</span></button>)}
        </div>
      </div>

      {activeProject ? <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
        <div className="order-2 divide-y divide-border border-y border-border lg:order-1">
          {visibleProjects.map((item, index) => <button key={item.fileCode} type="button" aria-pressed={item.fileCode === activeProject.fileCode} aria-label={`Pilih pratinjau ${item.name}`} onClick={() => setActiveFileCode(item.fileCode)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveFileCode(item.fileCode); } }} className={`group flex min-h-[84px] w-full items-center justify-between gap-4 px-3 py-4 text-left transition-colors sm:px-5 ${item.fileCode === activeProject.fileCode ? "bg-primary-soft/60" : "hover:bg-primary-soft/40"}`}>
            <div className="flex min-w-0 items-center gap-4"><span className={`font-mono text-xs ${item.fileCode === activeProject.fileCode ? "text-foreground" : "text-primary"}`}>{String(index + 1).padStart(2, "0")}</span><div className="min-w-0"><p className={`truncate font-display text-xl font-semibold ${item.fileCode === activeProject.fileCode ? "text-primary" : "text-foreground"}`}>{item.name}</p><p className="mt-1 truncate font-mono text-[10px] text-muted">{item.fileCode} · {item.tags.join(" · ")}</p></div></div><span className={`inline-flex shrink-0 items-center gap-2 font-mono text-xs ${item.fileCode === activeProject.fileCode ? "text-primary" : "text-muted"}`}>{HOME_COPY.archive.open}<ArrowUpRight className={`h-4 w-4 transition-transform ${item.fileCode === activeProject.fileCode ? "-translate-y-0.5 translate-x-0.5" : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"}`} aria-hidden="true" /></span>
          </button>)}
        </div>
        <aside className="order-1 self-start rounded-[1.75rem] border border-border-strong bg-surface p-4 sm:p-5 lg:order-2 lg:sticky lg:top-24"><div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-background"><Image key={activeProject.fileCode} src={activeProject.image} alt={`Pratinjau ${activeProject.name}`} fill sizes="(max-width: 1024px) 92vw, 440px" className="object-cover" /><div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" /><span className="absolute left-3 top-3 rounded-full border border-primary/40 bg-background/85 px-3 py-1 font-mono text-[10px] text-primary">{activeProject.fileCode}</span></div><h4 className="mt-5 font-display text-2xl font-semibold text-foreground">{activeProject.name}</h4><p className="mt-2 text-sm leading-relaxed text-ink-secondary">{activeProject.focus}</p><div className="mt-5 flex flex-wrap gap-1.5">{activeProject.tags.map((tag) => <span key={tag} className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-muted">{tag}</span>)}</div><a href={activeProject.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 font-mono text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90">{HOME_COPY.archive.open}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a></aside>
      </div> : <div className="rounded-3xl border border-dashed border-border-strong p-10 text-center"><p className="font-display text-2xl font-semibold text-foreground">{HOME_COPY.archive.empty}</p><button type="button" onClick={() => selectCategory("All")} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 font-mono text-xs font-bold text-primary-foreground"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />{HOME_COPY.archive.reset}</button></div>}

      {activeCategory === "All" && filteredProjects.length > INITIAL_ARCHIVE_ROWS ? <div className="mt-5"><button type="button" onClick={() => { setShowAllRows((value) => !value); setActiveFileCode(null); }} aria-expanded={showAllRows} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong px-4 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary">{showAllRows ? "Tampilkan ringkas" : `Tampilkan semua ${filteredProjects.length} proyek`} {showAllRows ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}</button></div> : null}
    </div>
  );
}
