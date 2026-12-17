import React from "react";
import { ArrowUpRight, Cpu, Github, Globe, Linkedin, Phone } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { BackToTopButton } from "@/features/contact/ContactFooterActions";
import { MagneticCtaButtons } from "@/features/contact/MagneticCtaStage";

/**
 * MotionCraft Paket A Closing Act — `cta-magnetic-stage` + `footer-editorial-index`:
 * - Liquid Glass magnetic closing stage anchored by chamfered BrandLogo emblem.
 * - Architectural editorial footer with oversized typographic wordmark & content-visibility: auto.
 */
export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="mc-below-fold relative z-10 overflow-x-clip border-t border-border pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Magnetic Closing Stage (`cta-magnetic-stage`) */}
        <div className="mc-liquid-glass mc-chamfer-panel relative overflow-hidden p-7 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-45"
            style={{
              background:
                "radial-gradient(circle, rgba(245, 166, 35, 0.36) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 text-center lg:col-span-7 lg:text-left">
              <div className="inline-flex items-center gap-3">
                <BrandLogo size={42} className="shrink-0" />
                <span className="font-chamfer text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  07 // MAGNETIC CLOSING STAGE
                </span>
              </div>

              <h2 className="font-heading text-3xl font-bold leading-[1.03] tracking-[-0.03em] text-foreground sm:text-5xl">
                Let&apos;s ship fast,{" "}
                <span className="text-primary">production-verified software.</span>
              </h2>

              <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base lg:mx-0">
                {PROFILE.educationSummary}. Open to Full-Stack, Frontend, or Backend Engineer
                roles (Remote, Hybrid, or On-site) where Clean Architecture, strict typing, and
                deterministic AI workflows deliver measurable results.
              </p>

              <MagneticCtaButtons />
            </div>

            {/* Right Direct Channels */}
            <div className="space-y-3 lg:col-span-5">
              <a
                href={PROFILE.phoneHref}
                className="flex min-h-12 items-center justify-between rounded-2xl border border-border bg-background/75 px-4 py-3 text-sm text-foreground hover:border-primary"
              >
                <span className="flex items-center gap-2.5 font-mono text-xs">
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </span>
                <span className="font-mono text-[11px] text-muted">Jember, East Java, ID</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-12 items-center justify-between rounded-2xl border border-border bg-background/75 px-4 py-3 font-mono text-xs font-medium text-foreground hover:border-primary hover:text-primary"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-12 items-center justify-between rounded-2xl border border-border bg-background/75 px-4 py-3 font-mono text-xs font-medium text-foreground hover:border-primary hover:text-primary"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.socials.craftrig}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-12 items-center justify-between rounded-2xl border border-border bg-background/75 px-4 py-3 font-mono text-xs font-medium text-foreground hover:border-primary hover:text-primary"
                >
                  <span className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Craftrig MCP</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.socials.portfolio3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-12 items-center justify-between rounded-2xl border border-border bg-background/75 px-4 py-3 font-mono text-xs font-medium text-foreground hover:border-primary hover:text-primary"
                >
                  <span className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>3D Showcase</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Editorial Footer Index (`footer-editorial-index`) */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-b border-border pb-12 md:grid-cols-12">
          <div className="space-y-2 md:col-span-6">
            <p className="font-chamfer text-xs font-bold tracking-[0.2em] uppercase text-primary">
              SOLAR OBSIDIAN · MOTIONCRAFT PAKET A
            </p>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Precision engineering scrollytelling built with Next.js 16 App Router, React 19,
              GSAP ScrollTrigger, Framer Motion LazyMotion, Lenis, and Tailwind CSS v4.
            </p>
          </div>

          <div className="space-y-2 font-mono text-xs text-muted md:col-span-3">
            <div className="font-chamfer text-[11px] font-bold uppercase tracking-[0.16em] text-foreground">
              Story Chapters
            </div>
            <a href="#story" className="block hover:text-primary">
              02 · Pinned Narrative
            </a>
            <a href="#projects" className="block hover:text-primary">
              03 · Systems Film Reel
            </a>
            <a href="#workflow" className="block hover:text-primary">
              04 · Craftrig Constellation
            </a>
            <a href="#experience" className="block hover:text-primary">
              05 · Career Chronicle
            </a>
          </div>

          <div className="space-y-2 font-mono text-xs text-muted md:col-span-3">
            <div className="font-chamfer text-[11px] font-bold uppercase tracking-[0.16em] text-foreground">
              Performance Budget
            </div>
            <span className="block">60fps GPU-Composited Motion</span>
            <span className="block">Liquid Glass &le;14px Blur Cap</span>
            <span className="block">Reduced Motion &amp; Clean Arch</span>
          </div>
        </div>

        {/* Oversized Editorial Wordmark + Back to Top */}
        <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-heading text-4xl font-bold leading-none tracking-[-0.04em] text-foreground/90 sm:text-6xl lg:text-7xl">
              VICKY MOSAFAN
            </div>
            <p className="mt-3 font-mono text-xs text-muted">
              &copy; {new Date().getFullYear()} {PROFILE.fullName}. Structure first. Verify
              everything. Ship cleanly.
            </p>
          </div>

          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
