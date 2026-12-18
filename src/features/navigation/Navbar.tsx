"use client";

import React, { useEffect, useState } from "react";
import * as m from "framer-motion/m";
import { ArrowRight, ArrowUpRight, Command, FileDown, Menu, X } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";
import { SlidingPill } from "@/shared/motion/reveals";
import { DecodeText } from "@/shared/motion/motioncraft-primitives";
import { RippleButton, RippleLink } from "@/shared/motion/ripple";
import { useScrollSpy, type ScrollSpyEntry } from "@/shared/hooks/useScrollSpy";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { usePortfolioInteractions } from "@/shared/providers/PortfolioInteractionsContext";

export const STORY_NAV_ITEMS = [
  { id: "hero", index: "01", label: "Home" },
  { id: "story", index: "02", label: "About" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "workflow", index: "04", label: "Workflow" },
  { id: "experience", index: "05", label: "Experience" },
  { id: "stack", index: "06", label: "Credentials" },
  { id: "contact", index: "07", label: "Contact" },
] as const;

export const STORY_SPY_MAP: readonly ScrollSpyEntry[] = [
  { id: "hero", navId: "hero" },
  { id: "story", navId: "story" },
  { id: "projects", navId: "projects" },
  { id: "more-systems", navId: "projects" },
  { id: "archive", navId: "projects" },
  { id: "workflow", navId: "workflow" },
  { id: "experience", navId: "experience" },
  { id: "stack", navId: "stack" },
  { id: "contact", navId: "contact" },
];

/**
 * MotionCraft Floating Liquid Glass Navigation Dock (`nav-liquid-glass-dock`):
 * - Single GPU-safe blurred capsule (<=14px blur cap) with 1px specular rim.
 * - Single Solar-Obsidian dark theme (no dual theme toggle).
 * - Width-pinned A-Z decode micro-labels & active spring pill indicator.
 */
export function Navbar() {
  const { openCommand } = usePortfolioInteractions();
  const { scrollTo } = useSmoothScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { activeSection, scrolled } = useScrollSpy({
    entries: STORY_SPY_MAP,
    defaultSection: "hero",
    bottomSection: "contact",
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollTo(`#${id}`, id === "hero" ? 0 : -84);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:px-6">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled
            ? "mc-liquid-glass"
            : "border border-border/70 bg-background/75 shadow-[0_14px_38px_-22px_rgba(0,0,0,0.7)]"
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="group inline-flex min-h-10 shrink-0 items-center gap-2.5 rounded-full pr-1 text-foreground"
        >
          <BrandLogo
            size={34}
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-sm font-bold tracking-tight">
              {PROFILE.displayName}
            </span>
            <span className="hidden font-chamfer text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/90 xl:block">
              <DecodeText text="FULL-STACK · AI" triggerOnHover />
            </span>
          </span>
        </a>

        {/* Desktop Scrollytelling Chapter Nav */}
        <nav
          aria-label="Primary story navigation"
          className="hidden items-center gap-0.5 rounded-full border border-border/80 bg-background/60 p-1 lg:flex"
        >
          {STORY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors xl:gap-1.5 xl:px-3 ${
                  isActive
                    ? "bg-primary font-semibold text-primary-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {isActive ? (
                  <SlidingPill className="pointer-events-none absolute inset-0 rounded-full bg-primary shadow-[0_0_20px_-4px_var(--primary-glow)]" />
                ) : null}
                <span className="relative z-10 hidden opacity-75 xl:inline">{item.index}</span>
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Action Cluster */}
        <div className="flex shrink-0 items-center gap-2">
          <RippleButton
            onClick={openCommand}
            aria-label="Search Ctrl K"
            title="Search portfolio (Ctrl+K)"
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-surface/85 px-3 py-1.5 font-mono text-xs font-medium text-ink-secondary hover:border-primary hover:text-foreground"
          >
            <Command className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span className="hidden xl:inline">Index</span>
            <kbd className="hidden rounded-full border border-border bg-surface-elevated px-1.5 py-0.5 text-[11px] text-muted sm:inline lg:hidden xl:inline">
              Ctrl K
            </kbd>
          </RippleButton>

          <RippleLink
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="cta-glow mc-chamfer-btn group hidden min-h-10 items-center gap-1.5 bg-primary px-4 py-1.5 font-chamfer text-xs font-bold tracking-[0.08em] uppercase text-primary-foreground hover:bg-primary-hover md:inline-flex"
          >
            <DecodeText text="Let's Talk" triggerOnHover />
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </RippleLink>

          <RippleButton
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground hover:border-primary lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </RippleButton>
        </div>
      </div>

      {/* Mobile Chamfered Glass Drawer */}
      {mobileMenuOpen ? (
        <m.nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
          className="pointer-events-auto mc-liquid-glass mx-auto mt-3 max-w-6xl rounded-3xl p-4 shadow-2xl lg:hidden"
        >
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {STORY_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 font-mono text-xs font-medium ${
                        isActive
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-foreground hover:bg-surface-elevated"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="opacity-70">{item.index}</span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-border pt-3 sm:grid-cols-2">
              <a
                href={PROFILE.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-4 py-2.5 font-mono text-xs font-semibold text-foreground hover:border-primary"
              >
                <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="mc-chamfer-btn flex min-h-11 items-center justify-center gap-2 bg-primary px-4 py-2.5 font-chamfer text-xs font-bold tracking-[0.08em] uppercase text-primary-foreground hover:bg-primary-hover"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
        </m.nav>
      ) : null}
    </header>
  );
}
