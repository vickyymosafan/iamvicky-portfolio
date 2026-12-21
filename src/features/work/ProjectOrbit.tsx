"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink, Github, Smartphone } from "lucide-react";
import { HOME_COPY, PROJECT_COPY } from "@/content";
import type { FeaturedProject } from "@/domain/portfolio";

interface ProjectOrbitProps {
  projects: readonly FeaturedProject[];
  onInspectProject: (project: FeaturedProject) => void;
}

function ProjectImage({ project }: { project: FeaturedProject }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="grid h-full min-h-56 place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(200,241,105,.18),transparent_38%),#07110F] p-8">
        <div className="text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-primary/50 bg-primary-soft text-primary"><Smartphone className="h-6 w-6" aria-hidden="true" /></div>
          <p className="mt-3 font-mono text-xs text-muted">Pratinjau visual / {project.title}</p>
        </div>
      </div>
    );
  }
  return <Image src={project.image} alt={`Pratinjau visual ${project.title}`} fill sizes="(max-width: 768px) 86vw, (max-width: 1024px) 42vw, 480px" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" onError={() => setFailed(true)} />;
}

function ProjectCard({ project, index, onInspectProject }: { project: FeaturedProject; index: number; onInspectProject: (project: FeaturedProject) => void }) {
  const isLocal = project.access === "local-exploration";
  const copy = PROJECT_COPY[project.id] ?? project;
  const primaryLink = project.links[0];
  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-border-strong bg-surface shadow-[0_28px_70px_-44px_rgba(0,0,0,.95)] transition-colors hover:border-primary/60 lg:min-h-[500px]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
        <ProjectImage project={project} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-primary px-3 py-1 font-mono text-[10px] font-bold text-primary-foreground">{String(index + 1).padStart(2, "0")} / {String(5).padStart(2, "0")}</span>
          <span className="rounded-full border border-border-strong bg-background/80 px-3 py-1 font-mono text-[10px] text-foreground">{project.discipline ?? project.category}</span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <p className="max-w-[80%] truncate rounded-full border border-primary/40 bg-background/85 px-3 py-1 font-mono text-[10px] text-primary">{project.featuredTag}</p>
          {isLocal ? <span className="shrink-0 rounded-full border border-accent/50 bg-background/85 px-2.5 py-1 font-mono text-[10px] text-accent">{HOME_COPY.work.localExploration}</span> : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="font-mono text-[10px] tracking-[0.14em] text-muted">{copy.subtitle} · {project.year}</div>
        <h3 className="mt-2 font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-foreground">{project.title}</h3>
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-secondary">{copy.summary}</p>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {project.metrics.map((metric) => <div key={metric.label} className="min-w-0 rounded-xl border border-border bg-background/55 p-2.5"><div className="truncate font-display text-lg font-semibold text-primary">{metric.value}</div><div className="truncate font-mono text-[9px] text-muted">{metric.label}</div></div>)}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-5">
          <button type="button" onClick={() => onInspectProject(project)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 font-mono text-[11px] font-bold text-primary-foreground hover:bg-primary-hover" aria-label={HOME_COPY.work.openCaseStudy(project.title)}>
            {HOME_COPY.work.openCaseStudy(project.title)} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          {primaryLink ? <a href={primaryLink.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong px-3.5 font-mono text-[11px] text-muted hover:border-primary hover:text-foreground"><span>{primaryLink.kind === "github" ? <Github className="h-3.5 w-3.5" aria-hidden="true" /> : <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}</span>{primaryLink.label}</a> : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectOrbit({ projects, onInspectProject }: ProjectOrbitProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia?.("(pointer: coarse)");
    if (!query) return;
    const update = () => setCoarsePointer(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = orbit.getBoundingClientRect();
        const range = Math.max(orbit.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.28 - rect.top) / range));
        orbit.style.setProperty("--orbit-progress", progress.toFixed(3));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const visibleProjects = projects.slice(0, 5);
  return (
    <div ref={orbitRef} className="relative lg:min-h-[125vh]">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">{HOME_COPY.work.eyebrow}</p><h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-foreground">{HOME_COPY.work.title}</h2><p className="mt-4 max-w-xl text-base text-ink-secondary">{HOME_COPY.work.intro}</p></div>
        <div className="font-mono text-xs text-muted">{String(activeIndex + 1).padStart(2, "0")} / {String(visibleProjects.length).padStart(2, "0")}</div>
      </div>

      <div className="lg:sticky lg:top-28">
        <div className={`project-orbit-track ${coarsePointer ? "is-coarse" : ""}`} onScroll={(event) => { const cardWidth = event.currentTarget.clientWidth * 0.86; setActiveIndex(Math.round(event.currentTarget.scrollLeft / Math.max(cardWidth, 1))); }}>
          {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onInspectProject={onInspectProject} />)}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-muted"><span>{coarsePointer ? "GESER UNTUK MENJELAJAHI" : "ORBIT / SISTEM PRODUK"}</span><div className="flex gap-1.5">{visibleProjects.map((project, index) => <button key={project.id} type="button" aria-label={`Pilih proyek ${project.title}`} onClick={() => { setActiveIndex(index); document.querySelectorAll<HTMLElement>(".project-orbit-track > article")[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }); }} className={`h-2 rounded-full transition-all ${activeIndex === index ? "w-8 bg-primary" : "w-2 bg-border-strong"}`} />)}</div></div>
    </div>
  );
}
