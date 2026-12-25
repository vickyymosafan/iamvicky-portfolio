export interface ArchiveVisualAsset {
  src: string;
  width: number;
  height: number;
}

/** Nano Banana 3 artwork generated via Gemini Web for the Archive Vault section. */
export const ARCHIVE_ASSETS = {
  vault: { src: "/assets/archive-vault.webp", width: 1024, height: 1024 },
  reel: { src: "/assets/archive-reel.webp", width: 1024, height: 1024 },
  projector: { src: "/assets/archive-projector.webp", width: 1152, height: 864 },
  gate: { src: "/assets/archive-gate.webp", width: 1152, height: 864 },
  strip: { src: "/assets/archive-strip.webp", width: 1152, height: 864 },
} as const satisfies Record<string, ArchiveVisualAsset>;
