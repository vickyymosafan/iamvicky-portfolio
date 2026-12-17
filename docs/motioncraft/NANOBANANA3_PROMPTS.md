# Nano Banana 3 — Gemini Web Asset Prompt Pack (Vicky Mosafan)

> **Model:** `gemini-nano-banana-3`  
> **Preset:** `solar-obsidian`  
> **Workflow:** Copy setiap prompt di bawah ini, jalankan mandiri di **Gemini Web** dengan model **Nano Banana 3**, lalu simpan hasilnya ke path proyek yang sudah ditentukan. Kode proyek otomatis langsung memuat file tersebut tanpa perlu edit kode.

## Ringkasan Slot Aset

| No | Slot | Mode | Rasio | Target Save Path |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Vicky Mosafan Master Hero Keyframe Still (16:10 / Poster & Video Seed) | `cinema-keyframe-16x10` | `16:9` (2K) | `public/assets/img/background.webp` |

---

## 1. Vicky Mosafan Master Hero Keyframe Still (16:10 / Poster & Video Seed) (`hero-keyframe`)

- **Target Save Path:** `public/assets/img/background.webp`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Aspect Ratio 16:9 (crop cleanly to 1586x992 WebP q=90 for poster/still). Reuse this exact image as the reference input frame for Veo / Seedance image-to-video looping chapter clips (H.264 1920x1080 24fps yuv420p, ping-pong one-way moves).
- **Performance Tip:** Save hero still as background.webp (<=120KB) and encode looping chapter clips as H.264 yuv420p -movflags +faststart without audio so chapter crossfades start instantly.

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | CINEMA-KEYFRAME-16X10 | 16:9 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Solar Obsidian" (dark mood).
Subject: Architectural precision workstation and profile silhouette inside chamfered hairline frame.
Purpose on Page: Primary 16:10 nocturnal architectural still used as stage backdrop fallback, Chapter 1 video poster, and exact visual reference frame for generating looping chapter videos (background.mp4 + 5 chapter loops)..
Material & Surface Language: Matte graphite carbon, brushed warm copper, smoked amber glass, knurled titanium..
Lighting & Optics: Dramatic low-angle amber rim light from bottom-left paired with soft cool charcoal fill.
Color Harmony Tokens: Primary surface oklch(0.14 0.01 45), primary accent oklch(0.74 0.17 58), secondary accent oklch(0.62 0.16 38), rim highlight oklch(0.86 0.12 65 / 0.32).
Output Requirement: Photorealistic architectural dusk/nocturnal wide establishing frame (16:9 / 16:10, 2K) with dead-centred monolithic focal subject, deep navy night sky above (leaving clean dark breathing room in the upper-left and left rail for 10px tracked navigation typography), calm reflective water foreground (dark enough at bottom third for crisp white uppercase display headline and hairline dock), and warm interior architectural illumination. Zero people, zero text, zero UI overlays.
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

---

## Setelah Semua File Disimpan
Jalankan tool MCP `audit_motion_performance` pada folder proyek untuk memverifikasi seluruh file sudah lengkap dan berada di bawah batas ukuran `500KB` agar website tetap 60fps tanpa lag.
