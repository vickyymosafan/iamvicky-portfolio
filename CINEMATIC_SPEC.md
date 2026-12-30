# Vicky Mosafan — Exact Cinematic Recreation & Build Specification

> **Archetype:** `studio-dive-portfolio` (Haldoren-class (1440x810 Depth Sandwich + Swinging Lanyard Badge + Eased-PlaybackRate Laptop Dive + Punched Paper Ticket))  
> **Aesthetic System:** `emerald-studio-zine` (Emerald Studio Zine — editorial-hybrid)  
> **Tech Stack Target:** `nextjs-app` *(detected via explicit_request)*  
> **Public Asset Directory:** `public/assets/` (URL prefix: `/assets/`)  
> **Tagline:** "Saya membangun produk digital yang tahan diuji."  
> **Website Type:** `portfolio` · **Content Locale:** `id-ID` · **Register:** `konsultatif`  

Build a museum-grade, zero-generic flagship experience for **Vicky Mosafan** (product engineering dan AI systems portfolio) tailored natively to **nextjs-app**. Single-screen non-scrolling creative director / motion designer portfolio hero built on a 1440x810 photographic stage: a pixel-aligned transparent subject cutout stands IN FRONT of a giant vertical-fade full-width SVG wordmark, accented by tilted Caveat Brush handwriting and a top-right hanging lanyard ID badge with spring drop, infinite sway, and additive hover swing. Scrolling/swiping/clicking dives smoothly into the handheld laptop (Blob-preloaded AI camera-move clip accelerated via sinusoidal playbackRate curve to ~1.72s + @property edge mask glide) landing seamlessly on an in-place interactive laptop screen showcase framed by a punched paper ticket card (Anton title + 4 corner holes), editorial description, and circular prev/next arrows.
- Responsive contract: 320px small-mobile, 375px mobile, 640px large-mobile, 768px tablet, 1024px desktop, and 1280px wide desktop with 16px mobile and 24px–32px desktop gutters.
- Component adaptation: persistent desktop navigation becomes an accessible drawer on mobile; complex tables become summary cards or a local scroll table; dialogs become bottom sheets on mobile.
- Use clamp-based typography, max-width: 100%, explicit media aspect ratios, min-width: 0, and minmax(0, 1fr) to prevent overflow.
- UX copy: labels state the action/result, error messages explain cause and recovery, and unsupported claims remain marked for verification.

### Native Tech-Stack Architecture
- Next.js App Router (`"use client"` interactive cinematic components in `src/components/motioncraft/`, assets served from `public/assets` -> `/assets/...`, full unmount cleanup for React StrictMode & client navigation).
- Detected installed motion/3D packages: `framer-motion`, `gsap`, `@gsap/react`, `lenis`

---

## 1. Assets & Cutout-Sheet Architecture (Nano Banana 3 Gemini Web)

Pixel-aligned studio portrait pair (3:2 studio plate + transparent foreground subject cutout), centred 3:2 device case plate, transparent hanging lanyard sleeve, single-keyframe 16:9 camera-dive video (Blob-loaded), and 3-5 16:9 case preview clips—with full procedural emerald-studio + interactive laptop-screen Canvas fallback.

| # | Variant | Backdrop | Theme | Primary Sheet / Plate | Hero Object | Floating Props (3) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | **Kora** | `#07110F` | `dark` | `public/assets/plate-kora.png` | `public/assets/hero-kora.png` | Android device frame; audio spectrum; orbit node |
| 02 | **Craftrig MCP** | `#0E1C18` | `dark` | `public/assets/plate-craftrig.png` | `public/assets/hero-craftrig.png` | DAG graph; file lock; quality gate |
| 03 | **Hybrid RAG** | `#F1EEE5` | `light` | `public/assets/plate-rag.png` | `public/assets/hero-rag.png` | retrieval node; citation card; latency trace |

### Exact CSS Crop Formula (Zero File Slicing)
- **2x2 Cutout Sheet (`2048 x 2048`):** For item `[bx, by, bw, bh]` rendered at target width `W` (design px), compute scale `s = W / bw`. Element dimensions: `W` wide × `bh * s` tall. Apply `background-size: (2048 * s) (2048 * s)`, `background-position: (-bx * s) (-by * s)`, `background-repeat: no-repeat`.
- **Tight Alpha-BBox Hero Crop (`div.bw`):** `background-size: (W_src / w * 100)% auto`, `background-position: (x / (W_src - w) * 100)% (y / (H_src - h) * 100)%`, `aspect-ratio: w / h`.
- **Calibration Helper:** Use the bundled `calibrate-sheets.html` after saving Nano Banana 3 outputs from Gemini Web to auto-extract exact alpha bounding boxes `[bx, by, bw, bh]` in one click.

---

## 2. Fonts & Typography Stack

