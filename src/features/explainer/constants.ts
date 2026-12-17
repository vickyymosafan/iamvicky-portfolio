import { EXPLAINER_TOTAL_DURATION } from "@/content/vo-beats";

export const STAGE_W = 960;
export const STAGE_H = 540;
export const TOTAL_DURATION = EXPLAINER_TOTAL_DURATION;

export const VIEWPORT_PROFILES = [
  "320",
  "360",
  "375",
  "390",
  "414",
  "430",
  "768",
  "844",
  "1024",
  "1280",
  "1366",
  "1440",
  "1920",
] as const;

export function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}
