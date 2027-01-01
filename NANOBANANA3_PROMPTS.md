# Nano Banana 3 — Gemini Web Asset Prompt Pack (Vicky Mosafan)

> **Model:** `gemini-nano-banana-3`  
> **Preset:** `emerald-studio-zine`  
> **Workflow:** Copy setiap prompt di bawah ini, jalankan mandiri di **Gemini Web** dengan model **Nano Banana 3**, lalu simpan hasilnya ke path proyek yang sudah ditentukan. Kode proyek otomatis langsung memuat file tersebut tanpa perlu edit kode.

## Ringkasan Slot Aset

| No | Slot | Mode | Rasio | Target Save Path |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Preloader portal stage (16:9) | `portal-hero-panorama` | `16:9` (2K) | `public/assets/preloader-portal-plate.png` |
| 2 | Hero realistic glass monolith plate (16:9) | `stage-plate-16x9` | `16:9` (2K) | `public/assets/hero-portal-plate.png` |

---

## 1. Preloader portal stage (16:9) (`preloader-portal`)

- **Target Save Path:** `public/assets/preloader-portal-plate.png`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Aspect Ratio 16:9, 2K resolution (serene golden-hour architectural panorama).
- **Performance Tip:** Export as WebP (w=1600, q=85, <=340KB) so clip-path aperture expansion runs locked at 60fps.

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | PORTAL-HERO-PANORAMA | 16:9 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Emerald Studio Zine" (editorial-hybrid mood).
Subject: tall glowing emerald glass portal aperture standing in a dark wet studio floor, volumetric god rays, drifting dust particles, shallow depth of field, reflections on wet floor, cinematic emerald grade.
Purpose on Page: Full-screen preloader visual before the hero: a glowing emerald portal aperture in a dark studio with volumetric light and drifting particles..
Material & Surface Language: Matte studio cyclorama emerald, brushed anodized silver aluminum, heavy uncoated white ticket cardstock, clear vinyl lanyard sleeve..
Lighting & Optics: Editorial fashion-studio green cyclorama lighting with crisp rim light on leather/metal surfaces and clean specular glass sheen across the laptop bezel.
Color Harmony Tokens: Primary surface #0b2f20, primary accent #cfeee0, secondary accent #0d0f0e, rim highlight rgba(255, 255, 255, 0.28).
Output Requirement: Full-bleed 16:9 golden-hour architectural or destination panorama composed cleanly around a central horizon focal point so it looks magnetic both framed inside a 26%-inset arched keyhole aperture and expanded to 100% full-viewport cinema. Zero text, zero UI overlays. Additional direction: Photorealistic cinematic product photography, PBR materials, subsurface glass, brushed anodized aluminum, soft area-light shadows, wet floor reflections, volumetric god rays, drifting dust and fine rain particles, shallow depth of field, ACES filmic colour grade, emerald #07110F/#0b2f20 studio palette with lime #c8f169 and sky #7dd3fc accents, no text, no logos..
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

## 2. Hero realistic glass monolith plate (16:9) (`hero-realistic-monolith`)

- **Target Save Path:** `public/assets/hero-portal-plate.png`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Aspect Ratio 16:9, 2K resolution (opaque atmospheric stage plate).
- **Performance Tip:** Export as WebP (w=1920, q=85) to keep under 350KB for instant pre-decode via img.decode().

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | STAGE-PLATE-16X9 | 16:9 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Emerald Studio Zine" (editorial-hybrid mood).
Subject: photorealistic translucent emerald glass laptop monolith with orbiting brushed-aluminum lens iris ring on a dark wet emerald studio floor, soft area light shadows, crisp reflections, volumetric light rays, floating dust particles, shallow depth of field, ACES cinematic grade.
Purpose on Page: Hero stage plate: realistic translucent emerald glass laptop monolith with orbiting lens-iris ring, soft shadows, reflections, volumetric light, dust particles, shallow depth of field..
Material & Surface Language: Matte studio cyclorama emerald, brushed anodized silver aluminum, heavy uncoated white ticket cardstock, clear vinyl lanyard sleeve..
Lighting & Optics: Editorial fashion-studio green cyclorama lighting with crisp rim light on leather/metal surfaces and clean specular glass sheen across the laptop bezel.
Color Harmony Tokens: Primary surface #0b2f20, primary accent #cfeee0, secondary accent #0d0f0e, rim highlight rgba(255, 255, 255, 0.28).
Output Requirement: Full-bleed 16:9 widescreen theatrical backdrop plate (2688x1520 / 2K 16:9). Reserve the bottom 15% as a clean, level architectural timber/stone counter surface, and keep the central horizon calm and unobstructed so a separately layered hero object and editorial typography sit cleanly over it. Additional direction: Photorealistic cinematic product photography, PBR materials, subsurface glass, brushed anodized aluminum, soft area-light shadows, wet floor reflections, volumetric god rays, drifting dust and fine rain particles, shallow depth of field, ACES filmic colour grade, emerald #07110F/#0b2f20 studio palette with lime #c8f169 and sky #7dd3fc accents, no text, no logos..
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

---

---

## 3. Workflow stage 03 — design & motion diorama (`wf-06-design`)

- **Target Save Path:** `public/assets/wf-06-design.webp` (1152x864, WebP, <= 500KB)
- **Gemini Web Hint:** Gemini Web -> `/u/1` (Plus) -> Nano Banana 3 -> minta eksplisit rasio 4:3 landscape, latar putih seamless (selaras dengan `wf-01..05`).
- **Prompt inti:** studio 3D product render diorama design-and-motion: chassis dark teal-green `#0b1f1a`-`#12261f`, panel akrilik transparan berisi wireframe UI abstrak tanpa teks, pita motion-path dan kurva easing lime `#c8f169`, beam sky `#7dd3fc`, partikel cahaya naik, ring konsentris transparan, clamp krem `#e8e6da`; kamera 3/4 dari atas, objek ~65% frame, margin luas, studio lighting lembut, negative: teks, logo, UI chrome, latar gelap.
- **Catatan:** hasil Gemini (JPEG 2304x1728) di-resize ke 1152x864 lalu dikonversi ke WebP q86 sebelum disimpan.

## Setelah Semua File Disimpan
Jalankan tool MCP `audit_motion_performance` pada folder proyek untuk memverifikasi seluruh file sudah lengkap dan berada di bawah batas ukuran `500KB` agar website tetap 60fps tanpa lag.
