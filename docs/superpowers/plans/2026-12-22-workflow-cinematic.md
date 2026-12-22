# Workflow AI Sinematik — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah section Workflow AI menjadi narasi sinematik dengan topology panggung utama dan evidence timeline per tahap, tanpa mengubah fakta, kontrak, atau aksesibilitas yang sudah ada.

**Architecture:** Pertahankan seluruh mesin canvas bezier dan state yang sudah ada (`topology`, `selectedIdx`, `paused`, `positions`). Tambahkan lapisan atmosphere CSS dan panel evidence timeline di dalam inspector yang di-render dari data stage yang sudah tersedia. Mobile tetap pipeline vertikal, timeline berpindah ke dalam kartu aktif.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Vitest + Testing Library, Playwright (playwright-core --no-save), MotionCraft MCP.

## Global Constraints

- Section ID `workflow`, offset nav `-84`, urutan section di `page.tsx` tidak berubah.
- Tipe `AiWorkflowStage` dan data `AI_WORKFLOW_STAGES` tidak diubah kecuali perapian copy tanpa mengubah fakta.
- `HOME_COPY.workflow.stages` tetap sumber judul lokal.
- Tanpa dependensi baru; canvas DPR ≤ 1.5, offscreen-paused, packet berhenti saat reduced motion.
- Node tetap keyboard-operable; pause/putar dan reset tetap berlabel Indonesia.
- Copy Indonesia konsultatif; istilah teknis tetap resmi; jangan mengarang angka, status, atau bukti.
- Palet token: #07110F, #0E1C18, #F1EEE5, #C8F169, #7DD3FC, #FF8A72.
- Tidak ada autoplay tahap, scroll hijack, atau horizontal overflow.
- Semua animasi baru compositor-only + guard `prefers-reduced-motion: reduce`.

---

## File Map

- `src/features/workflow/AiWorkflowSection.tsx`: komponen utama yang dirombak (atmosphere, timeline, narasi header).
- `src/features/workflow/workflow.test.tsx`: test baru untuk kontrak timeline, preset naratif, dan aksesibilitas.
- `src/features/workflow/index.ts`: tidak berubah kecuali ekspor baru dibutuhkan.
- `src/app/globals.css`: keyframe/utility atmosphere baru (vignette, grain, scanline) dengan guard reduced motion.
- `src/content/workflow.ts`: hanya perapian copy; fakta tidak berubah.
- `src/content/home.ts`: lead editorial baru di `HOME_COPY.workflow` bila diperlukan.

## Task 1: Kontrak evidence timeline dan narasi preset

**Files:**
- Create: `src/features/workflow/workflow.test.tsx`
- Test: `src/features/workflow/workflow.test.tsx`

**Interfaces:**
- `AiWorkflowSection` tetap tanpa props.
- Tiga preset topology tetap dapat dipilih; label tombol tetap `CRAFTRIG DAG`, `HYBRID RAG`, `ERP OUTBOX`.
- Setiap preset memiliki narasi satu kalimat Indonesia yang tampil di header stage.
- Panel inspector menampilkan evidence timeline dengan 3-5 momen berlabel tahap aktif.
- Tab `Log proses` dan artefak tetap ada dengan label yang sama.

- [ ] **Step 1: Tulis test gagal untuk timeline.** Verifikasi inspector menampilkan timeline dengan momen Masuk / Proses / Terverifikasi (atau label setara) dan konten mengikuti tahap aktif saat node dipilih.
- [ ] **Step 2: Jalankan `npm test -- src/features/workflow/workflow.test.tsx`;** pastikan gagal karena timeline belum ada.
- [ ] **Step 3: Tulis test gagal untuk narasi preset.** Verifikasi setiap preset menampilkan narasi berbeda di header stage saat dipilih.
- [ ] **Step 4: Tulis test untuk bukti mentah.** Verifikasi tab `Log proses` dan artefak tetap dapat dibuka dan menampilkan konten tahap aktif.

## Task 2: Implementasi timeline, atmosphere, dan narasi

**Files:**
- Modify: `src/features/workflow/AiWorkflowSection.tsx`
- Modify: `src/app/globals.css`
- Modify only if needed: `src/content/home.ts`, `src/content/workflow.ts`

- [ ] **Step 1: Bangun evidence timeline di inspector.** Render 3-5 momen vertikal (titik + label + isi) dari `readableFlow`, `tools`, dan `statusLine`; jadikan mode default, log/artefak sebagai mode bukti mentah.
- [ ] **Step 2: Tambahkan narasi preset.** Petakan `TopologyId` ke satu kalimat naratif Indonesia di header stage; sumber data boleh di komponen.
- [ ] **Step 3: Tambahkan atmosphere stage.** Vignette, grain, scanline samar via CSS `aria-hidden`; keyframe baru compositor-only dengan guard reduced motion.
- [ ] **Step 4: Perkuat state node aktif.** Edge terhubung menyala (sudah ada di canvas), node non-aktif meredup via kelas, inspector reveal singkat saat tahap berganti.
- [ ] **Step 5: Mobile.** Timeline tampil di dalam kartu tahap aktif pada pipeline vertikal; pastikan tidak ada overflow horizontal.
- [ ] **Step 6: Jalankan test workflow.** `npm test -- src/features/workflow/workflow.test.tsx` dan `src/features/portfolio-copy.test.tsx`; semua lulus.

## Task 3: Integrasi, motion, dan validasi responsif

**Files:**
- Test: `src/features/workflow/workflow.test.tsx`, `src/features/portfolio-copy.test.tsx`
- Modify only if needed: `src/app/globals.css`

- [ ] **Step 1: Jalankan typecheck dan lint.** `npm run typecheck` lalu `npm run lint`; perbaiki temuan.
- [ ] **Step 2: Jalankan seluruh test.** `npm test`.
- [ ] **Step 3: Jalankan build produksi.** `npm run build`.
- [ ] **Step 4: Verifikasi browser 320, 390, 768, 1024, 1440, 1920px.** Tanpa overflow horizontal, console error, atau pemotongan label; uji pilih preset, pilih node via klik dan keyboard, buka log/artefak, pause/putar, reset layout, reduced motion, coarse pointer.
- [ ] **Step 5: Jalankan MotionCraft `audit_ui_copy` dan `audit_motion_performance`.** Catat hasil aktual; jangan klaim lolos tanpa bukti.
- [ ] **Step 6: Tinjau kontrak.** `#workflow`, offset `-84`, urutan section, tipe domain, dan fakta data tidak berubah.
- [ ] **Step 7: Commit** dengan pesan ringkas; jangan masukkan `.superpowers/` atau file verifikasi sementara.

## Self-Review

- **Cakupan spec:** topology naratif (Task 1-2), timeline bukti (Task 1-2), atmosfer + node aktif (Task 2), mobile (Task 2), validasi + audit (Task 3).
- **Kesenjangan yang dicegah:** tidak mengarang bukti/angka, tidak mengubah tipe domain, tidak menambah dependensi, tidak menyentuh section lain.
- **Konsistensi interface:** `AiWorkflowSection` tetap tanpa props; semua state baru lokal komponen.
