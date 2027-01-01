"use client";

import React, { useCallback, useId, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Cpu,
  FileDown,
  Github,
  Globe,
  Layers,
  Linkedin,
  Search,
  X,
} from "lucide-react";
import { FEATURED_PROJECTS, PROFILE } from "@/content";
import type { FeaturedProject } from "@/domain/portfolio";
import { useSmoothScroll } from "@/shared/providers";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { useClipboard } from "@/shared/hooks/useClipboard";
import { useNativeDialog } from "@/shared/hooks/useNativeDialog";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: FeaturedProject) => void;
}

interface PaletteAction {
  id: string;
  group: "Bagian portofolio" | "Studi kasus" | "Aksi cepat";
  label: string;
  hint: string;
  keywords: string;
  icon: React.ElementType;
  run: () => void;
}

/**
 * Native <dialog> Command Palette (Ctrl+K / Cmd+K) aligned to MotionCraft Solar-Obsidian single theme.
 */
export function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { scrollTo, pauseScroll, resumeScroll } = useSmoothScroll();

  const { copied: copiedEmail, copy: copyEmail } = useClipboard({
    resetMs: 550,
    onReset: onClose,
  });

  const handleAfterClose = useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    resumeScroll();
  }, [resumeScroll]);

  const { dialogRef, close } = useNativeDialog({
    open,
    onClose,
    initialFocusRef: inputRef,
    onOpen: pauseScroll,
    onAfterClose: handleAfterClose,
  });

  const actions = useMemo<PaletteAction[]>(() => {
    const goTo = (selector: string) => {
      onClose();
      setTimeout(() => scrollTo(selector, -84), 40);
    };

    return [
      {
        id: "sec-hero",
        group: "Bagian portofolio",
        label: "01 · Beranda dan ringkasan",
        hint: "Sorotan",
        keywords: "home hero intro identity vicky mosafan",
        icon: ArrowRight,
        run: () => goTo("#hero"),
      },
      {
        id: "sec-story",
        group: "Bagian portofolio",
        label: "02 · Pendekatan engineering",
        hint: "4 prinsip",
        keywords: "about bio story philosophy structure craftrig",
        icon: ArrowRight,
        run: () => goTo("#story"),
      },
      {
        id: "sec-work",
        group: "Bagian portofolio",
        label: "03 · Studi kasus terpilih",
        hint: `${FEATURED_PROJECTS.length} sistem utama`,
        keywords: "work projects portfolio rag mcp erp nexapip buildflow arven",
        icon: ArrowRight,
        run: () => goTo("#projects"),
      },
      {
        id: "sec-archive",
        group: "Bagian portofolio",
        label: "03C · Arsip seluruh proyek",
        hint: "13 proyek",
        keywords: "archive vault shipped mql5 sim architect pos 3d cartoonverse commos laravel",
        icon: ArrowRight,
        run: () => goTo("#archive"),
      },
      {
        id: "sec-ai",
        group: "Bagian portofolio",
        label: "04 · Workflow AI",
        hint: "Spec · Craftrig · MotionCraft · browse-plus",
        keywords: "ai workflow process spec plan craftrig motioncraft browse browse-plus subagent relay dag evidence gate",
        icon: ArrowRight,
        run: () => goTo("#workflow"),
      },
      {
        id: "sec-exp",
        group: "Bagian portofolio",
        label: "05 · Pengalaman kerja",
        hint: "5 peran",
        keywords: "experience destino mql5 posyandu antosa mandiri career",
        icon: ArrowRight,
        run: () => goTo("#experience"),
      },
      {
        id: "sec-stack",
        group: "Bagian portofolio",
        label: "06 · Stack, riset, dan kredensial",
        hint: "2 riset · 1 IP · 22 sertifikat",
        keywords: "stack skills education publications sejurnal haki djki certifications leadership",
        icon: ArrowRight,
        run: () => goTo("#stack"),
      },
      {
        id: "sec-contact",
        group: "Bagian portofolio",
        label: "07 · Kontak dan profil",
        hint: "Email · CV · tautan",
        keywords: "contact hire email phone linkedin github",
        icon: ArrowRight,
        run: () => goTo("#contact"),
      },
      {
        id: "sec-about",
        group: "Bagian portofolio",
        label: "08 · Tentang",
        hint: "Profil dan prinsip kerja",
        keywords: "about bio profile principles vicky",
        icon: ArrowRight,
        run: () => goTo("#about"),
      },
      ...FEATURED_PROJECTS.map<PaletteAction>((project) => ({
        id: `proj-${project.id}`,
        group: "Studi kasus",
        label: project.title,
        hint: project.featuredTag,
        keywords: `${project.title} ${project.category} ${project.tech.join(" ")}`,
        icon: Layers,
        run: () => {
          onClose();
          setTimeout(() => onSelectProject(project), 50);
        },
      })),
      {
        id: "act-copy-email",
        group: "Aksi cepat",
        label: copiedEmail ? "Email tersalin" : `Salin email (${PROFILE.email})`,
        hint: "Papan klip",
        keywords: "email copy contact gmail",
        icon: copiedEmail ? Check : Copy,
        run: () => {
          void copyEmail(PROFILE.email);
        },
      },
      {
        id: "act-cv",
        group: "Aksi cepat",
        label: "Buka CV lengkap (PDF)",
        hint: "Tab baru",
        keywords: "cv resume pdf download",
        icon: FileDown,
        run: () => {
          window.open(PROFILE.cvPdfPath, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Aksi cepat",
        label: "Buka GitHub (@vickyymosafan)",
        hint: "Eksternal",
        keywords: "github repos code open source",
        icon: Github,
        run: () => {
          window.open(PROFILE.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-craftrig",
        group: "Aksi cepat",
        label: "Buka repositori Craftrig MCP",
        hint: "Open source",
        keywords: "craftrig mcp server typescript agent orchestration",
        icon: Cpu,
        run: () => {
          window.open(PROFILE.socials.craftrig, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-portfolio-3d",
        group: "Aksi cepat",
        label: "Buka portofolio 3D (iamvicky.vercel.app)",
        hint: "Showcase 3D",
        keywords: "3d portfolio iamvicky showcase external",
        icon: Globe,
        run: () => {
          window.open(PROFILE.socials.portfolio3d, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Aksi cepat",
        label: "Buka profil LinkedIn",
        hint: "Eksternal",
        keywords: "linkedin profile connect",
        icon: Linkedin,
        run: () => {
          window.open(PROFILE.socials.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [copiedEmail, copyEmail, onClose, onSelectProject, scrollTo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const clampedIndex = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
      );
    } else if (e.key === "Enter" && filtered[clampedIndex]) {
      e.preventDefault();
      filtered[clampedIndex].run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="native-modal native-modal-sm"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="mc-liquid-glass flex max-h-[80dvh] w-full flex-col overflow-hidden rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <h2 id={titleId} className="sr-only">
             Navigasi cepat dan perintah portofolio
          </h2>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
             placeholder="Cari bagian, studi kasus, atau aksi..."
             aria-label="Cari bagian portofolio, studi kasus, dan aksi"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
             aria-label="Tutup pencarian portofolio"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border text-muted hover:border-primary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div data-lenis-prevent className="overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <p className="py-10 text-center font-mono text-xs text-muted">
               Tidak ada bagian atau proyek yang cocok dengan &ldquo;{query}&rdquo;.
            </p>
          ) : (
             (["Bagian portofolio", "Studi kasus", "Aksi cepat"] as const).map((group) => {
              const items = filtered.filter((item) => item.group === group);
              if (items.length === 0) return null;

              return (
                <div key={group} className="mb-3 last:mb-0">
                  <div className="px-2.5 py-1.5 font-chamfer text-[11px] font-semibold uppercase tracking-[0.16em] text-primary/85">
                    {group}
                  </div>
                  <div className="space-y-1">
                    {items.map((item) => {
                      const globalIdx = filtered.findIndex((f) => f.id === item.id);
                      const isHighlighted = globalIdx === clampedIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.run}
                          onMouseEnter={() => setSelectedIndex(globalIdx)}
                          className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${
                            isHighlighted
                              ? "bg-primary-soft text-foreground"
                              : "text-ink-secondary hover:bg-surface-elevated"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isHighlighted ? "text-primary" : "text-muted"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-muted">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-surface-elevated/60 px-4 py-2.5 font-mono text-[11px] text-muted">
          <span className="inline-flex items-center gap-2">
            <BrandLogo size={18} className="shrink-0" />
            <span className="inline-flex items-center gap-1">
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
               <span>Navigasi · Enter buka</span>
            </span>
          </span>
           <span>Esc tutup</span>
        </div>
      </div>
    </dialog>
  );
}
