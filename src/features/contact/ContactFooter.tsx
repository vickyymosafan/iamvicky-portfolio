import React from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { SmoothScrollLink } from "@/shared/motion";
import { BackToTopButton, CopyEmailButton } from "@/features/contact/ContactFooterActions";

const QUICK_NAV: Array<{ href: string; label: string }> = [
  { href: "#projects", label: "Proyek" },
  { href: "#workflow", label: "Workflow" },
  { href: "#experience", label: "Pengalaman" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "Tentang" },
];

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-border px-5 pb-10 pt-24 sm:px-8 sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[-18%] h-[32rem] w-[32rem] bg-[radial-gradient(circle,rgba(200,241,105,0.12),transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="about-reveal grid gap-12 rounded-[2rem] border border-border-strong bg-surface p-7 shadow-[0_30px_90px_-48px_rgba(0,0,0,0.95)] sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:p-16">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">
              {HOME_COPY.contact.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.065em] text-foreground">
              {HOME_COPY.contact.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary">
              {HOME_COPY.contact.body}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 font-mono text-xs font-bold text-primary-foreground hover:bg-primary-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {HOME_COPY.contact.start}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <CopyEmailButton email={PROFILE.email} />
              <a
                href={PROFILE.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-background/80 px-5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
              >
                <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
                Unduh CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-between rounded-2xl border border-border px-4 text-ink-secondary hover:border-primary hover:text-foreground"
            >
              <span className="flex items-center gap-3">
                <Github className="h-4 w-4 text-primary" aria-hidden="true" />
                {HOME_COPY.contact.github}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-between rounded-2xl border border-border px-4 text-ink-secondary hover:border-primary hover:text-foreground"
            >
              <span className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                LinkedIn
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.phoneHref}
              className="flex min-h-12 items-center justify-between rounded-2xl border border-border px-4 text-ink-secondary hover:border-primary hover:text-foreground"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                {PROFILE.phone}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
        </div>
        </div>

        <nav aria-label="Navigasi cepat" className="border-b border-border py-8">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {QUICK_NAV.map((item) => (
              <li key={item.href}>
                <SmoothScrollLink
                  href={item.href}
                  scrollOffset={-84}
                  className="inline-flex min-h-11 items-center font-mono text-xs font-semibold tracking-[0.12em] text-ink-secondary hover:text-primary"
                >
                  {item.label}
                </SmoothScrollLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-6 border-b border-border py-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo size={38} />
            <div>
              <p className="font-display text-sm font-semibold text-foreground">
                {PROFILE.displayName}
              </p>
              <p className="font-mono text-[10px] tracking-[0.15em] text-muted">
                PRODUCT ENGINEER / AI SYSTEMS
              </p>
            </div>
          </div>
          <p className="max-w-sm font-mono text-[10px] leading-relaxed text-muted">
            {PROFILE.motto}
          </p>
          <BackToTopButton />
        </div>
        <p className="pt-5 font-mono text-[10px] text-muted">
          © {new Date().getFullYear()} {PROFILE.fullName}. Dibangun dengan ketelitian dan bukti.
        </p>
      </div>
    </footer>
  );
}
