"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { ADDITIONAL_PROJECTS } from "@/content/projects";
import {
  ARCHIVE_CATEGORIES,
  filterArchiveProjects,
  type ArchiveCategoryFilter,
} from "@/domain/portfolio";
import {
  KineticTextReveal,
  RippleButton,
  ScrollDepthParallax,
  SectionReveal,
  SlidingPill,
  StaggerGroup,
  StaggerItem,
} from "@/shared/motion";
import { ArchiveSpotlightCard } from "./ArchiveSpotlightCard";

export interface ArchiveVaultProps {
  backdrop?: React.ReactNode;
}

export function ArchiveVault({ backdrop }: ArchiveVaultProps) {
  const [archiveCategory, setArchiveCategory] = useState<ArchiveCategoryFilter>("All");
  const [archiveQuery, setArchiveQuery] = useState("");

  const filteredArchive = useMemo(
    () => filterArchiveProjects(ADDITIONAL_PROJECTS, archiveCategory, archiveQuery),
    [archiveCategory, archiveQuery]
  );

  return (
    <div
      id="archive"
      className="cv-auto-section relative scroll-mt-24 space-y-10 border-t border-border pt-20"
    >
      {backdrop}

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <SectionReveal className="space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span>Archive Vault {"//"} Additional Releases</span>
          </div>

          <h3 className="font-heading text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <KineticTextReveal text="Additional Shipped" />{" "}
            <KineticTextReveal
              text="Systems & Utilities."
              delay={0.1}
              className="text-primary"
            />
          </h3>

          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Beyond flagship web platforms, I ship targeted backend APIs, published algorithmic
            trading tools on MQL5 Market, and practical developer utilities. Filter or search
            directly below.
          </p>
        </SectionReveal>

        <ScrollDepthParallax
          distance={22}
          className="relative mx-auto w-full max-w-[480px] lg:col-span-5 lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-full opacity-75"
            style={{
              background:
                "radial-gradient(circle at 52% 48%, var(--primary-glow) 0%, var(--primary-soft) 42%, transparent 72%)",
            }}
          />
          <div className="studio-visual-blend relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src="/images/redesign/hero-archive-vault.jpg"
              alt="Obsidian VM archive vault surrounded by glowing amber orbital rings"
              fill
              sizes="(max-width: 1024px) 92vw, 500px"
              className="animate-studio-float scale-[1.06] object-cover"
            />
          </div>
        </ScrollDepthParallax>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-full border border-border bg-surface/90 p-1"
          role="tablist"
          aria-label="Filter archived systems by category"
        >
          {ARCHIVE_CATEGORIES.map((cat) => {
            const active = archiveCategory === cat;
            return (
              <RippleButton
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setArchiveCategory(cat)}
                className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium ${
                  active
                    ? "bg-primary font-semibold text-primary-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {active ? (
                  <SlidingPill className="pointer-events-none absolute inset-0 rounded-full bg-primary shadow-[0_0_20px_-4px_var(--primary-glow)]" />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </RippleButton>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={archiveQuery}
            onChange={(e) => setArchiveQuery(e.target.value)}
            placeholder="Search shipped archive..."
            aria-label="Search archived systems and utilities"
            className="min-h-11 w-full rounded-full border border-border-strong bg-surface py-2 pr-9 pl-10 font-mono text-xs text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
          />
          {archiveQuery ? (
            <button
              type="button"
              onClick={() => setArchiveQuery("")}
              aria-label="Clear archive search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-1 text-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {filteredArchive.length === 0 ? (
        <div className="studio-card rounded-2xl p-10 text-center font-mono text-xs text-muted">
          No archived systems match &ldquo;{archiveQuery}&rdquo;.
        </div>
      ) : (
        <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredArchive.map((item) => (
            <StaggerItem key={item.name} className="h-full">
              <ArchiveSpotlightCard item={item} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}
    </div>
  );
}
