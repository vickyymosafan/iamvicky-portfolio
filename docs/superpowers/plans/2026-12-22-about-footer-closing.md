# Tentang dan Footer: Penutup Sinematik — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menutup halaman dengan epilog Tentang dan kartu penutup Footer yang sinematik, ringan, aksesibel, dan tetap berfungsi penuh.

**Architecture:** Pertahankan komponen dan data yang ada (`PROFILE`, `HOME_COPY`, tombol salin email, magnetic CTA). Restyle `AboutSection` menjadi epilog bernomor dengan tiga pilar bernomor dan tautan internal ber-offset `-84`. Restyle `ContactFooter` menjadi closing card dengan grid tautan sosial dan baris bawah berisi navigasi cepat yang memakai `SmoothScrollLink`.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Vitest + Testing Library, Playwright (playwright-core --no-save), MotionCraft MCP.

## Global Constraints

- Section ID `about` dan `contact` tidak berubah; offset nav `-84` terjaga; urutan section di `page.tsx` tidak berubah.
- `PROFILE` dan `HOME_COPY` tidak diubah kecuali perapian copy tanpa mengubah fakta.
- Tanpa dependensi baru; tanpa aset gambar baru.
- Copy Indonesia konsultatif; palet token #07110F/#0E1C18/#F1EEE5/#C8F169/#7DD3FC/#FF8A72.
- Animasi baru compositor-only + guard `prefers-reduced-motion: reduce`; tidak ada autoplay/scroll hijack/horizontal overflow.
- Tautan hanya yang ada di `PROFILE`; magnetic pull hanya mouse + non-reduced-motion.
- Tombol salin email tetap mengumumkan status via `aria-live`.

---

## File Map

- `src/features/about/AboutSection.tsx`: restyle epilog.
- `src/features/contact/ContactFooter.tsx`: restyle closing card + navigasi cepat.
- `src/features/contact/ContactFooterActions.tsx`: hanya bila label/fokus perlu disesuaikan.
- `src/features/contact/MagneticCtaStage.tsx`: hanya bila markup tombol perlu disesuaikan (perilaku tetap).
- `src/features/about/about.test.tsx`: test baru kontrak epilog.
- `src/features/contact/contact-footer.test.tsx`: test baru kontrak footer.
- `src/app/globals.css`: reveal/atmosphere bila perlu (guard reduced motion).
- `src/content/home.ts`: hanya perapian copy.

## Task 1: Kontrak epilog dan footer

**Files:**
- Create: `src/features/about/about.test.tsx`
- Create: `src/features/contact/contact-footer.test.tsx`

**Interfaces:**
- `AboutSection` tanpa props.
- `ContactFooter` tanpa props.
- Tautan internal memakai href `#...` dan offset `-84` (via `SmoothScrollLink` atau `useSmoothScroll`).
- Tautan eksternal hanya dari `PROFILE`.

- [ ] **Step 1: Tulis test gagal Tentang.** Verifikasi eyebrow/judul/narasi ada; tiga pilar bernomor; meta lokasi dan ketersediaan dari `PROFILE`; tautan ke `#stack`, `#workflow`, dan GitHub.
- [ ] **Step 2: Jalankan `npm test -- src/features/about/about.test.tsx`;** pastikan gagal karena elemen baru belum ada.
- [ ] **Step 3: Tulis test gagal Footer.** Verifikasi mailto, tombol salin email, tautan GitHub/LinkedIn/telepon/CV, `Kembali ke atas`, copyright, dan navigasi cepat ke `#projects`, `#workflow`, `#experience`, `#stack`, `#about`.
- [ ] **Step 4: Jalankan `npm test -- src/features/contact/contact-footer.test.tsx`;** pastikan gagal karena navigasi cepat/label baru belum ada.

## Task 2: Implementasi epilog dan closing card

**Files:**
- Modify: `src/features/about/AboutSection.tsx`
- Modify: `src/features/contact/ContactFooter.tsx`
- Modify only if needed: `src/features/contact/ContactFooterActions.tsx`, `src/features/contact/MagneticCtaStage.tsx`, `src/app/globals.css`, `src/content/home.ts`

- [ ] **Step 1: Restyle Tentang.** Nomor bagian besar, eyebrow, meta lokasi/ketersediaan, tiga pilar bernomor dengan garis atas, tautan `#stack`, `#workflow`, GitHub.
- [ ] **Step 2: Restyle Footer.** Closing card (label, judul, body, tombol mailto), grid tautan sosial, navigasi cepat internal dengan `SmoothScrollLink` offset `-84`, baris bawah identitas/motto/kembali ke atas/copyright.
- [ ] **Step 3: Motion.** Reveal singkat compositor-only dengan guard reduced motion; atmosphere halus `aria-hidden`.
- [ ] **Step 4: Mobile.** 320px tanpa overflow; tombol tidak terpotong; tautan cepat terbaca.
- [ ] **Step 5: Jalankan test.** `npm test -- src/features/about src/features/contact src/features/portfolio-copy.test.tsx`; semua lulus.

## Task 3: Integrasi, motion, dan validasi responsif

**Files:**
- Test: seluruh suite

- [ ] **Step 1: Jalankan typecheck dan lint.** Perbaiki temuan.
- [ ] **Step 2: Jalankan seluruh test.** `npm test`.
- [ ] **Step 3: Jalankan build produksi.** `npm run build`.
- [ ] **Step 4: Verifikasi browser 320, 390, 768, 1024, 1440, 1920px.** Tanpa overflow/console error; klik navigasi cepat dan cek posisi section di 84px; mailto, salin email (clipboard stub), tautan sosial, kembali ke atas; magnetic pull hanya mouse; reduced motion; coarse pointer.
- [ ] **Step 5: Jalankan MotionCraft `audit_ui_copy` dan `audit_motion_performance`.** Catat hasil aktual.
- [ ] **Step 6: Tinjau kontrak.** `#about`, `#contact`, offset `-84`, urutan section, dan fakta `PROFILE` tidak berubah.
- [ ] **Step 7: Commit** dengan pesan ringkas; jangan masukkan `.superpowers/` atau file verifikasi sementara.

## Self-Review

- **Cakupan spec:** epilog (Task 1-2), closing card + navigasi cepat (Task 1-2), mobile/reduced motion/audit (Task 2-3).
- **Kesenjangan yang dicek:** tidak ada tautan karangan, tidak ada fakta berubah, perilaku magnetic/salin tetap, tanpa dependensi.
- **Konsistensi interface:** kedua section tetap tanpa props; state baru lokal komponen.
