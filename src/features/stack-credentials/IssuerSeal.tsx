import React from "react";

/**
 * Generative abstract issuer seals (not official logos, no photos):
 * each issuer gets a distinct geometric composition + palette accent,
 * rendered as a decorative aria-hidden SVG. Issuer is always readable
 * as text elsewhere on the card.
 */
const SEAL_SHAPES = {
  Google: "ring-sectors",
  CODEPOLITAN: "hex-brackets",
  "ASEAN Foundation": "concentric-curves",
  "Dicoding Indonesia": "stacked-diamonds",
  "Great Learning": "tiered-triangles",
  "Direktorat Jenderal Kekayaan Intelektual (DJKI), Indonesia": "registry-shield",
} as const;

const FALLBACK_SHAPE = "hex-monogram";

const SEAL_ACCENT = {
  Google: "#7DD3FC",
  CODEPOLITAN: "#C8F169",
  "ASEAN Foundation": "#FF8A72",
  "Dicoding Indonesia": "#C8F169",
  "Great Learning": "#7DD3FC",
  "Direktorat Jenderal Kekayaan Intelektual (DJKI), Indonesia": "#C8F169",
  fallback: "#F1EEE5",
} as const;

type SealShape = (typeof SEAL_SHAPES)[keyof typeof SEAL_SHAPES] | typeof FALLBACK_SHAPE;

function resolveSeal(issuer: string): { shape: SealShape; accent: string; sealId: string } {
  const key = issuer.trim().toLowerCase();
  for (const [name, shape] of Object.entries(SEAL_SHAPES)) {
    if (key === name.toLowerCase()) {
      return {
        shape,
        accent: SEAL_ACCENT[name as keyof typeof SEAL_ACCENT],
        sealId: shape === "registry-shield" ? "seal-djki-registry" : `seal-${shape}`,
      };
    }
  }
  return { shape: FALLBACK_SHAPE, accent: SEAL_ACCENT.fallback, sealId: "seal-hex-monogram" };
}

function sealMonogram(issuer: string): string {
  const words = issuer
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  if (words.length === 0) return "?";
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

function sealCoord(value: number): string {
  // Round to 3 decimals and emit as string: keeps SSR and client markup
  // byte-identical (avoids React hydration mismatches from float formatting).
  return (Math.round(value * 1000) / 1000).toString();
}

function SealGeometry({ shape, accent, issuer }: { shape: SealShape; accent: string; issuer: string }) {
  const stroke = accent;
  switch (shape) {
    case "ring-sectors":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <circle cx="24" cy="24" r="19" opacity="0.9" />
          <circle cx="24" cy="24" r="12" opacity="0.55" />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <line
              key={angle}
              x1={sealCoord(24 + 12 * Math.cos((angle * Math.PI) / 180))}
              y1={sealCoord(24 + 12 * Math.sin((angle * Math.PI) / 180))}
              x2={sealCoord(24 + 19 * Math.cos((angle * Math.PI) / 180))}
              y2={sealCoord(24 + 19 * Math.sin((angle * Math.PI) / 180))}
            />
          ))}
          <circle cx="24" cy="24" r="3" fill={stroke} stroke="none" />
        </g>
      );
    case "hex-brackets":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <path
            d="M24 5 L40.7 14.5 L40.7 33.5 L24 43 L7.3 33.5 L7.3 14.5 Z"
            opacity="0.9"
          />
          <path d="M18 19 L13 24 L18 29" opacity="0.85" />
          <path d="M30 19 L35 24 L30 29" opacity="0.85" />
          <line x1="26.5" y1="30" x2="21.5" y2="18" opacity="0.6" />
        </g>
      );
    case "concentric-curves":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <path d="M10 24 A14 14 0 0 1 38 24" opacity="0.9" />
          <path d="M15 24 A9 9 0 0 1 33 24" opacity="0.65" />
          <path d="M20 24 A4 4 0 0 1 28 24" opacity="0.4" />
          <circle cx="24" cy="24" r="2.2" fill={stroke} stroke="none" />
        </g>
      );
    case "stacked-diamonds":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <path d="M24 5 L43 24 L24 43 L5 24 Z" opacity="0.9" />
          <path d="M24 12 L36 24 L24 36 L12 24 Z" opacity="0.65" />
          <path d="M24 19 L29 24 L24 29 L19 24 Z" opacity="0.4" />
        </g>
      );
    case "tiered-triangles":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <path d="M5 12 L43 12 L24 44 Z" opacity="0.9" />
          <path d="M11 20 L37 20 L24 40 Z" opacity="0.65" />
          <path d="M17 27 L31 27 L24 38 Z" opacity="0.4" />
        </g>
      );
    case "registry-shield":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <path
            d="M24 4 L41 10 L41 26 C41 35.5 33.5 42 24 45 C14.5 42 7 35.5 7 26 L7 10 Z"
            opacity="0.9"
          />
          <path d="M24 12 L33 16 L33 26 C33 31.5 29 35.5 24 37.5 C19 35.5 15 31.5 15 26 L15 16 Z" opacity="0.55" />
          <circle cx="24" cy="24" r="3" opacity="0.9" />
          <line x1="24" y1="27" x2="24" y2="33" opacity="0.7" />
        </g>
      );
    case "hex-monogram":
    default:
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <path d="M24 4 L41 14 L41 34 L24 44 L7 34 L7 14 Z" opacity="0.9" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill={stroke}
            stroke="none"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono, monospace)"
            letterSpacing="0.5"
          >
            {sealMonogram(issuer)}
          </text>
        </g>
      );
  }
}

export function IssuerSeal({ issuer, className }: { issuer: string; className?: string }) {
  const { shape, accent, sealId } = resolveSeal(issuer);
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      data-seal={sealId}
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      role="presentation"
    >
      <SealGeometry shape={shape} accent={accent} issuer={issuer} />
    </svg>
  );
}
