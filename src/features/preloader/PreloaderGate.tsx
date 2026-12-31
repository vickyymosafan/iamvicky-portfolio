"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { PRELOAD_ASSETS } from "./preload-manifest";
import { PreloaderAtmosphere } from "./PreloaderAtmosphere";

gsap.registerPlugin(useGSAP);

type Phase = "loading" | "ready" | "entering" | "done";

const MAX_WAIT_MS = 9000;

/**
 * Cinematic entry gate in front of the hero (scroll-mask-portal-reveal):
 * 1. `loading` — every public image is fetched + decoded and fonts are ready,
 *    scroll is locked, a portal plate (Nano Banana 3) holds the stage with a
 *    live progress HUD and weather/dust particles. The hero sits behind the
 *    overlay, already fully decoded.
 * 2. `ready` — progress hits 100%, HUD flips to "SIAP · GULIR UNTUK MASUK".
 * 3. `entering` — the wheel / touch / keyboard is captured and feeds a GSAP
 *    timeline: the camera pushes through the portal (plate zoom + blur, radial
 *    clip-path mask collapses to the portal centre) and the hero is revealed
 *    underneath. No page scroll happens, so nothing shifts.
 * 4. `done` — the overlay unmounts, the input listeners detach, and normal
 *    page scrolling resumes exactly where the hero starts.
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
  const lockRef = useRef<number | null>(null);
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

  // ---- 1. Preload every image + fonts before unlocking -------------------
  useEffect(() => {
    let cancelled = false;
    const total = PRELOAD_ASSETS.length;
    let loaded = 0;

    // Lenis mounts after child effects run, so keep pausing until the gate is
    // ready (the first call may land before lenisRef is populated).
    lockRef.current = window.setInterval(() => pauseScroll(), 120);
    pauseScroll();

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
    const all = Promise.all([Promise.all(PRELOAD_ASSETS.map(loadOne)), fonts]);
    const timeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MAX_WAIT_MS);
    });

    Promise.race([all, timeout]).then(() => {
      if (cancelled) return;
      if (lockRef.current) {
        window.clearInterval(lockRef.current);
        lockRef.current = null;
      }
      setProgress(100);
      setLoadedCount(total);
      setPhase("ready");
    });

    return () => {
      cancelled = true;
      if (lockRef.current) {
        window.clearInterval(lockRef.current);
        lockRef.current = null;
      }
      resumeScroll();
    };
  }, [pauseScroll, resumeScroll]);

  // ---- 2. Build the portal-push timeline once the assets are in ----------
  useGSAP(
    () => {
      if (phase !== "ready") return;
      const q = gsap.utils.selector(sectionRef);
      const plate = q(".preloader-plate")[0];
      const aperture = q(".preloader-aperture")[0];
      const veil = q(".preloader-veil")[0];
      const hud = q(".preloader-hud")[0];
      if (!plate) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });

      // Idle breathing before the first scroll input.
      tl.to(plate, { scale: 1.05, duration: 0.16, ease: "power1.out" }, 0);

      // Camera pushes through the portal: the plate zooms in and blurs while
      // the aperture mask collapses to the portal centre, revealing the hero.
      tl.to(
        plate,
        {
          scale: 2.4,
          yPercent: -1.5,
          filter: "blur(7px) brightness(1.14)",
          duration: 0.86,
          ease: "power1.in",
        },
        0.1
      );
      tl.to(plate, { autoAlpha: 0, duration: 0.22 }, 0.84);

      if (aperture) {
        tl.fromTo(
          aperture,
          { clipPath: "circle(150% at 50% 46%)" },
          { clipPath: "circle(0% at 50% 46%)", duration: 1, ease: "power1.inOut" },
          0.04
        );
      }
      // Dark backdrop fades away so the hero underneath shows through the
      // shrinking aperture instead of a black hole.
      if (veil) tl.to(veil, { autoAlpha: 0, duration: 0.5, ease: "power1.inOut" }, 0.28);
      if (hud) tl.to(hud, { autoAlpha: 0, y: -18, duration: 0.24 }, 0.72);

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

    const STEP = 0.0016; // progress per wheel pixel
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
      }, 650);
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
        revealRef.current += 0.18;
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
        </div>

        {/* Weather: dust motes + light rain streaks */}
        <PreloaderAtmosphere progress={0} active={phase !== "loading"} />

        {/* Film grain */}
        <div className="preloader-grain" aria-hidden="true" />

        {/* Dark backdrop behind the aperture: fades out as the portal opens so
            the hero underneath is revealed through the shrinking aperture */}
        <div className="preloader-veil" aria-hidden="true" />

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
              {String(loadedCount).padStart(2, "0")} / {PRELOAD_ASSETS.length} ASET
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
