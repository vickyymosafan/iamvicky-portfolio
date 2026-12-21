# Nano Banana 3 — Gemini Web Asset Prompt Pack (Vicky Mosafan)

> **Model:** `gemini-nano-banana-3`  
> **Preset:** `emerald-studio-zine`  
> **Workflow:** Copy setiap prompt di bawah ini, jalankan mandiri di **Gemini Web** dengan model **Nano Banana 3**, lalu simpan hasilnya ke path proyek yang sudah ditentukan. Kode proyek otomatis langsung memuat file tersebut tanpa perlu edit kode.

## Ringkasan Slot Aset

| No | Slot | Mode | Rasio | Target Save Path |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Vicky Mosafan Hero Studio Plate (3:2 Opaque Portrait Backdrop) | `layered-studio-pair` | `4:3` (2K) | `public/assets/studio-plate.png` |
| 2 | Vicky Mosafan Pixel-Aligned Subject Cutout (Transparent PNG) | `transparent-png` | `4:3` (2K) | `public/assets/studio-cutout.png` |
| 3 | Vicky Mosafan Centred Silver Laptop Case Plate (3:2 Opaque) | `layered-studio-pair` | `4:3` (2K) | `public/assets/case-plate.png` |
| 4 | Vicky Mosafan Hanging Lanyard ID Sleeve (Transparent PNG) | `transparent-png` | `3:4` (2K) | `public/assets/lanyard-badge.png` |

---

## 1. Vicky Mosafan Hero Studio Plate (3:2 Opaque Portrait Backdrop) (`studio-plate`)

- **Target Save Path:** `public/assets/studio-plate.png`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Aspect Ratio 4:3 (3:2 crop 2048x1360), 2K resolution. Generate studio-plate first, then extract the pixel-aligned transparent subject cutout (studio-cutout.png) and matching centred laptop plate (case-plate.png).
- **Performance Tip:** Export plates as WebP (w=2048, q=85, <=380KB) and cutout/lanyard as transparent PNG/WebP (<=420KB). Keep the camera-dive clip H.264 1280x720 24fps without audio so Blob preload completes fast.

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | LAYERED-STUDIO-PAIR | 4:3 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Emerald Studio Zine" (editorial-hybrid mood).
Subject: Native Android music product interface with a modular audio system object, crisp white studio desk corner bottom-left, zero text or logos.
Purpose on Page: Full 3:2 editorial studio hero photograph (2048x1360) with the subject centred holding an open silver laptop, leaving clean deep-emerald wall space across the top third for the giant SVG wordmark behind them..
Material & Surface Language: Matte studio cyclorama emerald, brushed anodized silver aluminum, heavy uncoated white ticket cardstock, clear vinyl lanyard sleeve..
Lighting & Optics: Editorial fashion-studio green cyclorama lighting with crisp rim light on leather/metal surfaces and clean specular glass sheen across the laptop bezel.
Color Harmony Tokens: Primary surface #0b2f20, primary accent #cfeee0, secondary accent #0d0f0e, rim highlight rgba(255, 255, 255, 0.28).
Output Requirement: Editorial fashion-studio 3:2 photograph (2048x1360) lit on a deep emerald-green cyclorama backdrop with crisp rim lighting, zero brand logos, zero text. Leave clean uniform wall space across the upper third so a giant vertical-fade SVG wordmark composites seamlessly BEHIND a pixel-aligned transparent subject cutout, and keep the handheld silver laptop clean so a start-to-end AI camera-dive video (Kling / Veo) can bridge directly into the centred square-to-camera case plate. Additional direction: 3:2 emerald cyclorama designer portrait holding open silver laptop + pixel-aligned subject cutout + matching square-on laptop plate + transparent lanyard.
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

## 2. Vicky Mosafan Pixel-Aligned Subject Cutout (Transparent PNG) (`studio-cutout`)

- **Target Save Path:** `public/assets/studio-cutout.png`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Transparent Background mode, 2K resolution.
- **Performance Tip:** Save directly to target path; keep file size <= 500KB.

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | TRANSPARENT-PNG | 4:3 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Emerald Studio Zine" (editorial-hybrid mood).
Subject: Exact subject cutout isolated on 100% transparent alpha matching studio-plate framing for Vicky Mosafan, ultra-clean hair edges, zero background halo.
Purpose on Page: Exact pixel-aligned transparent cutout of the portrait subject ONLY from studio-plate so their head cleanly overlaps the giant SVG wordmark behind them (and populates the lanyard ID badge portrait)..
Material & Surface Language: Matte studio cyclorama emerald, brushed anodized silver aluminum, heavy uncoated white ticket cardstock, clear vinyl lanyard sleeve..
Lighting & Optics: Editorial fashion-studio green cyclorama lighting with crisp rim light on leather/metal surfaces and clean specular glass sheen across the laptop bezel.
Color Harmony Tokens: Primary surface #0b2f20, primary accent #cfeee0, secondary accent #0d0f0e, rim highlight rgba(255, 255, 255, 0.28).
Output Requirement: High-craft isolated visual asset rendered on a pure 100% transparent background (alpha PNG), crisp silhouette, centered framing with clean breathing room. Additional direction: 3:2 emerald cyclorama designer portrait holding open silver laptop + pixel-aligned subject cutout + matching square-on laptop plate + transparent lanyard.
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

