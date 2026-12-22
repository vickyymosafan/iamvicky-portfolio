# Kompetensi, Riset, dan Kredensial: Evidence Gallery — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah bento kompetensi/riset/kredensial menjadi galeri bukti sinematik, dengan seal issuer generatif pada kartu kredensial, tanpa mengubah fakta atau tautan.

**Architecture:** Pertahankan semua filter dan state yang ada (`SkillFilterPanel`, `CertificationFilterPanel`) serta struktur bento `StackAndCredentialsSection`. Tambahkan komponen seal SVG murni (`IssuerSeal.tsx`) yang dipetakan dari nama issuer, lalu restyle kartu dan panel. Semua data tetap dari `credentials.ts`.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Vitest + Testing Library, Playwright (playwright-core --no-save), MotionCraft MCP.

## Global Constraints

- Section ID `stack`, offset nav `-84`, urutan section di `page.tsx` tidak berubah.
- Tipe domain (`CertificationItem`, `SkillGroup`, `PublicationItem`, `HonorAwardItem`, `EducationItem`, `LeadershipItem`) tidak diubah.
- Data `credentials.ts` tidak diubah kecuali perapian copy tanpa mengubah fakta.
- `StackAndCredentialsSection`, `SkillFilterPanel`, `CertificationFilterPanel` tetap tanpa props.
- Tanpa dependensi baru; seal dibuat SVG/CSS di repo.
- Seal issuer `aria-hidden`; issuer tetap terbaca sebagai teks.
- Copy Indonesia konsultatif; palet token #07110F/#0E1C18/#F1EEE5/#C8F169/#7DD3FC/#FF8A72.
- Tidak ada autoplay, scroll hijack, horizontal overflow.
- Semua animasi baru compositor-only + guard `prefers-reduced-motion: reduce`.
- Filter tetap keyboard-operable; kartu kredensial tetap `<a>` fokus-dapat.

---

## File Map

- `src/features/stack-credentials/IssuerSeal.tsx`: komponen baru, seal SVG abstrak per issuer (aria-hidden).
- `src/features/stack-credentials/IssuerSeal.test.tsx`: test pemetaan issuer -> seal dan aria-hidden.
- `src/features/stack-credentials/stack-credentials.test.tsx`: test kontrak galeri (lead, seal di kartu, fakta tidak berubah).
- `src/features/stack-credentials/CertificationFilterPanel.tsx`: restyle kartu kredensial + seal.
- `src/features/stack-credentials/SkillFilterPanel.tsx`: restyle dinding galeri.
- `src/features/stack-credentials/StackAndCredentialsSection.tsx`: lead editorial + restyle publikasi/HAKI/pendidikan/leadership.
- `src/app/globals.css`: keyframe reveal galeri bila perlu (compositor-only, guard reduced motion).
- `src/content/credentials.ts`: tidak diubah kecuali perapian copy.

## Seal mapping (keputusan desain, jangan diubah tanpa alasan)

Setiap seal adalah komposisi geometris abstrak (bukan logo resmi), dibedakan bentuk + aksen palet:

| Issuer | Bentuk seal | Aksen |
|---|---|---|
| Google | cincin ganda dengan irisan 6 juring | `#7DD3FC` |
| CODEPOLITAN | braket sudut (`< >`) dalam heksagon | `#C8F169` |
| ASEAN Foundation | 3 lengkung konsentris + titik tengah | `#FF8A72` |
| Dicoding Indonesia | belah ketupat bertumpuk | `#C8F169` |
| Great Learning | segitiga terbalik bertingkat | `#7DD3FC` |
| fallback | segi enam dengan monogram inisial | `#F1EEE5` |

Seal menerima `issuer: string`, ukuran default 40px, `aria-hidden="true"`, `focusable="false"`, dan memakai `currentColor`/token bila memungkinkan.

## Task 1: Kontrak galeri dan seal

**Files:**
- Create: `src/features/stack-credentials/IssuerSeal.test.tsx`
- Create: `src/features/stack-credentials/stack-credentials.test.tsx`
- Test: keduanya

**Interfaces:**
- `IssuerSeal({ issuer, className? })` -> `<svg aria-hidden="true" focusable="false">`.
- `StackAndCredentialsSection` tanpa props; lead editorial `<p aria-label="Lead galeri">`.
- Setiap kartu kredensial (anchor ke `cert.href`) memuat seal dan teks issuer.

