# Vicky Mosafan — Exact Cinematic Recreation & Build Specification

> **Archetype:** `chamfer-cinema-hero` (Stratum-class (1280x800 Dual-Unit Chamfer Frame + 400ms Width-Pinned Scramble Decode + On-Demand Chapter Video Crossfade))  
> **Aesthetic System:** `solar-obsidian` (Solar Obsidian — dark)  
> **Tech Stack Target:** `nextjs-app` *(detected via explicit_request)*  
> **Public Asset Directory:** `public/assets/` (URL prefix: `/assets/`)  
> **Tagline:** "Full-Stack Craft. AI-Augmented Speed. Reliable Production."  

Build a museum-grade, zero-generic flagship experience for **Vicky Mosafan** (Full-Stack Web Developer & AI-Augmented Engineer Portfolio) tailored natively to **nextjs-app**. Single-screen 100svh architectural cinema hero framed inside a 30u-inset hairline octagon with 26u 45-degree diagonal chamfers. Runs a disciplined 1.52s one-shot 4-behaviour entrance (DRAW hairlines, MASK wordmark & 2-row uppercase headline, 400ms width-pinned Chakra Petch A-Z DECODE labels, SETTLE pills/copy/dock) over stacked on-demand 16:9 looping chapter videos with off-axis cover framing and zero-idle-CPU long-ease mouse parallax (0.045 lerp). Left 6-chapter index rail crossfades clips via lazy canplay loading (pausing old clips after 950ms) and swaps masked headlines cleanly. Features a blush-cream chamfered MENU pill collapsing into a glass chamfered panel at <=830px, octagonal glass CTA, and 3-cell hairline dock with animated AUDIO ON/OFF toggle.

### Native Tech-Stack Architecture
- Next.js App Router (`"use client"` interactive cinematic components in `src/components/motioncraft/`, assets served from `public/assets` -> `/assets/...`, full unmount cleanup for React StrictMode & client navigation).

---

## 1. Assets & Cutout-Sheet Architecture (Nano Banana 3 Gemini Web)

One 16:10 hero still (background.webp / Nano Banana 3 cinema-keyframe-16x10) serving as stage fallback, video poster, and video generation keyframe, plus 6 looping 16:9 H.264 ambient chapter clips (ping-ponged where one-way) with seamless procedural nocturnal-monolith Canvas fallback.

| # | Variant | Backdrop | Theme | Primary Sheet / Plate | Hero Object | Floating Props (3) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | **01 · Identity & Craft** | `#07090e` | `dark` | `public/assets/plate-01-identity-craft.png` | `public/assets/hero-01-identity-craft.png` | Next.js 16; TypeScript 5; PostgreSQL 16 |
| 02 | **02 · Flagship Systems** | `#090c14` | `dark` | `public/assets/plate-02-flagship-systems.png` | `public/assets/hero-02-flagship-systems.png` | BuildFlow ERP; NexaPip Vault; Hybrid RAG |
| 03 | **03 · Craftrig MCP Rig** | `#080d14` | `dark` | `public/assets/plate-03-craftrig-mcp-rig.png` | `public/assets/hero-03-craftrig-mcp-rig.png` | Kahn DAG; SHA-256 Locks; 13-VP Playwright QA |
| 04 | **04 · Career Chronicle** | `#0a0d12` | `dark` | `public/assets/plate-04-career-chronicle.png` | `public/assets/hero-04-career-chronicle.png` | Destino Copytrade; MQL5 5.0 Rating; Digital Posyandu |
| 05 | **05 · Stack & Telemetry** | `#07090e` | `dark` | `public/assets/plate-05-stack-telemetry.png` | `public/assets/hero-05-stack-telemetry.png` | GPA 3.94/4.00; 8 Google Certs; 40 MCP Tools |

### Exact CSS Crop Formula (Zero File Slicing)
- **2x2 Cutout Sheet (`2048 x 2048`):** For item `[bx, by, bw, bh]` rendered at target width `W` (design px), compute scale `s = W / bw`. Element dimensions: `W` wide × `bh * s` tall. Apply `background-size: (2048 * s) (2048 * s)`, `background-position: (-bx * s) (-by * s)`, `background-repeat: no-repeat`.
- **Tight Alpha-BBox Hero Crop (`div.bw`):** `background-size: (W_src / w * 100)% auto`, `background-position: (x / (W_src - w) * 100)% (y / (H_src - h) * 100)%`, `aspect-ratio: w / h`.
- **Calibration Helper:** Use the bundled `calibrate-sheets.html` after saving Nano Banana 3 outputs from Gemini Web to auto-extract exact alpha bounding boxes `[bx, by, bw, bh]` in one click.

---

## 2. Fonts & Typography Stack

- **Display Font:** `"Unbounded", "Syne", sans-serif`
- **Body / UI Font:** `"Plus Jakarta Sans", system-ui, sans-serif`
- **Mono / Telemetry Font:** `"JetBrains Mono", ui-monospace, monospace`
- **Google Fonts URL (`font-display: swap`):** https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&family=Unbounded:wght@500;600;700&display=swap
- Antialiased rendering (`-webkit-font-smoothing: antialiased`), explicit optical margin compensation on wide-tracked wordmarks.

