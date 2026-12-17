"use client";

import React from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import type { AdditionalProject } from "@/domain/portfolio";
import { SpotlightOverlay, SPRING_TACTILE, usePointerSpotlight } from "@/shared/motion";

export interface ArchiveSpotlightCardProps {
  item: AdditionalProject;
}

export function ArchiveSpotlightCard({ item }: ArchiveSpotlightCardProps) {
  const { ref, onPointerEnter, onPointerMove } = usePointerSpotlight<HTMLAnchorElement>();

  return (
    <m.a
      ref={ref}
      whileHover={{ y: -3 }}
      transition={SPRING_TACTILE}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`studio-spotlight-card group flex h-full flex-col justify-between gap-4 overflow-hidden rounded-2xl p-5 ${
        item.featured ? "studio-card-featured" : "studio-card"
      }`}
    >
      <SpotlightOverlay />

      {item.featured ? (
        <span className="relative z-10 inline-flex w-fit items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary-foreground">
          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
          <span>Featured</span>
        </span>
      ) : null}

      <div className="relative z-10 flex items-start gap-4">
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-border bg-[#0e1117]">
          <Image
            src={item.image}
            alt={`Icon for ${item.name}`}
            fill
            sizes="96px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <h4 className="font-heading text-base font-bold leading-snug text-foreground group-hover:text-primary">
            {item.name}
          </h4>
        </div>
      </div>

      <p className="relative z-10 text-xs leading-relaxed text-ink-secondary">{item.focus}</p>

      <div className="relative z-10 flex items-center justify-between border-t border-border pt-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
          <span>View Project</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:border-primary group-hover:text-primary"
          aria-hidden="true"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </m.a>
  );
}
