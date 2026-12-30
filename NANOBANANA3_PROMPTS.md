# Nano Banana 3 — Gemini Web Asset Prompt Pack (Vicky Mosafan)

> **Model:** `gemini-nano-banana-3`  
> **Preset:** `emerald-studio-zine`  
> **Workflow:** Copy setiap prompt di bawah ini, jalankan mandiri di **Gemini Web** dengan model **Nano Banana 3**, lalu simpan hasilnya ke path proyek yang sudah ditentukan. Kode proyek otomatis langsung memuat file tersebut tanpa perlu edit kode.

## Ringkasan Slot Aset

| No | Slot | Mode | Rasio | Target Save Path |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Hero 3D glass monolith (16:9 plate) | `stage-plate-16x9` | `16:9` (2K) | `public/assets/hero-nb3-plate.webp` |

---

## 1. Hero 3D glass monolith (16:9 plate) (`hero-3d-monolith`)

- **Target Save Path:** `public/assets/hero-nb3-plate.webp`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Aspect Ratio 16:9, 2K resolution (opaque atmospheric stage plate).
- **Performance Tip:** Export as WebP (w=1920, q=85) to keep under 350KB for instant pre-decode via img.decode().

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | STAGE-PLATE-16X9 | 16:9 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Emerald Studio Zine" (editorial-hybrid mood).
Subject: translucent emerald glass laptop monolith with orbiting lens-iris ring, emerald studio cyclorama, rim light, cinematic product photography.
Purpose on Page: Nano Banana 3 emerald studio stage plate for Act 01 hero — the plate itself is the monolith centerpiece (no separate WebGL model)..
Material & Surface Language: Matte studio cyclorama emerald, brushed anodized silver aluminum, heavy uncoated white ticket cardstock, clear vinyl lanyard sleeve..
Lighting & Optics: Editorial fashion-studio green cyclorama lighting with crisp rim light on leather/metal surfaces and clean specular glass sheen across the laptop bezel.
Color Harmony Tokens: Primary surface #0b2f20, primary accent #cfeee0, secondary accent #0d0f0e, rim highlight rgba(255, 255, 255, 0.28).
Output Requirement: Full-bleed 16:9 widescreen theatrical backdrop plate (2688x1520 / 2K 16:9). Reserve the bottom 15% as a clean, level architectural timber/stone counter surface, and keep the central horizon calm and unobstructed so a separately layered hero object and editorial typography sit cleanly over it. Additional direction: hero 3D centerpiece only: a single translucent emerald-glass laptop monolith floating with an orbiting lens-iris ring and stacked UI tiles, matching #07110F / #C8F169 / #7DD3FC / #FF8A72, no text, no logos.
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

---

## Setelah Semua File Disimpan
Jalankan tool MCP `audit_motion_performance` pada folder proyek untuk memverifikasi seluruh file sudah lengkap dan berada di bawah batas ukuran `500KB` agar website tetap 60fps tanpa lag.