---

## 3. Head, Colour Tokens & Contrast Guardrails

- Title: `Vicky Mosafan — Full-Stack Craft. AI-Augmented Speed. Reliable Production.`
- Viewport meta: `width=device-width, initial-scale=1`
- `touch-action: pan-y` on stage so horizontal drags reach JS cleanly without blocking vertical intent.
- Light-backdrop legibility guard: subtle `text-shadow: 0 1px 6px rgba(40, 30, 20, 0.18)` on white UI labels over bright pastel backdrops; automatic 0.6s adaptive ink flip between light (`#2a1210`) and dark (`#f7f2e9`) slides.

```css
@import "tailwindcss";

@theme {
  --color-surface-primary: oklch(0.14 0.01 45);
  --color-surface-elevated: oklch(0.19 0.014 48);
  --color-surface-glass: oklch(0.24 0.02 48 / 0.50);
  --color-ink-primary: oklch(0.96 0.012 75);
  --color-ink-muted: oklch(0.70 0.022 60);
  --color-accent-primary: oklch(0.74 0.17 58);
  --color-accent-secondary: oklch(0.62 0.16 38);
  --color-rim-highlight: oklch(0.86 0.12 65 / 0.32);
  --color-border-subtle: oklch(0.86 0.04 65 / 0.14);
  --font-display: "Unbounded", "Syne", sans-serif;
  --font-body: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --ease-fluid: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 4. Proportional Scaling System

- **Design Frame:** `1280 × 800`
- **Desktop Scale Unit (`--u`):** `--u: clamp(0.68px, min(100vw / 1280, 100dvh / 800), 1.72px); --t: var(--u)`
- **Fixed UI Unit (`--n`):** `Tablet <=1152px decouples --t = max(--u, clamp(.9px, .9px + (1152px - 100vw)*0.00042, 1.12px)) so pills/dock size to content steplessly`
- **Mobile / Portrait Unit (`--m`):** `<=830px nav collapses under MENU pill; <=548px 22u frame, rail docks under wordmark at 70t; <=370px dock wraps into 2 rows` (breakpoint: `1152px (tablet) / 830px (nav panel) / 548px (mobile) / 370px (narrow dock)`)

---

## 5. DOM Layer Stack & Desktop Measurements

| Z-Index | Layer | Role | Parallax Factor |
| :--- | :--- | :--- | :--- |
| 0 | `cinema-stage-bg` | 16:10 hero still backdrop + procedural nocturnal arch fallback + stacked 16:9 off-axis-framed chapter videos (0.9s opacity crossfade, 0.045-lerp mouse parallax) | `1` |
| 1 | `chamfer-hairline-frame` | 30u inset 1px hairline border with 4 diagonal 26u linear-gradient chamfers drawing from top-left and bottom-right on load | `0` |
| 2 | `masthead-and-index-rail` | Masked top-left wordmark, top-right nav + glass ENTER pill + cream corner-cut MENU pill (collapsing at <=830px), and left 6-chapter index rail with 6t x 7t active square marker | `0` |
| 3 | `hero-copy-and-dock` | Centred 2-row masked uppercase headline, 4-line paragraph, chamfered octagonal glass CTA with non-scaling-stroke SVG border, and 3-cell hairline bottom dock (AUDIO / SCROLL / TALK) | `0` |

### 5.1 Theatrical Composition & Adaptive Chrome
- Layer `#top` Hero directly ON TOP of `#showcase` (`z-index: 20`) with identical hero object anchor so Slide 1 dissolves IN PLACE without page jump.
- Split every slide headline into `<b class="w">` word wrappers and per-character `<span>` nodes so titles type cleanly left-to-right without mid-word breaks.
- Animate vertical rises with the separate CSS `translate` property (`translate: 0 14px -> 0 0`), never `transform`, so `translateX(-50%)` centering stays untouched.
- Bottom counter (`01 —— 0N`), circular thumbnail rail with sliding `#tl` underline, prev/next arrows, and subtle drag hint.

---

## 6. Idle Motion & Ambient Physics

- Resting screen stays architecturally calm after 1.52s entrance—driven strictly by looping ambient chapter video (or procedural nocturnal water shimmer fallback) and subtle long-ease mouse parallax.
- Clamp every `requestAnimationFrame` delta `dt <= 0.05s` and pause offscreen canvases via `IntersectionObserver`.

---

## 7. Measured Transition Choreography

