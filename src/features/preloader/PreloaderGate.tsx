"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import * as m from "framer-motion/m";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { PRELOAD_ASSETS } from "./preload-manifest";
import { PreloaderAtmosphere } from "./PreloaderAtmosphere";
import { PreloaderPortalScene } from "./PreloaderPortalScene";
import { PreloaderThresholdScene } from "./PreloaderThresholdScene";

gsap.registerPlugin(useGSAP);

type Phase = "loading" | "settling" | "playing" | "done";

/** Hard ceiling for the asset load: past this the shot plays regardless. */
const MAX_WAIT_MS = 8000;
/** Bar snap to 100% + hold before the shot starts (0.35s beat). */
const SETTLE_SNAP_S = 0.2;
const SETTLE_HOLD_S = 0.15;
const SETTLE_BEAT_S = SETTLE_SNAP_S + SETTLE_HOLD_S;
/** Multiply the shot speed when the visitor skips it (no hard cut). */
const SKIP_TIME_SCALE = 3.5;
/** Progress readout smoothing toward loaded/total. */
const PROGRESS_SMOOTH_S = 0.12;
/** Runtime of the one-shot movie timeline. */
const SHOT_S = 2.35;

function motionAllowed(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

function isSmallViewport(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(max-width: 767px)").matches;
}

/**
 * Cinematic entry gate in front of the hero — one auto-play movie shot.
 *
 * Division of motion (MotionCraft):
 * - A single GSAP timeline (real time, paused until the gate opens) owns the
 *   whole shot: portal plate zoom + static blur bloom, threshold chamber push,
 *   anamorphic flare burst, veil/aperture lift and the hero settling
 *   (plate → wordmark → editorial) — no cut, no exit fade.
 * - Framer Motion owns the living inner planes (portal breathing, shaft
 *   drift, light sweep, energy ring) plus the HUD entrance.
 *
 * Lifecycle (no wheel / touch / scroll driving):
 * 1. `loading` — every PRELOAD_ASSETS entry + document.fonts are fetched up
 *    front (failures never block the gate), with an 8s hard timeout.
 * 2. `settling` — the bar snaps to 100% (0.2s), holds 0.15s, then the shot
 *    starts on its own.
 * 3. `playing` — the 2.35s shot plays in real time; Escape/Space fast-forwards
 *    it (timeScale 3.5), hidden tabs pause it, reduced motion only fades the
 *    gate out.
 * 4. `done` — the overlay unmounts instantly and Lenis is handed back via
 *    `preloader:handoff`.
 */
export function PreloaderGate() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [failedCount, setFailedCount] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [lowPerf, setLowPerf] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  // Scroll API is read through a ref so effect identity never churns when the
  // provider hands out fresh callbacks (tests, remounts).
  const scrollRef = useRef({ pauseScroll, resumeScroll });
  useEffect(() => {
    scrollRef.current = { pauseScroll, resumeScroll };
  }, [pauseScroll, resumeScroll]);

  /** Smoothed display progress (0..1) driven by GSAP. */
  const progressRef = useRef({ value: 0 });
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const startedRef = useRef(false);
  const handoffFiredRef = useRef(false);
  const skippedRef = useRef(false);
  const lowPerfRef = useRef(false);
  const audioRef = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    osc: OscillatorNode;
    filter: BiquadFilterNode;
  } | null>(null);

  useEffect(() => {
    lowPerfRef.current = lowPerf;
  }, [lowPerf]);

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

  // Keep Lenis stopped for the whole gate lifetime and release it only once
  // the overlay is gone. Re-arming the pause on an interval covers the first
  // frames before Lenis has mounted.
  useEffect(() => {
    if (phase === "done") {
      scrollRef.current.resumeScroll();
      return;
    }
    scrollRef.current.pauseScroll();
    const lock = window.setInterval(() => scrollRef.current.pauseScroll(), 120);
    return () => window.clearInterval(lock);
  }, [phase]);

  // Frame-budget probe while loading: 3 heavy frames in a row drop the bloom
  // layer + dust canvas instead of fighting for the frame budget later.
  useEffect(() => {
    if (phase !== "loading") return;
    if (typeof window.requestAnimationFrame !== "function") return;
    let raf = 0;
    let last = typeof performance !== "undefined" ? performance.now() : Date.now();
    let slow = 0;

    const loop = (now: number) => {
      const delta = now - last;
      last = now;
      if (delta > 50) {
        slow += 1;
        if (slow >= 3) {
          lowPerfRef.current = true;
          setLowPerf(true);
          return;
        }
      } else {
        slow = 0;
      }
      raf = window.requestAnimationFrame(loop);
    };

    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [phase]);

  // ---- 1. Preload EVERY public asset before the gate opens ---------------
  useGSAP(
    () => {
      let cancelled = false;
      const total = PRELOAD_ASSETS.length;
      let loaded = 0;
      let failed = 0;
      const display = progressRef.current;

      const pushProgress = (immediate = false) => {
        if (cancelled) return;
        const target = total > 0 ? Math.min(1, loaded / total) : 1;
        gsap.to(display, {
          value: target,
          duration: immediate ? 0 : PROGRESS_SMOOTH_S,
          ease: "power1.out",
          overwrite: true,
          onUpdate: () => {
            if (cancelled) return;
            setProgress(display.value);
          },
        });
        setLoadedCount(loaded);
        setFailedCount(failed);
      };

      const loadOne = (src: string) =>
        new Promise<void>((resolve) => {
          if (cancelled) {
            resolve();
            return;
          }
          const img = new window.Image();
          img.decoding = "async";
          let finished = false;

          const done = (ok: boolean) => {
            if (finished) return;
            finished = true;
            if (ok) loaded += 1;
            else failed += 1;
            pushProgress();
            resolve();
          };

          // Decode when the browser can, so the first frame is never blank —
          // a decode rejection still counts the image as handled.
          img.onload = () => {
            if (typeof img.decode === "function") {
              img.decode().then(() => done(true)).catch(() => done(true));
            } else {
              done(true);
            }
          };
          // A missing/broken asset must never block the gate.
          img.onerror = () => done(false);
          img.src = src;
        });

      const fonts = document.fonts?.ready ?? Promise.resolve();
      const all = Promise.all([Promise.all(PRELOAD_ASSETS.map(loadOne)), fonts]).then(
        () => true
      );
      const timeout = new Promise<boolean>((resolve) => {
        window.setTimeout(() => resolve(false), MAX_WAIT_MS);
      });

      Promise.race([all, timeout]).then(() => {
        if (cancelled) return;
        setLoadedCount(loaded);
        setFailedCount(failed);
        setPhase("settling");
      });

      return () => {
        cancelled = true;
      };
    },
    { scope: sectionRef }
  );

  // ---- 2. Hand-off: release Lenis, announce, unmount the overlay ---------
  const triggerHandoff = useCallback(() => {
    if (handoffFiredRef.current) return;
    handoffFiredRef.current = true;
    scrollRef.current.resumeScroll();
    window.dispatchEvent(
      new CustomEvent("preloader:handoff", {
        detail: { autoPlayed: true, skipped: skippedRef.current },
      })
    );
    setPhase("done");
  }, []);

  // ---- 3. Build the one-shot movie timeline (paused) ---------------------
  // Every layer that needs an initial state binds it through fromTo/gsap.set
  // here, so the frame is already staged when the shot starts playing.
  const buildShot = useCallback(() => {
    if (typeof document === "undefined") return null;
    const scope = sectionRef.current;
    if (!scope) return null;

    const q = gsap.utils.selector(scope);
    const plate = q(".preloader-plate")[0];
    const plateBlur = q(".preloader-plate-blur")[0];
    const threshold = q(".preloader-threshold")[0];
    const flare = q(".preloader-threshold-flare")[0];
    const aperture = q(".preloader-aperture")[0];
    const veil = q(".preloader-veil")[0];
    const hud = q(".preloader-hud")[0];
    const hero = document.getElementById("hero");
    const heroPlate = hero?.querySelector(".hero-plate") ?? null;
    const heroWordmark = hero?.querySelector(".hero-wordmark") ?? null;
    const heroEditorial = hero?.querySelector(".hero-editorial") ?? null;
    if (!plate) return null;

    // Small viewports and slow devices skip the static-filter bloom layer.
    const skipBloom = lowPerfRef.current || isSmallViewport();

    const tl = gsap.timeline({
      paused: true,
      defaults: { force3D: true },
      onComplete: triggerHandoff,
    });

    // ---- Initial states (armed before play) ----
    gsap.set(plate, { scale: 1, autoAlpha: 1, yPercent: 0 });
    // Overscan from frame 0 so the chamber never shows a hard rectangle edge
    // over the portal plate while it fades in (scale >= 1 keeps it full-bleed).
    if (threshold) gsap.set(threshold, { autoAlpha: 0, scale: 1.12 });
    if (flare) gsap.set(flare, { opacity: 0, scaleX: 0.85 });
    if (plateBlur && !skipBloom) gsap.set(plateBlur, { opacity: 0 });

    // ---- 0.00 → 0.42 — HUD leaves the frame ----
    if (hud) {
      tl.fromTo(
        hud,
        { autoAlpha: 1, y: 0 },
        { autoAlpha: 0, y: -20, duration: 0.42, ease: "power2.in" },
        0
      );
    }

    // ---- 0.00 → 1.22 — portal plate: anticipation, dive, dissolve ----
    tl.fromTo(
      plate,
      { scale: 1, yPercent: 0 },
      { scale: 0.985, duration: 0.18, ease: "sine.inOut" },
      0
    );
    tl.to(plate, { scale: 2.85, yPercent: -2, duration: 1.0, ease: "power3.in" }, 0.18);
    tl.to(plate, { autoAlpha: 0, duration: 0.32, ease: "power1.out" }, 0.9);

    // ---- 0.48 → 1.18 — static-filter bloom of the plate ----
    if (plateBlur && !skipBloom) {
      tl.fromTo(
        plateBlur,
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: "power2.in" },
        0.48
      );
    }

    // ---- 0.62 → 1.62 — threshold chamber pushes forward ----
    if (threshold) {
      tl.to(threshold, { autoAlpha: 1, duration: 0.42, ease: "power2.out" }, 0.62);
      tl.to(threshold, { scale: 1.85, duration: 1.0, ease: "power2.in" }, 0.62);
    }

    // ---- 0.62 → 1.88 — anamorphic flare burst ----
    if (flare) {
      tl.to(flare, { opacity: 0.92, duration: 0.76, ease: "sine.in" }, 0.62);
      tl.to(flare, { scaleX: 1.45, duration: 1.26, ease: "sine.inOut" }, 0.62);
      tl.to(flare, { opacity: 0, duration: 0.5, ease: "sine.out" }, 1.38);
    }

    // ---- 1.38 → 1.84 — threshold, aperture and veil dissolve outward ----
    if (threshold) {
      tl.to(threshold, { autoAlpha: 0, duration: 0.46, ease: "power2.out" }, 1.38);
      tl.to(
        threshold,
        { scale: 2.15, duration: 0.46, ease: "power1.out", overwrite: "auto" },
        1.38
      );
    }
    if (aperture) {
      tl.to(aperture, { autoAlpha: 0, duration: 0.46, ease: "power2.out" }, 1.38);
    }
    if (veil) {
      tl.to(veil, { autoAlpha: 0, duration: 0.46, ease: "power2.out" }, 1.38);
    }

    // ---- 1.04 → 2.35 — the same camera lands in the hero ----
    if (heroPlate) {
      tl.fromTo(
        heroPlate,
        { scale: 1.12, yPercent: 2.2 },
        { scale: 1, yPercent: 0, duration: 1.31, ease: "expo.out" },
        1.04
      );
    }
    if (heroWordmark) {
      tl.fromTo(
        heroWordmark,
        { scale: 1.08, yPercent: 6, opacity: 0 },
        { scale: 1, yPercent: 0, opacity: 1, duration: 1.13, ease: "power3.out" },
        1.22
      );
    }
    if (heroEditorial) {
      tl.fromTo(
        heroEditorial,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.63, ease: "power3.out" },
        1.64
      );
      const rises = heroEditorial.querySelectorAll(".hero-rise");
      if (rises.length) {
        tl.fromTo(
          rises,
          { y: 22 },
          { y: 0, duration: 0.63, ease: "power3.out", stagger: 0.04 },
          1.64
        );
      }
    }

    return tl;
  }, [triggerHandoff]);

  // ---- 4. Settling beat: bar snaps to 100%, hold, then auto-play ---------
  useGSAP(
    () => {
      if (phase !== "settling" || startedRef.current) return;
      startedRef.current = true;

      const display = progressRef.current;
      const snap = () => {
        gsap.to(display, {
          value: 1,
          duration: SETTLE_SNAP_S,
          ease: "power2.out",
          overwrite: true,
          onUpdate: () => setProgress(display.value),
        });
      };

      // Reduced motion: the assets still gate the page, then the gate simply
      // fades out and the hero keeps its CSS reveal.
      if (!motionAllowed()) {
        snap();
        const gate = sectionRef.current;
        const fade = gate
          ? gsap.to(gate, {
              autoAlpha: 0,
              duration: 0.45,
              ease: "power2.out",
              onComplete: triggerHandoff,
            })
          : null;
        const fallback = fade ? null : gsap.delayedCall(0, triggerHandoff);
        return () => {
          fade?.kill();
          fallback?.kill();
        };
      }

      timelineRef.current = buildShot();
      snap();

      const beat = gsap.delayedCall(SETTLE_BEAT_S, () => setPhase("playing"));
      return () => {
        beat.kill();
      };
    },
    { scope: sectionRef, dependencies: [phase, buildShot, triggerHandoff] }
  );

  // ---- 5. Playing: real-time shot, skip keys, tab visibility -------------
  useGSAP(
    () => {
      if (phase !== "playing") return;
      const tl = timelineRef.current;
      if (!tl) {
        const id = window.setTimeout(triggerHandoff, 0);
        return () => window.clearTimeout(id);
      }

      const onKey = (event: KeyboardEvent) => {
        if (event.key !== "Escape" && event.key !== " " && event.key !== "Spacebar") return;
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase() ?? "";
        if (tag === "button" || tag === "input" || tag === "textarea") return;
        if (target?.isContentEditable) return;
        if (event.key !== "Escape") event.preventDefault();
        if (skippedRef.current) return;
        skippedRef.current = true;
        // Fast-forward instead of cutting: the shot still completes.
        tl.timeScale(SKIP_TIME_SCALE);
      };

      const onVisibility = () => {
        if (document.visibilityState === "hidden" || document.hidden) {
          tl.pause();
        } else {
          tl.resume();
        }
      };

      // Optional sound: pitch the portal hum along the shot, no per-frame ticker.
      const audio = audioRef.current;
      let audioTween: gsap.core.Tween | null = null;
      if (audio) {
        const proxy = { ramp: 0 };
        audioTween = gsap.to(proxy, {
          ramp: 1,
          duration: SHOT_S,
          ease: "power2.in",
          onUpdate: () => {
            const now = audio.ctx.currentTime;
            audio.osc.frequency.setTargetAtTime(58 + proxy.ramp * 240, now, 0.08);
            audio.filter.frequency.setTargetAtTime(420 + proxy.ramp * 3200, now, 0.1);
            audio.gain.gain.setTargetAtTime(0.035 + proxy.ramp * 0.07, now, 0.12);
          },
        });
      }

      window.addEventListener("keydown", onKey);
      document.addEventListener("visibilitychange", onVisibility);

      // Never start the shot in a background tab: wait for the tab to return.
      if (document.hidden || document.visibilityState === "hidden") {
        tl.pause();
      } else {
        tl.play();
      }

      return () => {
        window.removeEventListener("keydown", onKey);
        document.removeEventListener("visibilitychange", onVisibility);
        audioTween?.kill();
      };
    },
    { scope: sectionRef, dependencies: [phase, triggerHandoff] }
  );

  // ---- 6. Done: drop the completed timeline ------------------------------
  useEffect(() => {
    if (phase !== "done") return;
    timelineRef.current?.kill();
    timelineRef.current = null;
  }, [phase]);

  // ---- 7. Optional sound design (portal hum) -----------------------------
  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      try {
        if (next) {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext;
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

  // ---- 8. Unmount: kill the shot, release the scroll lock, stop audio ----
  useGSAP(
    () => {
      return () => {
        timelineRef.current?.kill();
        timelineRef.current = null;

        // Unmounted mid-shot: hand the hero its own styles back.
        if (!handoffFiredRef.current && typeof document !== "undefined") {
          const hero = document.getElementById("hero");
          if (hero) {
            const staged = [
              hero.querySelector(".hero-plate"),
              hero.querySelector(".hero-wordmark"),
              hero.querySelector(".hero-editorial"),
              ...Array.from(hero.querySelectorAll(".hero-rise")),
            ].filter((node): node is Element => Boolean(node));
            if (staged.length) gsap.set(staged, { clearProps: "all" });
          }
        }

        scrollRef.current.resumeScroll();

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
    },
    { scope: sectionRef }
  );

  const percent = Math.round(progress * 100);
  const statusLabel =
    phase === "loading"
      ? "MEMUAT ASET"
      : phase === "settling"
        ? "MENYIAPKAN STUDIO"
        : "MASUK KE STUDIO";

  if (phase === "done") return null;

  return (
    <section
      ref={sectionRef}
      className={`preloader${lowPerf ? " preloader-lowperf" : ""}`}
      data-phase={phase}
      aria-label="Memuat portofolio"
      aria-busy={phase === "loading"}
    >
      <div className="preloader-stage">
        {/* Dark backdrop behind the aperture: fades out as the portal opens */}
        <div className="preloader-veil" aria-hidden="true" />

        {/* Portal + threshold plates: GSAP plays the camera, Framer Motion
            animates the living inner planes. */}
        <div className="preloader-aperture">
          <PreloaderPortalScene />
          <PreloaderThresholdScene active={phase === "playing"} />
        </div>

        {/* Weather: dust motes + light rain streaks (skipped on slow devices) */}
        <PreloaderAtmosphere progress={0} active={phase !== "loading" && !lowPerf} />

        {/* Film grain */}
        <div className="preloader-grain" aria-hidden="true" />

        {/* HUD: identity, progress rail, status, sound toggle */}
        <m.div
          className="preloader-hud"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <m.div
            className="preloader-hud-top"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="preloader-mark">
              <m.span
                className="preloader-mark-dot"
                aria-hidden="true"
                animate={{ opacity: [1, 0.35, 1], scale: [1, 0.82, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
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
          </m.div>

          <div className="preloader-hud-center">
            <p className="preloader-status" role="status" aria-live="polite">
              {statusLabel}
            </p>
            <div
              className="preloader-rail"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              aria-label="Progres muat aset"
            >
              <m.span
                className="preloader-rail-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{ transformOrigin: "0% 50%" }}
              />
            </div>
          </div>

          <div className="preloader-hud-bottom">
            <span>{String(percent).padStart(3, "0")}%</span>
            <span>
              {String(loadedCount).padStart(2, "0")} / {PRELOAD_ASSETS.length} ASET
              {failedCount > 0 ? ` · ${failedCount} GAGAL` : ""}
            </span>
          </div>
        </m.div>
      </div>
    </section>
  );
}
