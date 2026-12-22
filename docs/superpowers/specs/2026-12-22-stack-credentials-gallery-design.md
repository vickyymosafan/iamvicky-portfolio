# Fase 4 — Kompetensi, Riset, dan Kredensial: Evidence Gallery Sinematik

**Status:** disetujui pengguna (lanjut dari Fase 3; visual kredensial = seal issuer generatif, bukan foto sertifikat)
**Tanggal:** 22 Desember 2026
**Cakupan:** bagian `stack` (`StackAndCredentialsSection.tsx`, `SkillFilterPanel.tsx`, `CertificationFilterPanel.tsx`) + konten `credentials.ts`

## Tujuan

Mengubah bento kompetensi/kredensial yang padat menjadi galeri bukti sinematik: setiap kelompok kompetensi, publikasi, HAKI, pendidikan, dan sertifikasi terasa seperti karya yang dikurasi di galeri — dengan seal issuer generatif pada kartu kredensial (monogram/seal desain abstrak per issuer, bukan tiruan dokumen sertifikat dan bukan klaim bukti baru).

## Arah visual dan interaksi

### 1. Stack matrix sebagai dinding galeri

- Pertahankan filter kompetensi (7 filter, aria-pressed) dan spotlight rAF yang sudah ada.
- Kartu kelompok kompetensi diubah menjadi panel galeri: nomor kelompok besar, label, deskripsi, dan chip tools yang lebih mudah dipindai; kartu aktif (hover/focus) mengangkat halus.
- Tambahkan lead editorial singkat di header section (misal: "Setiap klaim di halaman ini bisa dilacak ke sumbernya.").

### 2. Publikasi, HAKI, dan pendidikan sebagai kurasi

- Publikasi jurnal tetap dua artikel dengan metrik badge dan tautan; restyle menjadi lembar kurasi (nomor, tanggal, jurnal, ringkasan, CTA) tanpa mengubah fakta.
- HAKI tetap satu kartu dengan tombol verifikasi PDKI; restyle dengan seal DJKI abstrak (SVG generatif, `aria-hidden`).
- Pendidikan tetap daftar; restyle dengan penanda periode dan highlight yang lebih editorial.

### 3. Kredensial: seal issuer generatif

- 22 sertifikasi tetap bisa difilter kategori, expand/collapse, dan setiap kartu tetap menautkan ke sumber resmi.
- Setiap kartu kredensial mendapat seal issuer generatif: monogram/seal SVG abstrak per issuer (Google, CODEPOLITAN, ASEAN Foundation, Dicoding, Great Learning) yang dibuat dengan CSS/SVG — bukan foto, bukan logo resmi yang ditiru, bukan tangkapan layar sertifikat.
- Seal diberi label issuer tetap terbaca sebagai teks; seal hanya dekoratif (`aria-hidden`).
- Kartu kredensial punya nomor urut, judul, issuer, tanggal, credential ID, dan tautan verifikasi — fakta dari `CERTIFICATIONS_LIST` tidak berubah.

## Copy, palet, dan aset

- Copy Indonesia konsultatif; fakta dari `credentials.ts` tidak diubah.
- Palet token yang ada; tanpa aset gambar baru dari luar (seal dibuat SVG/CSS di repo).
- Tautan hanya yang benar-benar ada di data.

## Gerak dan aksesibilitas

- Semua animasi baru compositor-only; `prefers-reduced-motion` menampilkan galeri statis.
- Section ID `stack`, offset nav `-84`, urutan section di `page.tsx` tidak berubah.
- Tidak ada autoplay, scroll hijack, atau horizontal overflow.
- Filter tetap keyboard-operable; seal `aria-hidden`; kartu kredensial tetap `<a>` fokus-dapat.

## Batas teknis

- Tipe `CertificationItem`, `SkillGroup`, `PublicationItem`, `HonorAwardItem`, `EducationItem`, `LeadershipItem` tidak diubah.
- Data `credentials.ts` tidak diubah kecuali perapian copy tanpa mengubah fakta.
- `StackAndCredentialsSection`, `SkillFilterPanel`, `CertificationFilterPanel` tetap tanpa props.
- Tanpa dependensi baru.

## Kriteria penerimaan

1. Filter kompetensi dan kategori sertifikasi tetap berfungsi; jumlah dan hitungan benar.
2. Setiap kartu kredensial menampilkan seal issuer generatif `aria-hidden` + issuer sebagai teks.
3. Publikasi, HAKI, pendidikan, leadership tetap menampilkan fakta dan tautan yang sama.
4. Mobile (320-640px) galeri susun vertikal tanpa overflow; seal tidak menabrak teks.
5. Reduced motion menghentikan animasi; konten tetap utuh.
6. `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` lulus; browser 320-1920px tanpa overflow/console error.
7. MotionCraft `audit_ui_copy` + `audit_motion_performance` dijalankan dengan hasil aktual dicatat.

## Di luar cakupan

Tentang + footer (Fase 5), QA final (Fase 6).
