"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { CRITICAL_ASSETS, PRELOAD_ASSETS } from "./preload-manifest";
import { PreloaderAtmosphere } from "./PreloaderAtmosphere";

gsap.registerPlugin(useGSAP);

type Phase = "loading" | "ready" | "entering" | "done";

const MAX_WAIT_MS = 4500;

/**
 * Cinematic entry gate in front of the hero (scroll-mask-portal-reveal):
 * 1. `loading` — only the critical first-screen assets (portal plate,
 *    threshold plate, hero plate, lanyard) + fonts block the gate, so it opens
 *    in well under a second. A portal plate (Nano Banana 3) holds the stage
 *    with a live progress HUD and weather/dust particles. The hero sits behind
 *    the overlay, already decoded.
 * 2. `ready` — the gate opens; the remaining public images are warmed in the
 *    background while the visitor is already scrolling.
 * 3. `entering` — wheel / touch / keys feed a GSAP timeline: the portal plate
 *    pushes in, the camera passes through the threshold plate (radial burst),
 *    then a smooth radial clip-path aperture opens to the hero underneath.
 * 4. `done` — the overlay unmounts, input listeners detach, normal scrolling
 *    resumes and every section is already cached.
 */
export function PreloaderGate() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const phaseRef = useRef<Phase>("loading");
  const revealRef = useRef(0); // 0..1 virtual scroll progress through the portal
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const audioRef = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    osc: OscillatorNode;
    filter: BiquadFilterNode;
  } | null>(null);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Hide the floating navbar until the gate is gone.
  useEffect(() => {
    if (phase === "done") {
      document.body.classList.remove("preloader-active");
    } else {
      document.body.classList.add("preloader-active");
    }
    return () => {
      document.body.classList.remove("preloader-active");
    };
  }, [phase]);

  // Keep Lenis stopped for the whole gate lifetime (loading → entering) and
  // release it only once the overlay is gone. Re-arming the pause on an
  // interval covers the first frames before Lenis has mounted.
  useEffect(() => {
    if (phase === "done") {
      resumeScroll();
      return;
    }
    const lock = window.setInterval(() => pauseScroll(), 120);
    pauseScroll();
    return () => window.clearInterval(lock);
  }, [phase, pauseScroll, resumeScroll]);

  // ---- 1. Preload only the critical first-screen assets ------------------
  useEffect(() => {
    let cancelled = false;
    const total = CRITICAL_ASSETS.length;
    let loaded = 0;

    const bump = () => {
      if (cancelled) return;
      loaded += 1;
      setLoadedCount(loaded);
      setProgress(Math.round((loaded / total) * 100));
    };

    const loadOne = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
        const finish = () => {
          const done = () => {
            bump();
            resolve();
          };
          if (typeof img.decode === "function") {
            img.decode().then(done).catch(done);
          } else {
            done();
          }
        };
        img.onload = finish;
        img.onerror = () => {
          bump();
          resolve();
        };
      });

    const fonts = document.fonts?.ready ?? Promise.resolve();
    const all = Promise.all([Promise.all(CRITICAL_ASSETS.map(loadOne)), fonts]);
    const timeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MAX_WAIT_MS);
    });

    Promise.race([all, timeout]).then(() => {
      if (cancelled) return;
      setProgress(100);
      setLoadedCount(total);
      setPhase("ready");

      // Warm every remaining image in the background (idle, no blocking).
      const warm = () => {
        for (const src of PRELOAD_ASSETS) {
          if ((CRITICAL_ASSETS as readonly string[]).includes(src)) continue;
          const img = new window.Image();
          img.decoding = "async";
          img.src = src;
        }
      };
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(warm);
      } else {
        window.setTimeout(warm, 300);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // ---- 2. Build the portal-push timeline once the assets are in ----------
  useGSAP(
    () => {
      if (phase !== "ready") return;
      const q = gsap.utils.selector(sectionRef);
      const plate = q(".preloader-plate")[0];
      const threshold = q(".preloader-threshold")[0];
      const flare = q(".preloader-threshold-flare")[0];
      const aperture = q(".preloader-aperture")[0];
      const veil = q(".preloader-veil")[0];
      const hud = q(".preloader-hud")[0];
      const hero = document.getElementById("hero");
      if (!plate) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });

      // The hero underneath starts slightly pushed in and settles to 1 as the
      // gate opens, so the camera motion continues into the hero frame.
      if (hero) {
        tl.fromTo(hero, { scale: 1.07 }, { scale: 1, duration: 0.62, ease: "power2.out" }, 0.38);
      }

      // Phase A — camera pushes into the portal glass: plate zooms in, blurs
      // slightly and hands over to the threshold plate (inside the aperture).
      tl.to(plate, { scale: 1.08, duration: 0.16, ease: "power1.out" }, 0);
      tl.to(
        plate,
        {
          scale: 2.6,
          yPercent: -1.5,
          filter: "blur(6px) brightness(1.18)",
          duration: 0.34,
          ease: "power2.in",
        },
        0.14
      );
      tl.to(plate, { autoAlpha: 0, duration: 0.14, ease: "power1.out" }, 0.42);

      // Phase B — threshold plate: the camera is inside the energy chamber.
      if (threshold) {
        tl.fromTo(
          threshold,
          { autoAlpha: 0, scale: 1.14 },
          { autoAlpha: 1, scale: 1, duration: 0.2, ease: "power1.out" },
          0.42
        );
        tl.to(
          threshold,
          { scale: 1.55, duration: 0.4, ease: "power2.in" },
          0.62
        );
      }
      if (flare) {
        tl.fromTo(flare, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 }, 0.56);
        tl.to(flare, { autoAlpha: 0, duration: 0.22 }, 0.8);
      }

      // Phase C — the whole portal (aperture + veil) dissolves outward as the
      // hero settles into place underneath: no black hole, no hard cut.
      if (aperture) tl.to(aperture, { autoAlpha: 0, duration: 0.3, ease: "power2.out" }, 0.72);
      if (veil) tl.to(veil, { autoAlpha: 0, duration: 0.44, ease: "power2.out" }, 0.52);
      if (hud) tl.to(hud, { autoAlpha: 0, y: -18, duration: 0.22, ease: "power1.out" }, 0.42);

      timelineRef.current = tl;
      tl.progress(revealRef.current);

      return () => {
        timelineRef.current = null;
        tl.kill();
      };
    },
    { scope: sectionRef, dependencies: [phase] }
  );

  // ---- 3. Capture wheel / touch / keys to drive the reveal ---------------
  useEffect(() => {
    if (phase !== "ready" && phase !== "entering") return;

    const motionOk = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)"
    ).matches;

    // Reduced motion / mobile: no scroll capture, just fade the gate out.
    if (!motionOk) {
      const gate = sectionRef.current;
      const tween = gate
        ? gsap.to(gate, { autoAlpha: 0, duration: 0.5, onComplete: () => setPhase("done") })
        : null;
      return () => {
        tween?.kill();
      };
    }

    const STEP = 0.0022; // progress per wheel pixel — a short flick opens the gate
    const apply = () => {
      const p = Math.max(0, Math.min(1, revealRef.current));
      revealRef.current = p;
      timelineRef.current?.progress(p);
      if (p > 0.02 && phaseRef.current === "ready") setPhase("entering");
      if (p >= 1) finish();
    };

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      timelineRef.current?.progress(1);
      // Keep swallowing scroll input for a beat so the momentum wheel events
      // that triggered the reveal do not also scroll the hero away.
      window.setTimeout(() => {
        setPhase("done");
        resumeScroll();
      }, 520);
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (finished) return;
      revealRef.current += event.deltaY * STEP;
      apply();
    };
    let touchStartY = 0;
    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      if (finished) return;
      const y = event.touches[0]?.clientY ?? touchStartY;
      revealRef.current += (touchStartY - y) * STEP * 2.2;
      touchStartY = y;
      apply();
    };

    const onKey = (event: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) {
        event.preventDefault();
        if (finished) return;
        revealRef.current += 0.22;
        apply();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      resumeScroll();
    };
  }, [phase, resumeScroll]);

  // ---- 6. Optional sound design (synth whoosh + portal hum) --------------
  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      try {
        if (next) {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new AudioCtx();
          const gain = ctx.createGain();
          gain.gain.value = 0.0001;
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 420;
          const osc = ctx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.value = 58;
          osc.connect(filter).connect(gain).connect(ctx.destination);
          osc.start();
          gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.8);
          audioRef.current = { ctx, gain, osc, filter };
        } else if (audioRef.current) {
          const { ctx, gain, osc } = audioRef.current;
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
          window.setTimeout(() => {
            osc.stop();
            void ctx.close();
          }, 300);
          audioRef.current = null;
        }
      } catch {
        /* audio unavailable — ignore */
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const p = Math.max(0, Math.min(1, revealRef.current));
    const now = audio.ctx.currentTime;
    audio.osc.frequency.setTargetAtTime(58 + p * 240, now, 0.08);
    audio.filter.frequency.setTargetAtTime(420 + p * 3200, now, 0.1);
    audio.gain.gain.setTargetAtTime(0.035 + p * 0.07, now, 0.12);
  }, [phase]);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        try {
          audio.osc.stop();
          void audio.ctx.close();
        } catch {
          /* noop */
        }
        audioRef.current = null;
      }
    };
  }, []);

  if (phase === "done") return null;

  const statusLabel =
    phase === "loading"
      ? "MEMUAT ASET"
      : phase === "ready"
        ? "SIAP · GULIR UNTUK MASUK"
        : "MASUK KE STUDIO";

  return (
    <section
      ref={sectionRef}
      className="preloader"
      data-phase={phase}
      aria-label="Memuat portofolio"
      aria-busy={phase === "loading"}
    >
      <div className="preloader-stage">
        {/* Dark backdrop behind the aperture: fades out as the portal opens so
            the hero underneath is revealed through the aperture */}
        <div className="preloader-veil" aria-hidden="true" />

        {/* Portal plate: Nano Banana 3 render, camera pushes through it */}
        <div className="preloader-aperture">
          <div className="preloader-plate">
            <Image
              src="/assets/preloader-portal-plate.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
            {/* Volumetric light shafts baked as a soft overlay */}
            <div className="preloader-volumetric" aria-hidden="true" />
            {/* Depth-of-field vignette + cinematic emerald grade */}
            <div className="preloader-dof" aria-hidden="true" />
            <div className="preloader-grade" aria-hidden="true" />
          </div>

          {/* Threshold plate: the camera passing through the portal energy */}
          <div className="preloader-threshold">
            <Image
              src="/assets/preloader-threshold-plate.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
            <div className="preloader-threshold-flare" aria-hidden="true" />
          </div>
        </div>

        {/* Weather: dust motes + light rain streaks */}
        <PreloaderAtmosphere progress={0} active={phase !== "loading"} />

        {/* Film grain */}
        <div className="preloader-grain" aria-hidden="true" />

        {/* HUD: identity, progress rail, status, sound toggle */}
        <div className="preloader-hud">
          <div className="preloader-hud-top">
            <span className="preloader-mark">
              <span className="preloader-mark-dot" aria-hidden="true" />
              VICKY MOSAFAN · STUDIO
            </span>
            <button
              type="button"
              className="preloader-sound"
              onClick={toggleSound}
              aria-pressed={soundOn}
            >
              {soundOn ? "SUARA ON" : "SUARA OFF"}
            </button>
          </div>

          <div className="preloader-hud-center">
            <p className="preloader-status" role="status" aria-live="polite">
              {statusLabel}
            </p>
            <div
              className="preloader-rail"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="Progres muat aset"
            >
              <span
                className="preloader-rail-fill"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>

          <div className="preloader-hud-bottom">
            <span>{String(progress).padStart(3, "0")}%</span>
            <span>
              {String(loadedCount).padStart(2, "0")} / {CRITICAL_ASSETS.length} ASET
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
