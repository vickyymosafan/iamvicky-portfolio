export interface ExperienceVisualAsset {
  src: string;
  width: number;
  height: number;
}

/** Nano Banana 3 artwork generated via Gemini Web for the career monograph section. */
export const EXPERIENCE_ASSETS = {
  folio: { src: "/assets/experience-folio.webp", width: 1024, height: 1024 },
  hourglass: { src: "/assets/experience-hourglass.webp", width: 1152, height: 864 },
  totem: { src: "/assets/experience-totem.webp", width: 1024, height: 1024 },
} as const satisfies Record<string, ExperienceVisualAsset>;
