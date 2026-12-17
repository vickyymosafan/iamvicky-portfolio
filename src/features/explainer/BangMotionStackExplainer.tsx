"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type gsap from "gsap";
import { ArrowDown, Volume2 } from "lucide-react";
import { useSmoothScroll } from "@/shared/providers";
import { CinemaControls } from "./CinemaControls";
import { buildExplainerTimeline } from "./buildTimeline";
import { STAGE_H, STAGE_W, TOTAL_DURATION } from "./constants";
import {
  Scene01Hook,
  Scene02PrdSkills,
  Scene03AgentsMcp,
  Scene04FileSync,
  Scene05FullstackMatrix,
  Scene06QaShip,
} from "./scenes";
import { useExplainerAudio } from "./useExplainerAudio";
import { useStageScale } from "./useStageScale";

/**
 * GPU-Composited 6-Chapter Engineering Process Walkthrough Film:
 * - Zero React state updates per frame (progress bar and clock update via DOM refs).
 * - User-initiated playback so browser audio unlocks cleanly on click and scroll stays 100% lag-free.
 * - Synced to American English female voice-over narration.
 */
export function BangMotionStackExplainer() {
  const { scrollTo } = useSmoothScroll();

  const viewportBoxRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hasStartedOnceRef = useRef(false);
  const lastWholeSecRef = useRef(-1);
  const lastBeatIdxRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activeBeatIdx, setActiveBeatIdx] = useState(0);

  const getTimelineTime = useCallback(() => tlRef.current?.time() ?? 0, []);

  const {
    audioRef,
    isMuted,
    needsAudioGesture,
    playSynced,
    pauseAudio,
    seekAudio,
    toggleMute,
    unlockAudio,
  } = useExplainerAudio({ getTimelineTime });

  useStageScale(viewportBoxRef, stageRef);

  useEffect(() => {
    const stage = stageRef.current;
    const world = worldRef.current;
    if (!stage || !world) return;

    const tl = buildExplainerTimeline({
      stage,
      world,
      progressBarRef,
      clockRef,
      audioRef,
      lastWholeSecRef,
      lastBeatIdxRef,
      onBeatChange: setActiveBeatIdx,
      onComplete: () => {
        setIsPlaying(false);
        setIsCompleted(true);
        pauseAudio();
      },
    });

    tlRef.current = tl;
    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [audioRef, pauseAudio]);

  // Pause cleanly when scrolling away or switching browser tabs
  useEffect(() => {
    const target = viewportBoxRef.current;
    if (!target) return;

    const pauseAll = () => {
      const tl = tlRef.current;
      if (tl && !tl.paused()) {
        tl.pause();
        setIsPlaying(false);
      }
      pauseAudio();
    };

    const onVisChange = () => {
      if (document.hidden) pauseAll();
    };
    document.addEventListener("visibilitychange", onVisChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting) {
          pauseAll();
        }
      },
      { threshold: [0.05] }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [pauseAudio]);

  const startPlayback = useCallback(
    (fromStart = false) => {
      const tl = tlRef.current;
      if (!tl) return;

      hasStartedOnceRef.current = true;
      setIsCompleted(false);

      if (fromStart) {
        tl.play(0);
      } else {
        tl.play();
      }
      setIsPlaying(true);
      playSynced(fromStart);
    },
    [playSynced]
  );

  const handleTogglePlay = () => {
    const tl = tlRef.current;
    if (!tl) return;

    if (!hasStartedOnceRef.current || isCompleted || tl.time() >= TOTAL_DURATION - 0.1) {
      startPlayback(true);
      return;
    }

    if (tl.paused()) {
      startPlayback(false);
    } else {
      tl.pause();
      pauseAudio();
      setIsPlaying(false);
    }
  };

  const handleSeekBeat = (startSec: number, idx: number) => {
    const tl = tlRef.current;
    if (!tl) return;
    hasStartedOnceRef.current = true;
    lastBeatIdxRef.current = idx;
    setActiveBeatIdx(idx);
    tl.time(startSec);
    seekAudio(startSec);
    if (tl.paused()) {
      startPlayback(false);
    }
  };

  return (
    <div className="w-full space-y-3">
      <audio
        ref={audioRef}
        preload="none"
        aria-label="American English female voice-over narration explaining AI-Augmented Engineering and Technical Stack"
      />

      <div className="isolate-stage relative w-full overflow-hidden rounded-2xl border border-white/12 bg-[#080a0f]">
        {needsAudioGesture && !isMuted ? (
          <div className="absolute top-3 right-3 z-40">
            <button
              type="button"
              onClick={unlockAudio}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#f5a623] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#080a0f] shadow-xl hover:bg-[#ffba42]"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Enable Voice Over</span>
            </button>
          </div>
        ) : null}

        {isCompleted ? (
          <div className="absolute inset-x-0 bottom-4 z-40 flex justify-center px-4">
            <button
              type="button"
              onClick={() => scrollTo("#stack", -80)}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#f5a623]/70 bg-[#080a0f]/95 px-4 py-2 font-mono text-xs font-semibold text-[#f5a623] shadow-2xl hover:bg-[#f5a623] hover:text-[#080a0f]"
            >
              <span>Film Complete — Explore Full Technical Stack</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div
          ref={viewportBoxRef}
          className="relative aspect-video w-full overflow-hidden bg-[#080a0f]"
        >
          <div
            ref={stageRef}
            style={{
              width: STAGE_W,
              height: STAGE_H,
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate3d(-50%, -50%, 0) scale(1)",
              transformOrigin: "center center",
            }}
            className="overflow-hidden bg-[#080a0f] text-[#f4f5f7] select-none"
          >
            <div
              ref={worldRef}
              style={{
                position: "absolute",
                inset: 0,
                transformOrigin: "0 0",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, #07090e 0%, #0d111a 100%)",
                }}
              />

              <svg
                id="bm-bg-orbit"
                viewBox="0 0 1920 1080"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: 960,
                  height: 540,
                  opacity: 0.14,
                  transformOrigin: "480px 270px",
                }}
              >
                <circle cx="960" cy="540" r="460" fill="none" stroke="#f5a623" strokeWidth="1.5" />
                <circle cx="960" cy="540" r="680" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
                <line x1="0" y1="540" x2="1920" y2="540" stroke="#f4f5f7" strokeWidth="1" opacity="0.22" />
                <line x1="960" y1="0" x2="960" y2="1080" stroke="#f4f5f7" strokeWidth="1" opacity="0.22" />
              </svg>

              <Scene01Hook />
              <Scene02PrdSkills />
              <Scene03AgentsMcp />
              <Scene04FileSync />
              <Scene05FullstackMatrix />
              <Scene06QaShip />
            </div>

            <div
              id="bm-wipe"
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#f5a623",
                zIndex: 30,
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </div>

      <CinemaControls
        isPlaying={isPlaying}
        isCompleted={isCompleted}
        isMuted={isMuted}
        activeBeatIdx={activeBeatIdx}
        clockRef={clockRef}
        progressBarRef={progressBarRef}
        onTogglePlay={handleTogglePlay}
        onToggleMute={() => toggleMute(isPlaying)}
        onRestart={() => startPlayback(true)}
        onSeekBeat={handleSeekBeat}
      />
    </div>
  );
}