- **Display Font:** `"Inter Tight", system-ui, sans-serif`
- **Body / UI Font:** `"Inter Tight", system-ui, sans-serif`
- **Mono / Telemetry Font:** `"Anton", sans-serif`
- **Google Fonts URL (`font-display: swap`):** https://fonts.googleapis.com/css2?family=Anton&family=Caveat+Brush&family=Inter+Tight:wght@400;500;600;700;800;900&display=swap
- Antialiased rendering (`-webkit-font-smoothing: antialiased`), explicit optical margin compensation on wide-tracked wordmarks.

---

## 3. Head, Colour Tokens & Contrast Guardrails

- Title: `Vicky Mosafan — Saya membangun produk digital yang tahan diuji.`
- Viewport meta: `width=device-width, initial-scale=1`
- `touch-action: pan-y` on stage so horizontal drags reach JS cleanly without blocking vertical intent.
- Light-backdrop legibility guard: subtle `text-shadow: 0 1px 6px rgba(40, 30, 20, 0.18)` on white UI labels over bright pastel backdrops; automatic 0.6s adaptive ink flip between light (`#2a1210`) and dark (`#f7f2e9`) slides.

```css
@import "tailwindcss";

@theme {
  --color-surface-primary: #0b2f20;
  --color-surface-elevated: #14503a;
  --color-surface-glass: rgba(255, 255, 255, 0.96);
  --color-ink-primary: #ffffff;
  --color-ink-muted: #cfeee0;
  --color-accent-primary: #cfeee0;
  --color-accent-secondary: #0d0f0e;
  --color-rim-highlight: rgba(255, 255, 255, 0.28);
  --color-border-subtle: rgba(255, 255, 255, 0.22);
  --font-display: "Inter Tight", system-ui, sans-serif;
  --font-body: "Inter Tight", system-ui, sans-serif;
  --font-mono: "Anton", sans-serif;
  --ease-fluid: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-snappy: cubic-bezier(0.3, 1.5, 0.5, 1);
}
```

---

## 4. Proportional Scaling System

- **Design Frame:** `1440 × 810`
- **Desktop Scale Unit (`--u`):** `1440x810 .frame scaled via translate(x,y) scale(s) (hero: cover top-anchored; case: laptop y 79..762 fitted between nav & bottom); UI uses --n: min(vw/1440, vh/900)`
- **Fixed UI Unit (`--n`):** `Fixed z=20 white paper nav tags with hard 3n ledge shadow + tilt hover, dripping scroll hint, punched 348n x 182n paper ticket, 50n round prev/next buttons`
- **Mobile / Portrait Unit (`--m`):** `<=820px: --n: 100vw/430; .m-only wordmark/script/badge pinned in UI; portrait bottom-anchored with 190u top edge fade behind crisp cutout; case stacks Ticket -> Description -> Bottom Laptop` (breakpoint: `width <= 820px`)

---

## 5. DOM Layer Stack & Desktop Measurements

| Z-Index | Layer | Role | Parallax Factor |
| :--- | :--- | :--- | :--- |
| 1 | `stage-plate-and-wordmark` | 16:9 Nano Banana 3 emerald cyclorama plate (`hero-3d-plate.webp`, right-anchored) behind full-width vertical-gradient SVG wordmark | `0` |
| 2 | `bob-3d-monolith` | Bob-modeled glass laptop monolith (`hero-monolith.glb`, Meshopt) rendered live by Three.js on desktop; `hero-monolith-fallback.webp` render elsewhere | `0.15` |
| 3 | `lanyard-id-badge` | Hanging lanyard ID badge (pivot 288,0) + tilted Caveat Brush handwriting | `0.2` |
| 6 | `camera-dive-and-case-screen` | Blob-preloaded eased-playbackRate dive clip (z=6) -> centred laptop case plate (z=7) -> exact bezel .screen video player with glass sheen & shutter flash (z=8) | `1` |
| 20 | `tactile-paper-ui` | Viewport-pinned white paper nav tags, dripping scroll hint, punched paper ticket card, case description + counter, and circular prev/next buttons | `0` |

### 5.1 Theatrical Composition & Adaptive Chrome
- Layer `#top` Hero directly ON TOP of `#showcase` (`z-index: 20`) with identical hero object anchor so Slide 1 dissolves IN PLACE without page jump.
- Split every slide headline into `<b class="w">` word wrappers and per-character `<span>` nodes so titles type cleanly left-to-right without mid-word breaks.
- Animate vertical rises with the separate CSS `translate` property (`translate: 0 14px -> 0 0`), never `transform`, so `translateX(-50%)` centering stays untouched.
- Bottom counter (`01 —— 0N`), circular thumbnail rail with sliding `#tl` underline, prev/next arrows, and subtle drag hint.

---

## 6. Idle Motion & Ambient Physics

