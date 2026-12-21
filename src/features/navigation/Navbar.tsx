"use client";

import React, { useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { ArrowRight, Command, FileDown, Menu, X } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";
import { RippleButton, RippleLink } from "@/shared/motion/ripple";
import { useScrollSpy, type ScrollSpyEntry } from "@/shared/hooks/useScrollSpy";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { usePortfolioInteractions } from "@/shared/providers/PortfolioInteractionsContext";

export const SYSTEMS_NAV_ITEMS = [
  { id: "projects", index: "01", label: HOME_COPY.navigation.work },
  { id: "workflow", index: "02", label: HOME_COPY.navigation.process },
  { id: "about", index: "03", label: HOME_COPY.navigation.about },
  { id: "contact", index: "04", label: HOME_COPY.navigation.contact },
] as const;

/** Kept as an export for the legacy chapter rail while the page migrates. */
export const STORY_NAV_ITEMS = [
  { id: "hero", index: "00", label: "Beranda" },
  ...SYSTEMS_NAV_ITEMS,
  { id: "experience", index: "05", label: "Pengalaman" },
  { id: "stack", index: "06", label: "Bukti" },
] as const;

export const STORY_SPY_MAP: readonly ScrollSpyEntry[] = [
  { id: "hero", navId: "hero" },
  { id: "projects", navId: "projects" },
  { id: "archive", navId: "projects" },
  { id: "workflow", navId: "workflow" },
  { id: "about", navId: "about" },
  { id: "experience", navId: "experience" },
  { id: "stack", navId: "stack" },
  { id: "contact", navId: "contact" },
];

export function Navbar() {
  const { openCommand } = usePortfolioInteractions();
  const { scrollTo } = useSmoothScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const { activeSection, scrolled } = useScrollSpy({
    entries: STORY_SPY_MAP,
    defaultSection: "hero",
    bottomSection: "contact",
  });

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    menuTriggerRef.current?.focus();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
        return;
      }
      if (event.key === "Tab" && mobileMenuOpen && drawerRef.current) {
        const focusable = Array.from(drawerRef.current.querySelectorAll<HTMLElement>("a, button, [tabindex]:not([tabindex='-1'])"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const first = drawerRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
  }, [mobileMenuOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    closeMobileMenu();
    scrollTo(`#${id}`, id === "hero" ? 0 : -92);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled
            ? "mc-liquid-glass border-border-strong/70 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.9)]"
            : "border-border/70 bg-background/80 shadow-[0_14px_38px_-22px_rgba(0,0,0,0.7)]"
        }`}
      >
        <a
          href="#hero"
          onClick={(event) => handleNavClick(event, "hero")}
          className="group inline-flex min-h-10 shrink-0 items-center gap-2.5 rounded-full pr-1 text-foreground"
        >
          <BrandLogo size={34} className="shrink-0 transition-transform duration-200 group-hover:rotate-6" />
          <span className="hidden leading-tight sm:flex sm:flex-col">
            <span className="font-heading text-sm font-bold tracking-tight">{PROFILE.displayName}</span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-primary">PRODUCT / AI</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 rounded-full bg-background/45 p-1 lg:flex">
          {SYSTEMS_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleNavClick(event, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 font-mono text-[11px] font-semibold transition-colors ${
                  isActive ? "bg-primary text-primary-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                <span className="opacity-60">{item.index}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            ref={menuTriggerRef}
            onClick={openCommand}
            aria-label={HOME_COPY.navigation.command}
            title="Cari portofolio (Ctrl+K)"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface/85 px-3 font-mono text-xs font-semibold text-ink-secondary hover:border-primary hover:text-foreground"
          >
            <Command className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span className="hidden xl:inline">Cari</span>
            <kbd className="hidden rounded-full border border-border bg-surface-elevated px-1.5 py-0.5 text-[10px] text-muted sm:inline">Ctrl K</kbd>
          </button>
          <RippleLink
            href="#projects"
            onClick={(event) => handleNavClick(event, "projects")}
            className="hidden min-h-10 items-center gap-2 rounded-full bg-primary px-4 font-mono text-xs font-bold text-primary-foreground hover:bg-primary-hover md:inline-flex"
          >
            {HOME_COPY.navigation.explore}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </RippleLink>
          <RippleButton
            onClick={() => setMobileMenuOpen((value) => !value)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? HOME_COPY.navigation.closeMenu : HOME_COPY.navigation.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:border-primary lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </RippleButton>
        </div>
      </div>

      {mobileMenuOpen ? (
        <m.nav
          ref={drawerRef}
          id="mobile-nav-drawer"
          aria-label="Navigasi mobile"
          aria-modal="true"
          role="dialog"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
          className="pointer-events-auto mc-liquid-glass mx-auto mt-3 max-w-6xl rounded-3xl border-border-strong/70 p-4 shadow-2xl lg:hidden"
        >
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {SYSTEMS_NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => handleNavClick(event, item.id)}
                  className={`flex min-h-12 items-center justify-between rounded-2xl px-4 font-mono text-xs font-semibold ${
                    activeSection === item.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-surface-elevated"
                  }`}
                >
                  <span className="flex items-center gap-3"><span className="opacity-60">{item.index}</span>{item.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid gap-2 border-t border-border pt-3 sm:grid-cols-2">
            <a href={PROFILE.cvPdfPath} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-4 font-mono text-xs font-semibold text-foreground hover:border-primary">
              <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
              {HOME_COPY.navigation.downloadCv}
            </a>
            <a href="#projects" onClick={(event) => handleNavClick(event, "projects")} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 font-mono text-xs font-bold text-primary-foreground hover:bg-primary-hover">
              {HOME_COPY.navigation.explore}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </m.nav>
      ) : null}
    </header>
  );
}
