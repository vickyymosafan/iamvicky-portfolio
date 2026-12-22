"use client";

import React, { useMemo, useState } from "react";
import { Award, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { CERTIFICATIONS_LIST } from "@/content/credentials";
import { PROFILE } from "@/content/profile";
import { IssuerSeal } from "@/features/stack-credentials/IssuerSeal";
import {
  CERTIFICATION_CATEGORIES,
  filterCertifications,
  type CertificationFilter,
} from "@/domain/portfolio";
import { RippleLink } from "@/shared/motion";

const INITIAL_ALL_COUNT = 8;

const CERTIFICATION_LABELS: Record<CertificationFilter, string> = {
  All: "Semua",
  "Google Cloud & AI": "Google Cloud & AI",
  "Full-Stack & Backend": "Full-stack & Backend",
  "AI & Mobile": "AI & Mobile",
};

/**
 * Interactive Verified Credentials Panel:
 * - Filters all 22 LinkedIn-verified certifications across Google, CODEPOLITAN,
 *   ASEAN Foundation, Dicoding Indonesia, and Great Learning using pure domain selector.
 * - Keeps layout balanced on mobile & desktop with zero overlapping labels and direct verify links.
 */
export function CertificationFilterPanel() {
  const [activeCategory, setActiveCategory] = useState<CertificationFilter>("All");
  const [expandedAll, setExpandedAll] = useState(false);

  const filtered = useMemo(
    () => filterCertifications(CERTIFICATIONS_LIST, activeCategory),
    [activeCategory]
  );

  const counts = useMemo(() => {
    const map: Record<CertificationFilter, number> = {
      All: CERTIFICATIONS_LIST.length,
      "Google Cloud & AI": 0,
      "Full-Stack & Backend": 0,
      "AI & Mobile": 0,
    };
    for (const item of CERTIFICATIONS_LIST) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const shouldTruncate = activeCategory === "All" && !expandedAll && filtered.length > INITIAL_ALL_COUNT;
  const visibleItems = shouldTruncate ? filtered.slice(0, INITIAL_ALL_COUNT) : filtered;

  return (
    <div className="@container flex min-w-0 flex-col rounded-3xl border border-border bg-surface/90 p-5 sm:p-7 lg:col-span-12">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent-soft text-accent">
            <Award className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <span className="block font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-accent">
              05 // LISENSI DAN SERTIFIKASI
            </span>
            <h3 className="mt-0.5 font-heading text-xl font-bold leading-tight text-foreground sm:text-2xl">
              {CERTIFICATIONS_LIST.length} kredensial terverifikasi
            </h3>
          </div>
        </div>

        <RippleLink
          href={PROFILE.socials.googleSkills}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-strong bg-background/80 px-4 py-1.5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
        >
          <span>Profil Google Skills</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </RippleLink>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-5 flex flex-col gap-2 border-y border-border/70 py-4">
        <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-muted">
          Filter kategori
        </span>
        <div
          role="group"
          aria-label="Filter sertifikasi terverifikasi berdasarkan kategori"
          className="flex flex-wrap gap-1.5"
        >
          {CERTIFICATION_CATEGORIES.map((category) => {
            const selected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActiveCategory(category);
                  setExpandedAll(false);
                }}
                className={`min-h-9 cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background/70 text-ink-secondary hover:border-primary/60 hover:text-foreground"
                }`}
              >
                {CERTIFICATION_LABELS[category]} ({counts[category]})
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-3 mt-4 flex items-center justify-between font-mono text-[11px] text-muted">
        <span>
          Menampilkan {visibleItems.length} dari {filtered.length} kredensial
        </span>
      </div>

      {/* Certification Cards Grid */}
      <div className="grid auto-rows-fr grid-cols-1 gap-3 @md:grid-cols-2 @4xl:grid-cols-3">
        {visibleItems.map((cert, i) => (
          <a
            key={cert.id}
            href={cert.href}
            target="_blank"
            rel="noopener noreferrer"
            className="gallery-reveal group flex h-full min-w-0 flex-col gap-3 rounded-2xl border border-border bg-background/70 p-4 transition-[border-color,background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-background/90 hover:shadow-[0_10px_30px_-12px_rgba(200,241,105,0.25)] focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <div className="flex items-start justify-between gap-3">
              <IssuerSeal
                issuer={cert.issuer}
                className="h-10 w-10 shrink-0 opacity-90 transition-opacity duration-200 group-hover:opacity-100"
              />
              <span className="font-chamfer text-xs font-bold tabular-nums text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="break-words font-heading text-sm font-bold leading-snug text-foreground group-hover:text-primary">
                {cert.title}
              </h4>
              <p className="mt-1 line-clamp-2 break-words font-mono text-[11px] font-semibold text-accent">
                {cert.issuer}
              </p>
            </div>

            <div className="mt-auto space-y-2.5 border-t border-border/70 pt-3">
              <p className="break-words font-mono text-[11px] leading-relaxed text-muted">
                {cert.issued}
                {cert.credentialId ? ` · ID ${cert.credentialId}` : ""}
              </p>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-primary transition-colors group-hover:text-accent">
                <span>Verifikasi</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Expand / Collapse All 22 Control */}
      {activeCategory === "All" && filtered.length > INITIAL_ALL_COUNT ? (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            aria-expanded={expandedAll}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-background/80 px-5 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
          >
            {expandedAll ? (
              <>
                <span>Tampilkan lebih ringkas</span>
                <ChevronUp className="h-4 w-4 text-primary" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>Tampilkan semua {filtered.length} kredensial terverifikasi</span>
                <ChevronDown className="h-4 w-4 text-primary" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      ) : null}
    </div>
  );
}
