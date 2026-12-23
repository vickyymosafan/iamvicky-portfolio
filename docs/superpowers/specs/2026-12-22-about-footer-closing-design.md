# Fase 5 — Tentang dan Footer: Penutup Sinematik

**Status:** disetujui pengguna (lanjut dari Fase 4)
**Tanggal:** 22 Desember 2026
**Cakupan:** bagian `about` (`AboutSection.tsx`) + `contact`/footer (`ContactFooter.tsx`, `ContactFooterActions.tsx`, `MagneticCtaStage.tsx`)

## Tujuan

Menutup halaman dengan dua gerbang yang terasa seperti akhir film: Tentang sebagai epilog singkat yang jujur tentang cara kerja, dan Footer sebagai kartu penutup dengan ajakan kontak yang tegas. Keduanya harus ringan, sinematik, dan tetap berfungsi penuh (mailto, salin email, tautan sosial, unduh CV, kembali ke atas).

## Arah visual dan interaksi

### 1. Tentang sebagai epilog

- Pertahankan struktur dua kolom (judul kiri, narasi kanan) tetapi beri nomor bagian besar di latar, eyebrow, dan satu baris meta (lokasi + ketersediaan dari `PROFILE`).
- Tiga pilar ("Produk yang bisa dipakai", "Sistem yang bisa diuji", "Keputusan yang bisa dijelaskan") menjadi kartu bernomor dengan garis atas, bukan kotak seragam.
- Tautan GitHub tetap dipertahankan; tambahkan tautan ke `#stack` dan `#workflow` (internal, offset `-84`).
- Reveal singkat compositor-only saat masuk viewport; reduced motion menampilkan langsung.

### 2. Footer sebagai kartu penutup

- Kartu CTA utama dipertahankan (judul, body, tombol mailto) tetapi disusun ulang sebagai "closing card": label penutup, judul besar, baris kontak, dan jaringan tautan sosial dalam grid yang rapi.
- Tombol `Mulai percakapan`, `Salin email`, dan `Unduh CV` tetap berfungsi; magnetic pull tetap hanya mouse + non-reduced-motion.
- Baris bawah: identitas, motto, `Kembali ke atas`, dan copyright; tambahkan tautan navigasi cepat (Proyek, Workflow, Pengalaman, Stack, Tentang) yang memakai `SmoothScrollLink` dengan offset `-84`.
- Atmosphere halus (gradient + grain) konsisten dengan hero, `aria-hidden`.

## Copy, palet, dan aset

- Copy Indonesia konsultatif; fakta dari `PROFILE` tidak diubah.
- Palet token yang ada; tanpa aset gambar baru.
- Semua tautan hanya yang benar-benar ada di `PROFILE`.

## Gerak dan aksesibilitas

- Animasi baru compositor-only; `prefers-reduced-motion` menampilkan state akhir.
- Section ID `about` dan `contact` tidak berubah; offset nav `-84` terjaga.
- Tidak ada autoplay, scroll hijack, atau horizontal overflow.
- Tombol salin email tetap mengumumkan status via `aria-live`.

## Batas teknis

- `PROFILE`, `HOME_COPY` tidak diubah kecuali perapian copy tanpa mengubah fakta.
- `AboutSection`, `ContactFooter` tetap tanpa props publik yang berubah.
- Tanpa dependensi baru.

## Kriteria penerimaan

1. Tentang menampilkan eyebrow, judul, narasi, tiga pilar bernomor, meta lokasi/ketersediaan, dan tautan internal/GitHub yang valid.
2. Footer tetap memuat mailto, salin email, tautan GitHub/LinkedIn/telepon/CV, kembali ke atas, dan copyright.
3. Navigasi cepat footer menggeser ke section yang benar dengan offset `-84`.
4. Magnetic pull hanya mouse + non-reduced-motion; reduced motion statis.
5. Mobile (320-640px) tanpa overflow; tombol tidak terpotong.
6. `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` lulus; browser 320-1920px tanpa overflow/console error.
7. MotionCraft `audit_ui_copy` + `audit_motion_performance` dijalankan dengan hasil aktual dicatat.

## Di luar cakupan

QA final lintas halaman (Fase 6).
