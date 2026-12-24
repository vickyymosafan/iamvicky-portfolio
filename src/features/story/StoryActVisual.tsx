import React from "react";

/**
 * Hand-built per-act scenes (SVG/DOM only, no video):
 * 01 problem fragments converge on one aperture,
 * 02 blueprint grid and modular blocks assemble,
 * 03 directed node graph with light packets,
 * 04 interface panel swept by a validation scanner.
 * Rendered only when no chapter artwork exists for the act (or it fails).
 */
export function StoryActVisual({ act }: { act: number }) {
  if (act === 0) return <ApertureScene />;
  if (act === 1) return <BlueprintScene />;
  if (act === 2) return <NodeGraphScene />;
  return <ScannerScene />;
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-hidden="true" className="story-svg h-full w-full">
      <defs>
        <radialGradient id="story-glow" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#C8F169" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#07110F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="story-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C8F169" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>
      <rect width="480" height="360" fill="url(#story-glow)" />
      {children}
    </svg>
  );
}

function ApertureScene() {
  const fragments = [
    { x: 70, y: 80, r: 3 }, { x: 120, y: 40, r: 2 }, { x: 40, y: 180, r: 4 },
    { x: 150, y: 230, r: 2 }, { x: 60, y: 290, r: 3 }, { x: 200, y: 60, r: 2 },
    { x: 400, y: 90, r: 3 }, { x: 430, y: 190, r: 2 }, { x: 380, y: 280, r: 4 },
    { x: 330, y: 40, r: 2 }, { x: 300, y: 320, r: 3 },
  ];
  return (
    <Frame>
      {fragments.map((f, i) => (
        <g key={i} className="story-aperture-fragment" style={{ animationDelay: `${i * 0.45}s` }}>
          <line x1={f.x} y1={f.y} x2={240} y2={170} stroke="#7DD3FC" strokeOpacity="0.16" strokeWidth="1" />
          <circle cx={f.x} cy={f.y} r={f.r} fill="#F1EEE5" fillOpacity="0.35" />
        </g>
      ))}
      <circle cx="240" cy="170" r="74" fill="none" stroke="#C8F169" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="240" cy="170" r="46" fill="none" stroke="url(#story-line)" strokeWidth="1.5" className="story-aperture-ring" />
      <circle cx="240" cy="170" r="7" fill="#C8F169" />
      <circle cx="240" cy="170" r="18" fill="#C8F169" fillOpacity="0.12" />
      <line x1="187" y1="170" x2="293" y2="170" stroke="#F1EEE5" strokeOpacity="0.2" />
      <line x1="240" y1="117" x2="240" y2="223" stroke="#F1EEE5" strokeOpacity="0.2" />
    </Frame>
  );
}

function BlueprintScene() {
  const blocks = [
    { x: 120, y: 210, w: 110, h: 54 }, { x: 236, y: 210, w: 60, h: 54 },
    { x: 302, y: 210, w: 58, h: 54 }, { x: 120, y: 146, w: 170, h: 56 },
    { x: 296, y: 146, w: 64, h: 56 }, { x: 168, y: 86, w: 96, h: 52 },
  ];
  return (
    <Frame>
      <g stroke="#7DD3FC" strokeOpacity="0.14" strokeWidth="1">
        {Array.from({ length: 9 }).map((_, i) => <line key={`v${i}`} x1={96 + i * 36} y1="70" x2={96 + i * 36} y2="290" />)}
        {Array.from({ length: 7 }).map((_, i) => <line key={`h${i}`} x1="96" y1={70 + i * 36} x2="384" y2={70 + i * 36} />)}
      </g>
      {blocks.map((b, i) => (
        <g key={i} className="story-blueprint-block" style={{ animationDelay: `${i * 0.4}s` }}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="6" fill="#0E1C18" fillOpacity="0.9" stroke="#C8F169" strokeOpacity="0.45" />
          <line x1={b.x + 10} y1={b.y + 16} x2={b.x + b.w - 10} y2={b.y + 16} stroke="#F1EEE5" strokeOpacity="0.22" />
          <line x1={b.x + 10} y1={b.y + 28} x2={b.x + b.w - 24} y2={b.y + 28} stroke="#F1EEE5" strokeOpacity="0.12" />
        </g>
      ))}
      <line x1="240" y1="138" x2="240" y2="210" stroke="#C8F169" strokeOpacity="0.5" strokeDasharray="3 4" />
    </Frame>
  );
}

function NodeGraphScene() {
  const nodes = [
    { x: 240, y: 176, core: true },
    { x: 130, y: 96 }, { x: 350, y: 96 }, { x: 110, y: 250 }, { x: 370, y: 250 },
    { x: 240, y: 300 }, { x: 240, y: 58 },
  ];
  const paths = nodes.slice(1).map((n, i) => ({
    d: `M240 176 Q ${(240 + n.x) / 2 + (i % 2 ? 26 : -26)} ${(176 + n.y) / 2} ${n.x} ${n.y}`,
    delay: i * 0.35,
  }));
  return (
    <Frame>
      {paths.map((p, i) => (
        <g key={i}>
          <path d={p.d} fill="none" stroke="#7DD3FC" strokeOpacity="0.22" strokeWidth="1.2" />
          <path d={p.d} fill="none" stroke="#C8F169" strokeWidth="1.8" strokeLinecap="round" className="story-packet" style={{ animationDelay: `${p.delay}s` }} />
        </g>
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.core ? 20 : 10} fill={n.core ? "#C8F169" : "#0E1C18"} fillOpacity={n.core ? 0.18 : 1} stroke={n.core ? "#C8F169" : "#7DD3FC"} strokeOpacity={n.core ? 0.8 : 0.5} />
          <circle cx={n.x} cy={n.y} r={n.core ? 6 : 3.4} fill={n.core ? "#C8F169" : "#7DD3FC"} />
        </g>
      ))}
      <rect x="214" y="150" width="52" height="16" rx="8" fill="#07110F" stroke="#C8F169" strokeOpacity="0.4" />
      <text x="240" y="161" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#C8F169" opacity="0.8">CORE</text>
    </Frame>
  );
}

function ScannerScene() {
  const rows = [96, 130, 164, 198, 232, 266];
  return (
    <Frame>
      <rect x="118" y="72" width="244" height="230" rx="12" fill="#0E1C18" stroke="#F1EEE5" strokeOpacity="0.14" />
      <rect x="118" y="72" width="244" height="26" rx="12" fill="#07110F" />
      <circle cx="134" cy="85" r="3" fill="#FF8A72" /><circle cx="146" cy="85" r="3" fill="#C8F169" /><circle cx="158" cy="85" r="3" fill="#7DD3FC" />
      {rows.map((y, i) => (
        <g key={i}>
          <rect x="134" y={y} width="88" height="8" rx="4" fill="#F1EEE5" fillOpacity="0.16" />
          <rect x="134" y={y + 14} width={56 + ((i * 23) % 60)} height="5" rx="2.5" fill="#F1EEE5" fillOpacity="0.09" />
          <g className="story-check" style={{ animationDelay: `${i * 0.5}s` }}>
            <circle cx="336" cy={y + 8} r="8" fill="none" stroke="#C8F169" strokeOpacity="0.5" />
            <path d={`M332 ${y + 8} l3 3 l6 -6`} fill="none" stroke="#C8F169" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <rect x="150" y="72" width="3" height="230" fill="#C8F169" className="story-scanline" />
      <rect x="118" y="302" width="244" height="0" />
    </Frame>
  );
}