- [ ] **Step 1: Tulis test gagal `IssuerSeal`.** Render untuk tiap issuer di data + fallback; verifikasi svg ada, `aria-hidden="true"`, `focusable="false"`, dan seal berbeda antar issuer (mis. `data-seal` berbeda).
- [ ] **Step 2: Jalankan `npm test -- src/features/stack-credentials/IssuerSeal.test.tsx`;** pastikan gagal karena komponen belum ada.
- [ ] **Step 3: Tulis test gagal galeri.** Verifikasi `p[aria-label="Lead galeri"]` ada; setiap anchor kartu kredensial di halaman awal memuat `svg[aria-hidden="true"]` dan issuer sebagai teks; filter kategori tetap mengubah jumlah kartu; hitungan `Menampilkan X dari Y kredensial` konsisten.
- [ ] **Step 4: Jalankan `npm test -- src/features/stack-credentials/stack-credentials.test.tsx`;** pastikan gagal karena lead dan seal belum ada.

## Task 2: Implementasi seal dan galeri

**Files:**
- Create: `src/features/stack-credentials/IssuerSeal.tsx`
- Modify: `src/features/stack-credentials/CertificationFilterPanel.tsx`
- Modify: `src/features/stack-credentials/SkillFilterPanel.tsx`
- Modify: `src/features/stack-credentials/StackAndCredentialsSection.tsx`
- Modify: `src/app/globals.css` (hanya bila perlu)

- [ ] **Step 1: Buat `IssuerSeal.tsx`** sesuai tabel mapping; abstrak, tanpa logo resmi, `aria-hidden`.
- [ ] **Step 2: Restyle kartu kredensial.** Seal di pojok, nomor urut, judul, issuer teks, tanggal + ID, CTA verifikasi; tetap `<a>` fokus-dapat dengan `hover/focus-visible` state.
- [ ] **Step 3: Restyle dinding galeri kompetensi.** Panel per kelompok dengan nomor besar dan chip tools; pertahankan spotlight rAF dan filter.
- [ ] **Step 4: Restyle publikasi, HAKI, pendidikan, leadership** dan tambahkan `<p aria-label="Lead galeri">` di header; seal DJKI abstrak pada kartu HAKI.
- [ ] **Step 5: Motion.** Reveal galeri singkat compositor-only dengan guard reduced motion; tanpa autoplay.
- [ ] **Step 6: Mobile.** Seal tidak menabrak teks di 320px; grid susun vertikal tanpa overflow.
- [ ] **Step 7: Jalankan test.** `npm test -- src/features/stack-credentials` + `src/features/portfolio-copy.test.tsx`; semua lulus.

## Task 3: Integrasi, motion, dan validasi responsif

**Files:**
- Test: seluruh suite

- [ ] **Step 1: Jalankan typecheck dan lint.** Perbaiki temuan.
- [ ] **Step 2: Jalankan seluruh test.** `npm test`.
- [ ] **Step 3: Jalankan build produksi.** `npm run build`.
- [ ] **Step 4: Verifikasi browser 320, 390, 768, 1024, 1440, 1920px.** Tanpa overflow/console error; filter kompetensi + sertifikasi, expand/collapse 22, kartu kredensial fokus keyboard dan tautan valid, reduced motion, coarse pointer.
- [ ] **Step 5: Jalankan MotionCraft `audit_ui_copy` dan `audit_motion_performance`.** Catat hasil aktual.
- [ ] **Step 6: Tinjau kontrak.** `#stack`, offset `-84`, tipe domain, dan fakta data tidak berubah.
- [ ] **Step 7: Commit** dengan pesan ringkas; jangan masukkan `.superpowers/` atau file verifikasi sementara.

## Self-Review

- **Cakupan spec:** seal generatif (Task 1-2), galeri kompetensi/riset/HAKI/pendidikan (Task 2), mobile + reduced motion + audit (Task 2-3).
- **Kesenjangan yang dicek:** seal bukan logo resmi/foto sertifikat; tidak ada klaim bukti baru; data dan tipe tidak berubah; tanpa dependensi.
- **Konsistensi interface:** `IssuerSeal` satu-satunya komponen baru; semua panel tetap tanpa props.
