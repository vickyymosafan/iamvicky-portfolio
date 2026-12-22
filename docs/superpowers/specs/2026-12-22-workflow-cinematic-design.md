# Fase 2 — Workflow AI Sinematik

**Status:** menunggu tinjauan pengguna
**Tanggal:** 22 Desember 2026
**Cakupan:** bagian `workflow` (`AiWorkflowSection.tsx`) + konten stage (`workflow.ts`)

## Tujuan

Mengubah section Workflow AI dari panel teknis yang padat menjadi narasi sinematik "sistem yang dapat diperiksa": topology node yang hidup sebagai panggung utama, dan setiap tahap punya jejak bukti (evidence) yang bisa dibaca seperti timeline investigasi. Pengunjung harus paham alur kerja AI tanpa membaca konsol, tapi tetap bisa menggali bukti teknis kalau mau.

## Arah visual dan interaksi

### 1. Panggung topology sinematik

- Pertahankan tiga preset topology (`craftrig`, `rag`, `outbox`) sebagai mode cerita, bukan tab teknis: beri masing-masing satu kalimat naratif Indonesia di header stage.
- Canvas bezier tetap panggung utama di desktop/tablet; node tetap draggable dengan batas yang sama; packet tetap di-pause saat offscreen dan saat `prefers-reduced-motion`.
- Tambahkan lapisan atmosphere yang konsisten dengan hero: vignette halus, grain tipis, dan garis scanline sangat samar di dalam stage (semua `aria-hidden`, pointer-events none, tidak menaikkan beban render berarti).
- Saat sebuah node dipilih: edge yang terhubung menyala lebih tegas, node non-aktif meredup, dan panel inspector bertransisi masuk dengan reveal singkat (compositor-only).

### 2. Evidence timeline per tahap

- Panel inspector kanan (desktop) dan blok bawah (mobile) diperkaya menjadi "evidence timeline": setiap tahap menampilkan 3-5 momen berurutan (masuk → proses → verifikasi → keluaran) sebagai garis waktu vertikal dengan titik dan label.
- Sumber data timeline = data yang sudah ada (`readableFlow`, `consoleLines`, `statusLine`, `tools`) — jangan mengarang bukti, angka, atau status baru.
- Tab "Log proses" dan artefak tetap ada sebagai mode "bukti mentah" di dalam inspector; timeline adalah mode default yang lebih mudah dibaca.
- Di mobile, timeline menjadi bagian dari kartu tahap yang dipilih (accordion-like), tanpa horizontal overflow.

### 3. Alur baca naratif

- Tambahkan satu kalimat lead editorial di bawah judul section yang menjelaskan janji sistem dalam bahasa konsultatif (misal: "Setiap tahap meninggalkan jejak yang bisa dibuka, diulang, dan diaudit.").
- Header stage (subtitle preset) dirapikan menjadi satu baris naratif + satu baris bukti kunci, bukan duet label teknis panjang.

## Copy, palet, dan aset

- Copy UI Indonesia konsultatif; istilah teknis (DAG, Kahn, pgvector, BM25, RRF, Outbox, CQRS) tetap sesuai nama aslinya.
- Palet token yang ada: `#07110F`, `#0E1C18`, `#F1EEE5`, `#C8F169`, `#7DD3FC`, `#FF8A72`.
- Tidak ada aset gambar baru; semua visual dibangun dari CSS/canvas yang sudah ada.

## Gerak dan aksesibilitas

- Semua animasi baru compositor-only (transform/opacity) dengan guard `prefers-reduced-motion: reduce` menampilkan state akhir.
- Node tetap keyboard-operable (Tab + Enter/Space), kontrol pause/putar dan reset tetap ada dan berlabel Indonesia.
- `aria-live` tidak berubah perilaku pada setiap frame canvas; hanya perubahan pilihan node yang diumumkan bila sudah ada mekanismenya.
- Tidak ada autoplay pergantian tahap, scroll hijack, atau horizontal overflow baru.

## Batas teknis

- Section ID `workflow`, offset nav `-84`, dan urutan section di `page.tsx` tidak berubah.
- Tipe `AiWorkflowStage` di domain tidak diubah kecuali perlu field turunan yang dihitung di komponen (bukan di konten).
- `HOME_COPY.workflow.stages` tetap sumber judul lokal; konten `workflow.ts` hanya berubah bila ada copy yang perlu dirapikan tanpa mengubah fakta.
- Tanpa dependensi baru; Canvas 2D tetap DPR-capped ≤ 1.5 dan offscreen-paused.

## Kriteria penerimaan

1. Tiga topology dapat dipilih dan narasinya berubah mengikuti preset.
2. Node dapat dipilih via pointer dan keyboard; inspector menampilkan timeline bukti tahap aktif.
3. Log proses dan artefak masih dapat dibuka sebagai bukti mentah.
4. Mobile (`< 640px`) memakai pipeline vertikal dengan timeline di dalam kartu aktif, tanpa overflow.
5. `prefers-reduced-motion` menghentikan packet dan reveal, konten tetap utuh.
6. `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` lulus; browser 320-1920px tanpa overflow atau console error.
7. MotionCraft `audit_ui_copy` dan `audit_motion_performance` dijalankan dengan hasil aktual dicatat.

## Di luar cakupan

Pengalaman kerja (Fase 3), kompetensi/riset/kredensial (Fase 4), tentang + footer (Fase 5), dan QA final (Fase 6).
