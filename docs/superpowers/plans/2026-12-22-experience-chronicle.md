# Pengalaman Kerja Career Chronicle — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah section Pengalaman Kerja menjadi career chronicle sinematik dengan lembar jurnal per babak dan pita film linimasa, tanpa mengubah fakta.

**Architecture:** Pertahankan state `activeIdx` dan seluruh navigasi yang ada (tab milestone, prev/next). Restyle babak aktif menjadi lembar jurnal editorial dengan nomor babak besar, meta baris, dan transisi compositor-only. Ruler scrubber dipertahankan dengan tick aktif yang lebih informatif.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Vitest + Testing Library, Playwright (playwright-core --no-save), MotionCraft MCP.

## Global Constraints

- Section ID `experience`, offset nav `-84`, urutan section di `page.tsx` tidak berubah.
- Tipe `ExperienceItem` dan data `EXPERIENCES` tidak diubah.
- `ExperienceSection` tetap tanpa props.
- Tanpa dependensi baru.
- Copy Indonesia konsultatif; fakta (peran, perusahaan, periode, highlight, stack, tautan) tidak berubah.
- Palet token: #07110F, #0E1C18, #F1EEE5, #C8F169, #7DD3FC, #FF8A72.
- Tidak ada autoplay, scroll hijack, atau horizontal overflow.
- Semua animasi baru compositor-only + guard `prefers-reduced-motion: reduce`.
- Tab milestone keyboard-operable; prev/next berlabel Indonesia.

---

## File Map

- `src/features/experience/ExperienceSection.tsx`: komponen utama yang direstyle.
- `src/features/experience/experience.test.tsx`: test baru untuk kontrak chronicle.
- `src/app/globals.css`: keyframe transisi antar babak (compositor-only, guard reduced motion).
- `src/content/experiences.ts`: tidak diubah.

## Task 1: Kontrak career chronicle

**Files:**
- Create: `src/features/experience/experience.test.tsx`
- Test: `src/features/experience/experience.test.tsx`

**Interfaces:**
- `ExperienceSection` tetap tanpa props.
- Lima babak dapat dipilih via tab (role tab, aria-selected), prev/next, dan keyboard Enter/Space.
- Konten babak aktif (peran, perusahaan, periode, summary, highlight, stack) mengikuti pilihan.
- Babak mandiri tanpa tautan; babak lain hanya menampilkan tautan yang ada di data.
- Ada elemen naratif lead editorial di header section.

- [ ] **Step 1: Tulis test gagal untuk navigasi babak.** Verifikasi tab milestone + prev/next mengubah konten babak aktif.
- [ ] **Step 2: Tulis test gagal untuk lead editorial.** Verifikasi ada lead naratif di header section.
- [ ] **Step 3: Tulis test untuk tautan.** Verifikasi mandiri tanpa tautan; babak lain hanya tautan valid.
- [ ] **Step 4: Jalankan `npm test -- src/features/experience/experience.test.tsx`;** pastikan gagal karena fitur belum ada.

## Task 2: Implementasi lembar jurnal + pita film

**Files:**
- Modify: `src/features/experience/ExperienceSection.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Restyle babak aktif jadi lembar jurnal.** Nomor babak besar, meta baris (periode + mode + lokasi), judul peran/perusahaan, summary, highlight bergaris, stack chip, tautan valid di footer.
- [ ] **Step 2: Tambahkan lead editorial** di header section (sumber: komponen, boleh konstanta lokal).
- [ ] **Step 3: Pita film.** Transisi babak fade/slide compositor-only + guard reduced motion; tick ruler aktif diberi penanda periode yang terbaca; label film-strip halus `aria-hidden` pada plate.
- [ ] **Step 4: Mobile.** Susun vertikal, plate tetap terbaca, tanpa overflow.
- [ ] **Step 5: Jalankan test experience.** Semua lulus; `npm test -- src/features/experience/experience.test.tsx` + `src/features/portfolio-copy.test.tsx`.

## Task 3: Integrasi, motion, dan validasi responsif

**Files:**
- Test: `src/features/experience/experience.test.tsx`, `src/features/portfolio-copy.test.tsx`

- [ ] **Step 1: Jalankan typecheck dan lint.** Perbaiki temuan.
- [ ] **Step 2: Jalankan seluruh test.** `npm test`.
- [ ] **Step 3: Jalankan build produksi.** `npm run build`.
- [ ] **Step 4: Verifikasi browser 320, 390, 768, 1024, 1440, 1920px.** Tanpa overflow horizontal, console error, atau pemotongan label; uji tab + prev/next + keyboard, mandiri tanpa tautan, reduced motion, coarse pointer.
- [ ] **Step 5: Jalankan MotionCraft `audit_ui_copy` dan `audit_motion_performance`.** Catat hasil aktual.
- [ ] **Step 6: Tinjau kontrak.** `#experience`, offset `-84`, tipe domain, dan fakta data tidak berubah.
- [ ] **Step 7: Commit** dengan pesan ringkas; jangan masukkan `.superpowers/` atau file verifikasi sementara.

## Self-Review

- **Cakupan spec:** lembar jurnal + pita film + lead editorial (Task 1-2), mobile + validasi (Task 3).
- **Kesenjangan yang dicek:** tidak mengubah fakta, tidak mengubah tipe domain, tidak menambah dependensi, tidak menyentuh section lain.
- **Konsistensi interface:** `ExperienceSection` tetap tanpa props; state baru lokal komponen.
