"use client";

import React, { useState } from "react";
import Image from "next/image";
import * as m from "framer-motion/m";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";

interface WorkFrameVisualProps {
  artwork: string;
  scene: number;
  label: string;
  active: boolean;
  cinematic: boolean;
  eager?: boolean;
}

/**
 * 3D artwork stage for one reel frame:
 * - Real Nano Banana 3 artwork (transparent WebP) with a Framer Motion reveal
 *   and pointer-driven tilt/parallax inside the frame. GSAP owns the rail
 *   transform, so motion here only touches inner elements.
 * - Hand-built SVG scene shows exclusively when artwork is missing or fails.
 */
export function WorkFrameVisual({
  artwork,
  scene,
  label,
  active,
  cinematic,
  eager = false,
}: WorkFrameVisualProps) {
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 140, damping: 24, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 140, damping: 24, mass: 0.6 });
  const rotateX = useTransform(springX, [-1, 1], [4.5, -4.5]);
  const rotateY = useTransform(springY, [-1, 1], [-6, 6]);
  const translateX = useTransform(springY, [-1, 1], [-10, 10]);
  const translateY = useTransform(springX, [-1, 1], [-7, 7]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
    pointerY.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const showFallback = failed || !artwork;

  return (
    <div className="work-visual">
      <m.div
        className="work-visual-reveal"
        initial={cinematic ? false : { opacity: 0.55, scale: 0.96, x: 24 }}
        animate={
          cinematic
            ? active
              ? { opacity: 1, scale: 1, x: 0 }
              : { opacity: 0.35, scale: 0.96, x: 24 }
            : undefined
        }
        whileInView={
          cinematic ? undefined : { opacity: 1, scale: 1, x: 0 }
        }
        viewport={cinematic ? undefined : { once: true, amount: 0.25 }}
        transition={{ duration: 0.72, ease: ARCHITECTURAL_EASE }}
      >
        <m.div
          className="work-visual-tilt"
          style={{
            x: translateX,
            y: translateY,
            rotateX,
            rotateY,
            transformPerspective: 1100,
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          {showFallback ? (
            <WorkSceneFallback scene={scene} label={label} />
          ) : (
            <Image
              src={artwork}
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1024px) 56vw, 92vw"
              className="work-art-image object-contain"
              loading={eager ? "eager" : "lazy"}
              draggable={false}
              onError={() => setFailed(true)}
            />
          )}
        </m.div>
      </m.div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Hand-built fallback scenes (SVG only, no image), one per featured project.
   -------------------------------------------------------------------------- */

function hexPoint(cx: number, cy: number, radius: number, index: number) {
  const angle = ((-90 + index * 60) * Math.PI) / 180;
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)] as const;
}

function hexPoints(cx: number, cy: number, radius: number) {
  return Array.from({ length: 6 }, (_, index) =>
    hexPoint(cx, cy, radius, index)
      .map((value) => value.toFixed(1))
      .join(",")
  ).join(" ");
}

function SceneCanvas({
  sceneIndex,
  label,
  children,
}: {
  sceneIndex: number;
  label: string;
  children: React.ReactNode;
}) {
  const id = `work-scene-${sceneIndex}`;
  return (
    <svg
      viewBox="0 0 480 360"
      className="work-scene"
      data-scene={sceneIndex}
      role="img"
      aria-label={`Ilustrasi ${label}`}
      fill="none"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#C8F169" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#7DD3FC" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#07110F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1EEE5" stopOpacity="0.34" />
          <stop offset="42%" stopColor="#7DD3FC" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0E1C18" stopOpacity="0.86" />
        </linearGradient>
      </defs>
      <rect width="480" height="360" fill={`url(#${id}-glow)`} />
      {children}
    </svg>
  );
}

function KoraScene({ label }: { label: string }) {
  const bars = [12, 24, 16, 30, 20, 26, 14, 32, 22, 28, 16, 22];
  return (
    <SceneCanvas sceneIndex={0} label={label}>
      <g className="work-scene-float">
        <ellipse
          cx="240"
          cy="178"
          rx="150"
          ry="36"
          transform="rotate(-16 240 178)"
          stroke="#C8F169"
          strokeOpacity="0.38"
          strokeDasharray="3 8"
        />
        <circle
          cx="240"
          cy="166"
          r="108"
          stroke="#7DD3FC"
          strokeOpacity="0.26"
          strokeDasharray="2 9"
          className="work-scene-ring"
          style={{ transformOrigin: "240px 166px" }}
        />
        <circle cx="240" cy="166" r="84" fill="url(#work-scene-0-glass)" stroke="#F1EEE5" strokeOpacity="0.28" />
        <circle cx="240" cy="166" r="62" stroke="#C8F169" strokeOpacity="0.32" />
        <circle cx="240" cy="166" r="44" fill="#07110F" fillOpacity="0.72" stroke="#7DD3FC" strokeOpacity="0.34" />
        <circle cx="240" cy="166" r="12" fill="#C8F169" />
        <circle cx="240" cy="166" r="22" fill="#C8F169" fillOpacity="0.14" className="work-scene-pulse" />
        <path
          d="M178 121 A 84 84 0 0 1 286 99"
          stroke="#F1EEE5"
          strokeOpacity="0.42"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="340" cy="126" r="4" fill="#C8F169" />
        <circle cx="132" cy="202" r="3" fill="#7DD3FC" />
      </g>
      <g>
        {bars.map((height, index) => (
          <rect
            key={index}
            x={134 + index * 18}
            y={308 - height}
            width="6"
            height={height}
            rx="3"
            fill={index % 2 === 0 ? "#C8F169" : "#7DD3FC"}
            opacity={index % 3 === 0 ? 0.85 : 0.5}
          />
        ))}
      </g>
    </SceneCanvas>
  );
}

function HybridRagScene({ label }: { label: string }) {
  return (
    <SceneCanvas sceneIndex={1} label={label}>
      <g className="work-scene-float">
        <rect x="46" y="126" width="76" height="54" rx="7" fill="url(#work-scene-1-glass)" stroke="#F1EEE5" strokeOpacity="0.18" />
        <rect x="60" y="140" width="76" height="54" rx="7" fill="url(#work-scene-1-glass)" stroke="#F1EEE5" strokeOpacity="0.24" />
        <rect x="74" y="154" width="78" height="56" rx="7" fill="url(#work-scene-1-glass)" stroke="#C8F169" strokeOpacity="0.45" />
        <line x1="86" y1="168" x2="136" y2="168" stroke="#F1EEE5" strokeOpacity="0.4" strokeWidth="2" />
        <line x1="86" y1="180" x2="124" y2="180" stroke="#F1EEE5" strokeOpacity="0.22" />
        <line x1="86" y1="190" x2="132" y2="190" stroke="#F1EEE5" strokeOpacity="0.16" />
        <circle cx="132" cy="198" r="7" fill="#C8F169" fillOpacity="0.2" stroke="#C8F169" />
        <path d="M128 198 l3 3 l6 -6" stroke="#C8F169" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M154 168 C 176 168 188 172 210 176" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="4 6" className="work-scene-flow" />
      <path d="M160 190 C 180 186 198 186 224 184" stroke="#C8F169" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 8" className="work-scene-flow" />
      <g className="work-scene-float">
        <polygon points="240,72 320,216 160,216" fill="url(#work-scene-1-glass)" stroke="#F1EEE5" strokeOpacity="0.38" strokeWidth="1.4" />
        <path d="M240 72 L214 216 M240 72 L272 216 M196 176 L284 176" stroke="#7DD3FC" strokeOpacity="0.26" />
        <path d="M240 72 L320 216" stroke="#C8F169" strokeOpacity="0.35" />
        <path d="M222 204 L314 190" stroke="#F1EEE5" strokeOpacity="0.24" />
      </g>
      <path d="M300 160 C 330 140 356 128 398 118" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="5 8" className="work-scene-flow" />
      <path d="M312 182 C 344 178 372 174 418 170" stroke="#C8F169" strokeOpacity="0.5" strokeWidth="1.3" strokeDasharray="4 9" className="work-scene-flow" />
      <path d="M302 198 C 332 214 364 224 398 236" stroke="#7DD3FC" strokeOpacity="0.42" strokeWidth="1.3" strokeDasharray="4 8" className="work-scene-flow" />
      <circle cx="338" cy="148" r="4" fill="#7DD3FC" />
      <circle cx="368" cy="176" r="3.5" fill="#C8F169" />
      <circle cx="358" cy="212" r="4" fill="#7DD3FC" />
      <g>
        <circle cx="404" cy="176" r="42" stroke="#7DD3FC" strokeOpacity="0.28" />
        <circle
          cx="404"
          cy="176"
          r="26"
          stroke="#C8F169"
          strokeOpacity="0.3"
          strokeDasharray="2 6"
          className="work-scene-ring"
          style={{ transformOrigin: "404px 176px" }}
        />
        <circle cx="404" cy="176" r="5" fill="#F1EEE5" fillOpacity="0.7" />
      </g>
      <circle cx="364" cy="94" r="12" fill="url(#work-scene-1-glass)" stroke="#7DD3FC" strokeOpacity="0.4" />
      <circle cx="390" cy="258" r="10" fill="url(#work-scene-1-glass)" stroke="#C8F169" strokeOpacity="0.38" />
    </SceneCanvas>
  );
}

function BeyondRagScene({ label }: { label: string }) {
  const nodes = [
    { x: 96, y: 92, color: "#7DD3FC", path: "M 210 142 C 168 118 130 100 104 94" },
    { x: 386, y: 90, color: "#C8F169", path: "M 270 142 C 314 116 352 98 380 92" },
    { x: 92, y: 252, color: "#C8F169", path: "M 208 196 C 166 218 128 238 100 250" },
    { x: 388, y: 250, color: "#7DD3FC", path: "M 272 196 C 316 218 350 238 380 248" },
  ];
  return (
    <SceneCanvas sceneIndex={2} label={label}>
      {nodes.map((node, index) => (
        <g key={index}>
          <path d={node.path} stroke={node.color} strokeOpacity="0.32" strokeWidth="1.4" />
          <path
            d={node.path}
            stroke={node.color}
            strokeOpacity="0.85"
            strokeWidth="1.6"
            strokeDasharray="8 86"
            strokeLinecap="round"
            className="work-scene-flow"
            style={{ animationDelay: `${index * 0.5}s` }}
          />
        </g>
      ))}
      <g className="work-scene-float">
        <circle
          cx="240"
          cy="170"
          r="92"
          stroke="#FF8A72"
          strokeOpacity="0.28"
          strokeDasharray="3 8"
          className="work-scene-ring"
          style={{ transformOrigin: "240px 170px" }}
        />
        <circle cx="240" cy="170" r="66" fill="url(#work-scene-2-glass)" stroke="#7DD3FC" strokeOpacity="0.35" />
        <polygon
          points="240,116 292,144 292,196 240,224 188,196 188,144"
          fill="url(#work-scene-2-glass)"
          stroke="#F1EEE5"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />
        <path d="M240 116 V224 M188 144 L292 196 M292 144 L188 196" stroke="#7DD3FC" strokeOpacity="0.28" />
        <circle cx="240" cy="170" r="13" fill="#C8F169" fillOpacity="0.22" stroke="#C8F169" />
        <circle cx="240" cy="170" r="5" fill="#C8F169" />
        <circle cx="332" cy="170" r="5" fill="#FF8A72" />
        <circle cx="148" cy="170" r="4" fill="#FF8A72" />
        <circle cx="240" cy="78" r="4.5" fill="#FF8A72" />
        <circle cx="240" cy="262" r="4" fill="#FF8A72" />
      </g>
      {nodes.map((node, index) => (
        <g
          key={`node-${index}`}
          className="work-scene-float"
          style={{ animationDelay: `${index * 0.6}s` }}
        >
          <rect
            x={node.x - 18}
            y={node.y - 18}
            width="36"
            height="36"
            rx="8"
            fill="url(#work-scene-2-glass)"
            stroke={node.color}
            strokeOpacity="0.55"
          />
          <circle cx={node.x} cy={node.y} r="5" fill={node.color} />
        </g>
      ))}
      <g opacity="0.8">
        <rect x="62" y="60" width="18" height="30" rx="4" fill="url(#work-scene-2-glass)" stroke="#7DD3FC" strokeOpacity="0.3" />
        <rect x="400" y="288" width="18" height="30" rx="4" fill="url(#work-scene-2-glass)" stroke="#C8F169" strokeOpacity="0.3" />
      </g>
    </SceneCanvas>
  );
}

function CraftrigScene({ label }: { label: string }) {
  const center = { x: 240, y: 186 };
  const vertices = Array.from({ length: 6 }, (_, index) =>
    hexPoint(center.x, center.y, 56, index)
  );
  const lattice: Array<[number, number]> = [
    [92, 142],
    [148, 224],
    [332, 224],
    [388, 142],
    [240, 58],
    [240, 310],
  ];
  return (
    <SceneCanvas sceneIndex={3} label={label}>
      <g stroke="#C8F169" strokeOpacity="0.1">
        {lattice.map(([cx, cy], index) => (
          <polygon key={index} points={hexPoints(cx, cy, 34)} />
        ))}
      </g>
      <g className="work-scene-float">
        <circle
          cx="240"
          cy="186"
          r="74"
          stroke="#7DD3FC"
          strokeOpacity="0.22"
          strokeDasharray="3 9"
          className="work-scene-ring"
          style={{ transformOrigin: "240px 186px" }}
        />
        <polygon
          points={hexPoints(240, 186, 56)}
          fill="url(#work-scene-3-glass)"
          fillOpacity="0.55"
          stroke="#C8F169"
          strokeOpacity="0.38"
          strokeWidth="1.4"
        />
        {vertices.map(([x, y], index) => (
          <circle
            key={index}
            cx={x.toFixed(1)}
            cy={y.toFixed(1)}
            r="3.6"
            fill={index % 2 === 0 ? "#C8F169" : "#7DD3FC"}
          />
        ))}
        <polygon
          points={hexPoints(240, 186, 30)}
          fill="url(#work-scene-3-glass)"
          stroke="#7DD3FC"
          strokeOpacity="0.5"
        />
        <circle cx="240" cy="186" r="10" stroke="#C8F169" strokeOpacity="0.8" />
        <path d="M240 174 V198 M228 186 H252 M232 178 L248 194 M248 178 L232 194" stroke="#C8F169" strokeOpacity="0.55" />
        <circle cx="240" cy="186" r="3.5" fill="#C8F169" />
      </g>
      <g className="work-scene-float">
        <path
          d="M240 24 L268 34 V58 C268 76 255 88 240 96 C225 88 212 76 212 58 V34 Z"
          fill="url(#work-scene-3-glass)"
          stroke="#C8F169"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <path d="M228 58 l8 8 l17 -19" stroke="#C8F169" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity="0.85">
        {[0, 1].map((index) => (
          <rect
            key={`r1-${index}`}
            x={210 + index * 40}
            y={274}
            width="28"
            height="12"
            rx="3.5"
            fill="url(#work-scene-3-glass)"
            stroke="#C8F169"
            strokeOpacity="0.42"
          />
        ))}
        {[0, 1, 2].map((index) => (
          <rect
            key={`r2-${index}`}
            x={184 + index * 40}
            y={294}
            width="28"
            height="12"
            rx="3.5"
            fill="url(#work-scene-3-glass)"
            stroke="#F1EEE5"
            strokeOpacity="0.28"
          />
        ))}
        {[0, 1, 2, 3].map((index) => (
          <rect
            key={`r3-${index}`}
            x={158 + index * 40}
            y={314}
            width="28"
            height="12"
            rx="3.5"
            fill="url(#work-scene-3-glass)"
            stroke={index % 2 === 0 ? "#7DD3FC" : "#C8F169"}
            strokeOpacity="0.36"
          />
        ))}
        <path d="M224 274 L200 294 M264 274 L272 294 M198 294 L174 314 M238 294 L214 314 M278 294 L286 314" stroke="#7DD3FC" strokeOpacity="0.22" />
      </g>
      <g opacity="0.55">
        <ellipse cx="104" cy="248" rx="11" ry="6" transform="rotate(-34 104 248)" stroke="#7DD3FC" />
        <ellipse cx="122" cy="262" rx="11" ry="6" transform="rotate(-34 122 262)" stroke="#7DD3FC" />
        <ellipse cx="140" cy="276" rx="11" ry="6" transform="rotate(-34 140 276)" stroke="#7DD3FC" />
      </g>
    </SceneCanvas>
  );
}

function BuildFlowScene({ label }: { label: string }) {
  const tiers = [0, 1, 2, 3, 4, 5];
  return (
    <SceneCanvas sceneIndex={4} label={label}>
      <path d="M112 214 C 138 200 158 202 182 214" stroke="#7DD3FC" strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" />
      <path d="M368 206 C 344 194 324 198 302 210" stroke="#C8F169" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
      <circle cx="106" cy="216" r="9" fill="#7DD3FC" fillOpacity="0.25" stroke="#7DD3FC" strokeOpacity="0.7" />
      <circle cx="374" cy="204" r="8" fill="#C8F169" fillOpacity="0.25" stroke="#C8F169" strokeOpacity="0.65" />
      <g className="work-scene-float">
        {tiers.map((tier) => {
          const y = 236 - tier * 25;
          const inset = tier * 3.5;
          const x = 170 + inset;
          const width = 140 - inset * 2;
          const color = tier % 2 === 0 ? "#7DD3FC" : "#C8F169";
          return (
            <g key={tier}>
              <rect
                x={x}
                y={y}
                width={width}
                height="9"
                rx="2.5"
                fill="url(#work-scene-4-glass)"
                stroke={color}
                strokeOpacity="0.5"
              />
              <rect
                x={x + 5}
                y={y - 9}
                width={width - 10}
                height="8"
                rx="2.5"
                fill="url(#work-scene-4-glass)"
                stroke="#F1EEE5"
                strokeOpacity="0.22"
              />
              <line x1={x + 8} y1={y + 4.5} x2={x + width - 8} y2={y + 4.5} stroke="#F1EEE5" strokeOpacity="0.2" />
            </g>
          );
        })}
        <path d="M178 238 L166 286 M302 238 L314 286" stroke="#F1EEE5" strokeOpacity="0.22" strokeWidth="1.5" />
        <line x1="336" y1="282" x2="336" y2="118" stroke="#F1EEE5" strokeOpacity="0.34" strokeWidth="2" />
        <path d="M336 118 L236 92" stroke="#C8F169" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M336 118 L362 124" stroke="#F1EEE5" strokeOpacity="0.3" strokeWidth="2" />
        <line x1="256" y1="96" x2="256" y2="128" stroke="#F1EEE5" strokeOpacity="0.35" />
        <rect x="247" y="128" width="18" height="9" rx="2" fill="url(#work-scene-4-glass)" stroke="#C8F169" strokeOpacity="0.6" />
      </g>
      <g>
        <ellipse cx="240" cy="306" rx="104" ry="22" fill="url(#work-scene-4-glass)" stroke="#F1EEE5" strokeOpacity="0.26" />
        <ellipse cx="240" cy="302" rx="68" ry="13" fill="#07110F" fillOpacity="0.55" stroke="#7DD3FC" strokeOpacity="0.45" />
        <circle cx="240" cy="301" r="7" stroke="#C8F169" strokeOpacity="0.8" />
        <path d="M226 296 A 16 8 0 0 1 252 293" stroke="#7DD3FC" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M254 306 A 16 8 0 0 1 228 309" stroke="#C8F169" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="158" cy="314" r="4" fill="#FF8A72" className="work-scene-pulse" />
      </g>
    </SceneCanvas>
  );
}

export function WorkSceneFallback({ scene, label }: { scene: number; label: string }) {
  const sceneIndex = ((scene % 5) + 5) % 5;
  if (sceneIndex === 0) return <KoraScene label={label} />;
  if (sceneIndex === 1) return <HybridRagScene label={label} />;
  if (sceneIndex === 2) return <BeyondRagScene label={label} />;
  if (sceneIndex === 3) return <CraftrigScene label={label} />;
  return <BuildFlowScene label={label} />;
}
