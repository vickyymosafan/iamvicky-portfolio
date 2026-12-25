/**
 * Cinematic HUD (desktop motion-safe only): scrubbed progress rail and the
 * dive timecode. Text content is updated directly by the ScrollTrigger to
 * avoid re-rendering React on every scroll frame.
 */
export function HeroHud() {
  return (
    <div className="hero-hud">
      {/* Letterbox bars keep the widescreen cinema frame during the dive */}
      <div aria-hidden="true" className="hero-letterbox hero-letterbox-top pointer-events-none absolute inset-x-0 top-0 z-20 h-[4svh] bg-[#020403]" />
      <div aria-hidden="true" className="hero-letterbox hero-letterbox-bottom pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[4svh] bg-[#020403]" />

      <div className="absolute bottom-[7svh] left-10 right-10 z-20">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-foreground/80 [text-shadow:0_1px_10px_rgba(7,17,15,0.95)]">
          <span>SCROLL / DRIVE</span>
          <span className="hero-hud-timecode rounded-full bg-background/85 px-2.5 py-1 font-mono text-[10px] text-muted">00:00:00</span>
        </div>
        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div className="hero-hud-bar h-full w-full bg-primary shadow-[0_0_12px_var(--primary-glow)]" />
        </div>
      </div>
    </div>
  );
}
