import React from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { BackToTopButton } from "@/features/contact/ContactFooterActions";

export function ContactFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border px-5 pb-10 pt-24 sm:px-8 sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-[-18%] h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 rounded-[2rem] border border-border-strong bg-surface p-7 shadow-[0_30px_90px_-48px_rgba(0,0,0,.95)] sm:p-12 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:p-16">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">{HOME_COPY.contact.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.065em] text-foreground">{HOME_COPY.contact.title}</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary">{HOME_COPY.contact.body}</p>
            <a href={`mailto:${PROFILE.email}`} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 font-mono text-xs font-bold text-primary-foreground hover:bg-primary-hover"><Mail className="h-4 w-4" aria-hidden="true" />{HOME_COPY.contact.start}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>

          <div className="grid gap-2 font-mono text-xs">
            <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between rounded-2xl border border-border px-4 text-ink-secondary hover:border-primary hover:text-foreground"><span className="flex items-center gap-3"><Github className="h-4 w-4 text-primary" aria-hidden="true" />{HOME_COPY.contact.github}</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between rounded-2xl border border-border px-4 text-ink-secondary hover:border-primary hover:text-foreground"><span className="flex items-center gap-3"><Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />LinkedIn</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href={PROFILE.phoneHref} className="flex min-h-12 items-center justify-between rounded-2xl border border-border px-4 text-ink-secondary hover:border-primary hover:text-foreground"><span className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" aria-hidden="true" />{PROFILE.phone}</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href={PROFILE.cvPdfPath} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between rounded-2xl border border-border px-4 text-ink-secondary hover:border-primary hover:text-foreground"><span>{HOME_COPY.contact.cv}</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-b border-border py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3"><BrandLogo size={38} /><div><p className="font-display text-sm font-semibold text-foreground">{PROFILE.displayName}</p><p className="font-mono text-[10px] tracking-[0.15em] text-muted">PRODUCT ENGINEER / AI SYSTEMS</p></div></div>
          <p className="max-w-sm font-mono text-[10px] leading-relaxed text-muted">{PROFILE.motto}</p>
          <BackToTopButton />
        </div>
        <p className="pt-5 font-mono text-[10px] text-muted">© {new Date().getFullYear()} {PROFILE.fullName}. Dibangun dengan ketelitian dan bukti.</p>
      </div>
    </footer>
  );
}