- Continuous 3200ms gentle lanyard pendulum sway (-1.1deg <-> +1.1deg) with additive damped hover swing + 1600ms dripping scroll-hint bead; all suspended under prefers-reduced-motion.
- Clamp every `requestAnimationFrame` delta `dt <= 0.05s` and pause offscreen canvases via `IntersectionObserver`.

---

## 7. Measured Transition Choreography

- **Engine:** 1.72s Eased-PlaybackRate Camera Dive + @property Edge Mask Glide + In-Place Case Flash Swap
- **Duration:** `1720ms`
- **Curve / Easing:** playbackRate = max(1.2, 1.8 + 2.4*sin(pi*min(p*1.08, 1))); frame glide 1.6s cubic-bezier(.65,0,.35,1); tag overshoot cubic-bezier(.3,1.5,.5,1)
- **60fps GPU Strategy:** Pre-fetches transition video as whole Blob so single-keyframe playback never stalls; strictly ONE case video plays at a time (playOnly); pure GPU transform/opacity/clip-path animations (zero animated filter blur); additive WAAPI lanyard swing.

### 1.72s Eased-PlaybackRate Camera Dive & Punched-Ticket Case Stage
- **Hero Depth Sandwich (`1440×810` `.hd-frame`):** 3:2 studio plate (`top: -73.125px`) -> full-width vertical-fade SVG wordmark (`z=3`) -> pixel-aligned subject cutout (`z=4`) -> hanging lanyard badge (`z=5`, `transform-origin: 288px 0`, `±1.1deg` sway + additive hover swing) -> tilted `Caveat Brush` script (`z=6`, left→right clip-path write-on).
- **Camera Dive (`toCase`):** Pre-fetches single-keyframe transition video into a Blob (`URL.createObjectURL`) and drives `playbackRate = max(1.2, 1.8 + 2.4 * sin(pi * min(p*1.08, 1)))` while gliding `.hd-frame` transform and `@property` edge masks (`--m0/--mt/--mb/--ms`) over `1.6s`.
- **In-Place Laptop Case Viewer:** Exact bezel `.hd-screen` (`272.8, 102.7, 894.4×604.7`) with glass sheen, shutter flash, strictly 1 playing video (`playOnly`), top-right punched white paper ticket (`348n × 182n`, 4 corner holes, Anton title), left editorial copy, and `50n` round prev/next arrows.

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

- Wheel (|deltaY|>=18, 900ms lock), touch swipe (>=40px), ArrowDown/Up/Left/Right, PageDown/Up, Space
- Top paper nav tags: 'my studio' returns to hero, 'portfolio' dives to cases, centre logo returns to hero
- Lanyard badge .hit pointerenter layers additive 1400ms damped pendulum swing over continuous idle sway
- Clicking laptop screen or next/prev round buttons switches cases in place (prev on case 1 eases back to hero)

---

## 10. Tablet & Mobile Responsive Measurements

- Breakpoint: `width <= 820px`
- Scale formula: `<=820px: --n: 100vw/430; .m-only wordmark/script/badge pinned in UI; portrait bottom-anchored with 190u top edge fade behind crisp cutout; case stacks Ticket -> Description -> Bottom Laptop`
- Portrait phones stack navigation cleanly, fit hero word inside 92% visible width, hide redundant drag hints, reduce Canvas particles by 50%, and guarantee **zero horizontal scroll** at `390×844`, `360×640`, and `768×1024`.

---

## 11. Reduced Motion (`prefers-reduced-motion: reduce`)

- Freeze idle floating/bobbing props at their base rotation and stop Canvas 2D particle loops.
- Swap slides instantaneously without wipe/sweep/parallax and skip opening zoom delays.
- Respect `MotionConfig reducedMotion="user"` and disable automatic GSAP pinning.

---

## 12. Acceptance Checklist

- [ ] Subject cutout cleanly overlaps the giant vertical-fade wordmark behind them; Caveat Brush script writes left-to-right and lanyard drops in then sways continuously.
- [ ] Wheel/swipe/ArrowDown/click 'portfolio' clears hero chrome and glides smoothly into the centred laptop case stage, flashing into Case 01 with only one video playing.
- [ ] Punched paper ticket card drops in with 4 corner holes and dotted rows; prev/next/screen-click switch cases cleanly; 'my studio' or prev on Case 01 returns smoothly to hero.
- [ ] Mobile <=820px renders crisp .m-only wordmark/script/badge above the portrait and stacks Ticket -> Description -> Laptop cleanly with zero page scrolling.
- [ ] `audit_motion_performance` returns **0 errors** and **score >= 95 (Grade A+)**.
- [ ] All Nano Banana 3 assets in `nanobanana3-manifest.json` are saved cleanly inside `public/assets/` and stay `<= 500KB`.
