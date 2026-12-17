"use client";

import { useEffect } from "react";
import { STAGE_H, STAGE_W } from "./constants";

/**
 * Scales the internal 960x540 cinema stage crisply to its responsive viewport box
 * via ResizeObserver without per-frame layout reads.
 */
export function useStageScale(
  viewportBoxRef: React.RefObject<HTMLDivElement | null>,
  stageRef: React.RefObject<HTMLDivElement | null>
): void {
  useEffect(() => {
    const box = viewportBoxRef.current;
    const stage = stageRef.current;
    if (!box || !stage) return;

    const fit = () => {
      const scale = Math.min(box.clientWidth / STAGE_W, box.clientHeight / STAGE_H);
      stage.style.transform = `translate3d(-50%, -50%, 0) scale(${scale})`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, [viewportBoxRef, stageRef]);
}
