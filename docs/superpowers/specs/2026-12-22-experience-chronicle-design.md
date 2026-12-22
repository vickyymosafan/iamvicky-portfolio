# Fase 3 — Pengalaman Kerja: Career Chronicle Sinematik

**Status:** disetujui pengguna (lanjut dari Fase 2)
**Tanggal:** 22 Desember 2026
**Cakupan:** bagian `experience` (`ExperienceSection.tsx`) + konten `experiences.ts`

## Tujuan

Mengubah section Pengalaman Kerja dari tab monograph yang baik tapi datar menjadi "career chronicle" sinematik: satu babak karier aktif yang dipanggungkan seperti lembar jurnal engineering, dengan garis waktu yang terasa seperti pita film — bukan deretan kartu.

## Arah visual dan interaksi

### 1. Babak aktif sebagai lembar jurnal

- Pertahankan satu babak aktif (5 pengalaman) dengan navigasi prev/next + milestone tabs yang sudah ada.
- Babak aktif disusun ulang menjadi lembar jurnal editorial: nomor babak besar di latar, periode + lokasi sebagai meta baris, peran + perusahaan sebagai judul, ringkasan, highlight sebagai daftar bukti bergaris, stack sebagai chip, dan tautan valid di footer lembar.
- Visual plate di sisi kanan (desktop) tetap; tambahkan gradasi sinematik + label film-strip halus (`aria-hidden`) yang konsisten dengan hero.

### 2. Pita film (film-strip) linimasa

- Ruler scrubber yang sudah ada dipertahankan, tetapi tick yang aktif diberi penanda tahun/periode yang terbaca; tick bukan sekadar dekorasi.
- Transisi antar babak: fade/slide singkat compositor-only dengan guard reduced motion; tanpa autoplay.
- Tab milestone tetap keyboard-operable (role tab + aria-selected, Enter/Space) dan prev/next tetap berlabel Indonesia.

### 3. Bacaan naratif

- Tambahkan lead editorial singkat di bawah judul section (misal: "Lima babak, satu standar yang sama: kirim yang bisa diuji dan dijelaskan.").
- Meta baris diperjelas: periode, mode kerja, dan lokasi terbaca sebagai satu baris fakta, bukan chip acak.

## Copy, palet, dan aset

- Copy Indonesia konsultatif; fakta dari `EXPERIENCES` tidak diubah (peran, perusahaan, periode, highlight, stack, tautan).
- Palet token yang ada; tanpa aset gambar baru (plate memakai gambar yang sudah ada).
- Tautan hanya yang benar-benar ada di data (mandiri tanpa tautan tetap tanpa tautan).

## Gerak dan aksesibilitas

- Semua animasi baru compositor-only; `prefers-reduced-motion` menampilkan babak aktif langsung.
- Section ID `experience`, offset nav `-84`, urutan section di `page.tsx` tidak berubah.
- Tidak ada autoplay, scroll hijack, atau horizontal overflow.

## Batas teknis

- Tipe `ExperienceItem` dan data `EXPERIENCES` tidak diubah.
- `ExperienceSection` tetap tanpa props.
- Tanpa dependensi baru.

## Kriteria penerimaan

1. Lima babak dapat dinavigasi via tab, prev/next, dan keyboard; konten mengikuti babak aktif.
2. Tautan babak hanya yang ada di data; mandiri tetap tanpa tautan.
3. Mobile (320-640px) susun vertikal tanpa overflow; plate tetap terbaca.
4. Reduced motion menghentikan transisi antar babak; konten tetap utuh.
5. `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` lulus; browser 320-1920px tanpa overflow/console error.
6. MotionCraft `audit_ui_copy` + `audit_motion_performance` dijalankan dengan hasil aktual dicatat.

## Di luar cakupan

Kompetensi/riset/kredensial (Fase 4), tentang + footer (Fase 5), QA final (Fase 6).
