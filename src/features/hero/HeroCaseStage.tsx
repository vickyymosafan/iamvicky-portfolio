import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, HOME_COPY } from "@/content";
import { HeroScrollCta } from "./HeroScrollCta";

/**
 * Act 03 case stage: the centred silver laptop plate with a live HTML screen
 * mounted on the exact measured bezel rectangle, a punched paper ticket, and
 * editorial copy. In flow (mobile / reduced motion) only the plate + screen and
 * a compact copy block render; the floating ticket and side copy are cinematic
 * desktop extras.
 */
export function HeroCaseStage() {
  const copy = HOME_COPY.hero.cinematic;
  const cases = FEATURED_PROJECTS.slice(0, 3);

  return (
    <div className="hero-case-layer hero-cine-layer relative z-20 bg-background">
      <div className="hero-case-stage">
        <div className="hero-fit-frame">
          <Image
            src="/assets/case-plate.webp"
            alt="Laptop silver dengan layar gelap di studio emerald"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Live UI on the measured screen bezel */}
          <div className="hero-case-screen">
            <div className="hero-screen-ui absolute inset-0 z-10">
            {/* Detailed desktop UI (cinematic stage only) */}
            <div className="hidden h-full flex-col p-[5cqw] font-mono text-[1.6cqw] text-ink-secondary lg:flex">
              <div className="flex items-center justify-between border-b border-white/10 pb-[2.4cqw]">
                <span className="inline-flex items-center gap-[1cqw] text-[1.5cqw] tracking-[0.18em] text-primary">
                  <span className="h-[1.1cqw] w-[1.1cqw] rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
                  {copy.screenLabel}
                </span>
                <span className="text-[1.4cqw] tracking-[0.2em] text-white/40">
                  {copy.screenStatus}
                </span>
              </div>

              <div className="mt-[3.4cqw] flex items-baseline justify-between gap-[2cqw]">
                <p className="font-cinematic text-[7.2cqw] uppercase leading-[0.9] text-foreground">
                  Systems
                  <br />
                  in Motion
                </p>
                <span className="font-mono text-[1.4cqw] tracking-[0.2em] text-primary/80">V2.6 / 2026</span>
              </div>

              <ul className="mt-[3.4cqw] grid flex-1 grid-cols-3 gap-[1.6cqw]">
                {cases.map((project, index) => (
                  <li
                    key={project.id}
                    className="flex min-w-0 flex-col justify-between rounded-[1.2cqw] border border-white/10 bg-white/[0.04] p-[1.8cqw]"
                  >
                    <span className="text-[1.3cqw] tracking-[0.18em] text-white/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-[1.6cqw] text-[1.7cqw] font-semibold leading-tight text-foreground [overflow-wrap:anywhere]">
                      {project.title}
                    </span>
                    <span className="mt-[0.7cqw] line-clamp-1 text-[1.3cqw] leading-snug text-white/50">
                      {project.subtitle}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-[2.4cqw] flex items-center justify-between border-t border-white/10 pt-[2.2cqw] text-[1.35cqw] tracking-[0.16em] text-white/50">
                <span>PROD / VERIFIED / SHIPPED</span>
                <span className="text-primary">88/88 TES</span>
              </div>
            </div>

            {/* Minimal stacked-flow UI for small screens */}
            <div className="flex h-full flex-col justify-between p-[6cqw] font-mono lg:hidden">
              <span className="inline-flex items-center gap-[3cqw] text-[9cqw] font-bold tracking-[0.14em] text-primary">
                <span className="h-[4cqw] w-[4cqw] rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                MOSAFAN
              </span>
              <span className="font-cinematic text-[13cqw] uppercase leading-[0.9] text-foreground">
                Systems
                <br />
                in Motion
              </span>
              <span className="text-[7cqw] tracking-[0.2em] text-white/45">CASE STAGE</span>
            </div>

            <div className="hero-case-scanline" aria-hidden="true" />
            <div className="hero-case-sheen" aria-hidden="true" />
          </div>
        </div>
      </div>
      </div>

      {/* Cinematic desktop extras */}
      <div className="hero-case-extras">
        {/* Punched paper ticket */}
        <div className="hero-ticket-motion absolute left-10 top-1/2 z-10 w-[300px] -translate-y-1/2 -rotate-[1.5deg] xl:left-14 xl:w-[340px]">
          <div className="hero-ticket border border-black/10 px-6 py-6 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.85)]">
            <div className="flex items-start justify-between border-b border-dashed border-black/25 pb-4">
              <div>
                <p className="font-cinematic text-[26px] uppercase leading-none tracking-wide">
                  {copy.ticketTitle}
                </p>
                <p className="mt-2 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[#12201b]/60">
                  {copy.ticketRole}
                </p>
              </div>
              <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#12201b]/50">
                ID·001
              </span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {copy.ticketRows.map((row) => (
                <li key={row.label} className="flex items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-[#12201b]/60">{row.label}</span>
                  <span aria-hidden="true" className="min-w-4 flex-1 border-b border-dotted border-black/30" />
                  <span className="font-bold text-[#12201b]">{row.value}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-dashed border-black/25 pt-3 font-mono text-[9px] tracking-[0.18em] text-[#12201b]/55">
              <span>STUDIO / JEMBER</span>
              <span>ADMIT ONE</span>
            </div>
          </div>
        </div>

        {/* Editorial copy */}
        <div className="hero-case-copy absolute bottom-[11svh] right-4 z-10 w-[clamp(14rem,17vw,20rem)] rounded-2xl border border-white/10 bg-[#07110F]/85 p-4 text-right shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] backdrop-blur-md xl:right-6 xl:p-5">
          <span className="mb-3 ml-auto block h-px w-10 bg-primary/70" />
          <h2 className="font-cinematic text-[clamp(1.7rem,2.6vw,2.4rem)] uppercase leading-[0.9] text-foreground">
            {copy.caseTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{copy.caseBody}</p>
          <div className="mt-5 flex items-center justify-end gap-3">
            <HeroScrollCta target="#projects" variant="ghost">
              {HOME_COPY.hero.explore}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </HeroScrollCta>
          </div>
        </div>
      </div>

      {/* Compact copy for the stacked (mobile / reduced-motion) flow */}
      <div className="hero-case-mobile-copy mx-auto w-full max-w-[90rem] px-5 py-10 sm:px-8 lg:hidden">
        <h2 className="font-cinematic text-3xl uppercase leading-[0.92] text-foreground">
          {copy.caseTitle}
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">{copy.caseBody}</p>
        <div className="mt-5">
          <HeroScrollCta target="#projects" variant="ghost">
            {HOME_COPY.hero.explore}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </HeroScrollCta>
        </div>
      </div>
    </div>
  );
}
