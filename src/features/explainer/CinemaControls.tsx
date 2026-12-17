"use client";

import React from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { VO_BEATS } from "@/content/vo-beats";
import { TOTAL_DURATION, formatClock } from "./constants";

export interface CinemaControlsProps {
  isPlaying: boolean;
  isCompleted: boolean;
  isMuted: boolean;
  activeBeatIdx: number;
  clockRef: React.RefObject<HTMLSpanElement | null>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onRestart: () => void;
  onSeekBeat: (startSec: number, idx: number) => void;
}

export function CinemaControls({
  isPlaying,
  isCompleted,
  isMuted,
  activeBeatIdx,
  clockRef,
  progressBarRef,
  onTogglePlay,
  onToggleMute,
  onRestart,
  onSeekBeat,
}: CinemaControlsProps) {
  const currentBeat = VO_BEATS[activeBeatIdx] ?? VO_BEATS[0];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1017] p-3.5 text-[#f4f5f7]">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            data-testid="bang-motion-play-toggle"
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#f5a623] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080a0f] hover:bg-[#ffba42]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isCompleted ? "Replay Film" : "Play Film"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={
              isMuted ? "Muted — unmute voice over" : "VO · US Female — mute voice over"
            }
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-[#f4f5f7] hover:border-[#f5a623]/60 hover:text-[#f5a623]"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#fb923c]" aria-hidden="true" />
                <span>Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#f5a623]" aria-hidden="true" />
                <span>VO · US Female</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart explainer video from beginning"
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-transparent px-3.5 py-1.5 font-mono text-xs font-medium text-[#9aa5b6] hover:border-[#f5a623]/60 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Restart</span>
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#9aa5b6]">
          <span className="hidden font-semibold text-[#f4f5f7] md:inline">
            {currentBeat.label}
          </span>
          <span ref={clockRef} className="tabular-nums text-[#f4f5f7]">
            00:05 / {formatClock(TOTAL_DURATION)}
          </span>
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          ref={progressBarRef}
          className="h-full origin-left bg-gradient-to-r from-[#f5a623] to-[#38bdf8]"
          style={{ transform: "scaleX(0.05)" }}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {VO_BEATS.map((beat, idx) => {
          const active = idx === activeBeatIdx;
          return (
            <button
              key={beat.id}
              type="button"
              onClick={() => onSeekBeat(beat.start, idx)}
              className={`min-h-10 cursor-pointer truncate rounded-xl border px-2.5 py-2 text-left font-mono text-[11px] transition-colors ${
                active
                  ? "border-[#f5a623]/70 bg-[#f5a623]/15 font-bold text-[#f5a623]"
                  : "border-white/10 bg-white/[0.03] text-[#9aa5b6] hover:border-white/25 hover:text-white"
              }`}
            >
              {beat.label.replace(/^\d+\s*\/\/\s*/, `0${idx + 1} · `)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