- **Engine:** 1.52s 4-Behaviour Architectural Entrance + 400ms Width-Pinned Label Decode + 900ms Lazy Canplay Video Crossfade
- **Duration:** `900ms`
- **Curve / Easing:** MASK: cubic-bezier(.16,1,.3,1); DRAW: cubic-bezier(.65,0,.35,1); SETTLE: cubic-bezier(.22,.61,.36,1); Copy swap: 500ms mask drop -> swap -> rise
- **60fps GPU Strategy:** Only ONE video decodes/plays at a time (non-active chapters use data-src + preload='none' and pause 950ms after fade-out); parallax rAF stops completely when delta < 0.0004; width-pinned labels prevent layout reflow during 400ms scramble; <=16px backdrop blur on ENTER/CTA/menu panel.

### 1.52s 4-Behaviour Architectural Entrance & On-Demand Chapter Crossfade
- **DRAW (`40ms`–`1060ms`):** 30u chamfered frame hairlines draw from top-left (`40ms`) and bottom-right (`200ms`); dock rule (`920ms`) and dividers (`1060ms`) draw with `cubic-bezier(.65,0,.35,1)`.
- **MASK (`160ms`, `420ms`, `520ms`):** Wordmark and 2-row uppercase headline rise out of `overflow: hidden` masks (`0.8–0.9s cubic-bezier(.16,1,.3,1)`).
- **DECODE (`400ms`, width-pinned):** Every `.st-t` micro-label reserves natural width via `reserve()` (re-run 160ms after resize) and resolves left-to-right with a `3.6`-char `A–Z` scramble band re-rolled every `45ms` + hover re-decode.
- **Lazy Video Crossfade (`900ms`):** Non-active chapters carry `data-src` + `preload="none"`, load on click, fade `.is-on` on `canplay` only if still selected, and pause previous videos after `950ms`. Mouse parallax lerps `0.045` and stops rAF within `0.0004`.

---

## 8. Opening Sequence Timeline

| Offset | Target | Animation | Duration & Easing |
| :--- | :--- | :--- | :--- |
| `0ms` | Opening hero `.scene` | Zoom out `scale(1.4) -> scale(1)` (origin `50% 78%`) | `1100ms cubic-bezier(0.22, 0.8, 0.3, 1)` |
| `+450ms + i*70ms` | Wordmark letters | `opacity 0, translateY(0.24em) scale(0.94) -> crisp` | `700ms cubic-bezier(0.2, 0.7, 0.2, 1)` |
| `+1150ms` | Hero tagline | `opacity 0, translateY(8px) -> 0.92` | `800ms ease-out` |
| `+3460ms` (or first wheel/swipe/key) | Hero `#top` -> Slide 1 | In-place dissolve (`750ms`, `.scene 1 -> 1.035`, `enter(0, 260ms)`) | `750ms cubic-bezier(0.4, 0, 0.2, 1)` |

---

## 9. Input State Machine & Autoplay

- Left 6-chapter vertical index rail (lazy loads chapter video, crossfades on canplay, latest click always wins, drops & rises masked copy)
- Pointerenter on any link/button re-triggers 400ms width-pinned A-Z decode effect
- Mouse-only scene parallax (0.045 lerp, cover-safe scale, resets smoothly on document pointerleave, stops rAF at rest)
- AUDIO ON/OFF state toggle with wave/slash SVG crossfade + decode; MENU/CLOSE panel toggle at <=830px with Escape/outside-click/resize close

---

## 10. Tablet & Mobile Responsive Measurements

- Breakpoint: `1152px (tablet) / 830px (nav panel) / 548px (mobile) / 370px (narrow dock)`
- Scale formula: `<=830px nav collapses under MENU pill; <=548px 22u frame, rail docks under wordmark at 70t; <=370px dock wraps into 2 rows`
- Portrait phones stack navigation cleanly, fit hero word inside 92% visible width, hide redundant drag hints, reduce Canvas particles by 50%, and guarantee **zero horizontal scroll** at `390×844`, `360×640`, and `768×1024`.

---

## 11. Reduced Motion (`prefers-reduced-motion: reduce`)

- Freeze idle floating/bobbing props at their base rotation and stop Canvas 2D particle loops.
- Swap slides instantaneously without wipe/sweep/parallax and skip opening zoom delays.
- Respect `MotionConfig reducedMotion="user"` and disable automatic GSAP pinning.

---

## 12. Acceptance Checklist

- [ ] At 1280x800, 30u chamfered frame, wordmark, masthead pills, 6-chapter rail, masked 2-row headline, octagonal CTA, and 3-cell dock align without scrollbars.
- [ ] 4-behaviour entrance finishes by ~1.52s with width-pinned 400ms scramble labels (zero row jitter) and respects prefers-reduced-motion instantly.
- [ ] Clicking any rail chapter crossfades smoothly to its clip/scene and swaps headline + paragraph; rapid clicks settle cleanly on the latest choice with only one video playing.
- [ ] Responsive transitions at 1152px, 830px (MENU panel), 548px (mobile), and 370px (2-row dock) stay legible with zero overflow or clipped controls.
- [ ] `audit_motion_performance` returns **0 errors** and **score >= 95 (Grade A+)**.
- [ ] All Nano Banana 3 assets in `nanobanana3-manifest.json` are saved cleanly inside `public/assets/` and stay `<= 500KB`.
