"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { CaseStudyRecord } from "@/domain/case-study";
import { useScrollSpy } from "@/shared/hooks/useScrollSpy";
import { useSmoothScroll } from "@/shared/providers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SECTION_LINKS = [
  { id: "cerita", navId: "cerita", label: "Cerita" },
  { id: "ui-asli", navId: "ui-asli", label: "UI asli" },
  { id: "alur", navId: "alur", label: "Alur" },
  { id: "modul", navId: "modul", label: "Modul" },
  { id: "arsitektur", navId: "arsitektur", label: "Arsitektur" },
] as const;

interface CaseStudyTopBarProps {
  study: CaseStudyRecord;
}

/**
 * Sticky case-study reading bar: section spy, anchors, repo shortcut and a
 * GSAP-driven reading progress line. No pinning, no scroll hijack.
 */
export function CaseStudyTopBar({ study }: CaseStudyTopBarProps) {
  const progressRef = useRef<HTMLSpanElement>(null);
  const { activeSection, scrolled } = useScrollSpy({
    entries: SECTION_LINKS,
    defaultSection: "atas",
    bottomSection: "arsitektur",
    triggerOffset: 180,
  });
  const { scrollTo } = useSmoothScroll();

  useGSAP(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress.toFixed(4)})`;
      },
    });

    return () => trigger.kill();
  });

  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault();
    scrollTo(target, window.innerWidth < 900 ? -102 : -76);
  };

  return (
    <header className="study-topbar" data-scrolled={scrolled ? "true" : "false"}>
      <div className="study-topbar-inner">
        <Link
          href="/#projects"
          className="study-topbar-back"
          aria-label="Kembali ke daftar proyek"
        >
          <ArrowLeft aria-hidden="true" />
          <span>Semua proyek</span>
        </Link>

        <p className="study-topbar-title">
          <span>{study.index}</span>
          <span>{study.shortTitle}</span>
        </p>

        <nav className="study-topbar-nav" aria-label="Bagian studi kasus">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.navId ? "location" : undefined}
              onClick={(event) => goTo(event, `#${item.id}`)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="study-topbar-actions">
          <a
            href={study.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="study-topbar-repo"
          >
            <Github aria-hidden="true" />
            <span>Repo</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <span className="study-topbar-progress" aria-hidden="true">
        <span ref={progressRef} />
      </span>
    </header>
  );
}