## 3. Vicky Mosafan Centred Silver Laptop Case Plate (3:2 Opaque) (`case-plate`)

- **Target Save Path:** `public/assets/case-plate.png`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Aspect Ratio 4:3 (3:2 crop 2048x1360), 2K resolution. Generate studio-plate first, then extract the pixel-aligned transparent subject cutout (studio-cutout.png) and matching centred laptop plate (case-plate.png).
- **Performance Tip:** Export plates as WebP (w=2048, q=85, <=380KB) and cutout/lanyard as transparent PNG/WebP (<=420KB). Keep the camera-dive clip H.264 1280x720 24fps without audio so Blob preload completes fast.

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | LAYERED-STUDIO-PAIR | 4:3 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Emerald Studio Zine" (editorial-hybrid mood).
Subject: Unbranded brushed silver aluminum open laptop dead-centre and completely square to camera with a flat pure black display bezel, studio lighting on deep emerald top fading to mint bottom gradient, zero logos or text.
Purpose on Page: Exact destination keyframe of the camera dive: the same unbranded silver aluminum laptop dead-centre and square to camera with a solid black screen against an emerald-to-mint studio gradient (#1b4a34 -> #9fd8bf), no person..
Material & Surface Language: Matte studio cyclorama emerald, brushed anodized silver aluminum, heavy uncoated white ticket cardstock, clear vinyl lanyard sleeve..
Lighting & Optics: Editorial fashion-studio green cyclorama lighting with crisp rim light on leather/metal surfaces and clean specular glass sheen across the laptop bezel.
Color Harmony Tokens: Primary surface #0b2f20, primary accent #cfeee0, secondary accent #0d0f0e, rim highlight rgba(255, 255, 255, 0.28).
Output Requirement: Editorial fashion-studio 3:2 photograph (2048x1360) lit on a deep emerald-green cyclorama backdrop with crisp rim lighting, zero brand logos, zero text. Leave clean uniform wall space across the upper third so a giant vertical-fade SVG wordmark composites seamlessly BEHIND a pixel-aligned transparent subject cutout, and keep the handheld silver laptop clean so a start-to-end AI camera-dive video (Kling / Veo) can bridge directly into the centred square-to-camera case plate. Additional direction: 3:2 emerald cyclorama designer portrait holding open silver laptop + pixel-aligned subject cutout + matching square-on laptop plate + transparent lanyard.
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

## 4. Vicky Mosafan Hanging Lanyard ID Sleeve (Transparent PNG) (`lanyard-badge`)

- **Target Save Path:** `public/assets/lanyard-badge.png`
- **Gemini Web Hint:** Gemini Web -> Select Nano Banana 3 -> Transparent Background mode, 2K resolution.
- **Performance Tip:** Save directly to target path; keep file size <= 500KB.

### Prompt Siap Copy-Paste ke Gemini Web (Nano Banana 3)

```text
[Nano Banana 3 | TRANSPARENT-PNG | 3:4 | 2K]
Brand & Visual World: Vicky Mosafan styled in "Emerald Studio Zine" (editorial-hybrid mood).
Subject: Studio photograph of a crisp white woven lanyard strap hanging vertically straight down from top edge with a metallic silver swivel clip holding an empty clear plastic vertical ID badge sleeve with a blank white card inside, pure 100% transparent background.
Purpose on Page: Top-right hanging lanyard (white strap, silver swivel clip, clear plastic ID sleeve holding a blank white card) layered beneath the live HTML DESIGNER CARD typography..
Material & Surface Language: Matte studio cyclorama emerald, brushed anodized silver aluminum, heavy uncoated white ticket cardstock, clear vinyl lanyard sleeve..
Lighting & Optics: Editorial fashion-studio green cyclorama lighting with crisp rim light on leather/metal surfaces and clean specular glass sheen across the laptop bezel.
Color Harmony Tokens: Primary surface #0b2f20, primary accent #cfeee0, secondary accent #0d0f0e, rim highlight rgba(255, 255, 255, 0.28).
Output Requirement: High-craft isolated visual asset rendered on a pure 100% transparent background (alpha PNG), crisp silhouette, centered framing with clean breathing room. Additional direction: 3:2 emerald cyclorama designer portrait holding open silver laptop + pixel-aligned subject cutout + matching square-on laptop plate + transparent lanyard.
Strict Negative Constraints: no generic purple-blue AI slop gradients; no visible grid lines, borders, labels, text captions, or dividers on cutout sheets; no stock vector clip-art look, watermarks, UI chrome, or cropped edges; no muddy low-contrast shadows when transparent cutout is requested.
```

---

## Setelah Semua File Disimpan
Jalankan tool MCP `audit_motion_performance` pada folder proyek untuk memverifikasi seluruh file sudah lengkap dan berada di bawah batas ukuran `500KB` agar website tetap 60fps tanpa lag.
