# Featured Projects, Kora, dan Arsip — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah Featured Projects, Kora, dossier studi kasus, dan arsip menjadi pengalaman editorial sinematik yang responsif, faktual, dan aksesibel.

**Architecture:** Pertahankan model proyek dan boundary domain/konten yang ada. Bangun pengalaman featured sebagai satu state proyek aktif dengan panel visual/editorial tersinkron; Kora memakai mockup UI lokal yang representatif. Dossier tetap memakai dialog dan halaman publik yang sudah ada, sementara arsip menyimpan pilihan preview secara lokal tanpa mengubah rute atau sumber tautan.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Vitest, Testing Library, Playwright, MotionCraft MCP.

## Global Constraints

- Pertahankan section ID `projects`, navigation offset `-84`, serta ID bagian lain.
- `FEATURED_PROJECTS` menempatkan Kora pertama dan Kora tetap `access: "local-exploration"`, `links: []`.
- Pertahankan lima slug studi kasus publik yang ada: `buildflow-erp`, `arven-ecommerce`, `nexapip-marketplace`, `mcp-craftrig`, dan `beyond-rag`.
- Isi studi kasus tetap berada di boundary konten/server yang sudah ada; file konten studi kasus mempertahankan `import "server-only";`.
- Copy UI memakai Bahasa Indonesia konsultatif, ringkas, dan faktual; jangan mengarang angka, status rilis, bukti, aset, tautan, atau validasi.
- Pertahankan palet `#07110F`, `#0E1C18`, `#F1EEE5`, `#C8F169`, `#7DD3FC`, dan `#FF8A72`.
- Tidak ada autoplay perubahan proyek, scroll hijack, horizontal overflow, atau hover sebagai satu-satunya interaksi.
- Hormati `prefers-reduced-motion`, keyboard/focus-visible, coarse pointer, alt text, dan target sentuh.
- Kora hanya berstatus eksplorasi lokal; jangan menampilkan URL publik/GitHub/demo/Play Store.
- Jangan menambah dependensi bila kemampuan dapat dibangun dengan dependensi yang tersedia.

---

## File Map

- `src/features/work/ProjectOrbit.tsx`: featured-project index dan kontrol proyek aktif; akan diganti dari kartu banyak menjadi komposisi editorial tunggal.
- `src/features/work/KoraProductMockup.tsx`: komponen baru untuk tiga tampilan UI Kora yang dapat dipilih.
- `src/features/work/ScrambleArchiveDirectory.tsx`: filter arsip, daftar proyek, dan preview item aktif.
- `src/features/case-study/ProjectCaseStudyDialog.tsx`: dossier studi kasus modal, metrik, keputusan, stack, dan tautan.
- `src/features/case-study/ProjectCaseStudyDialog.test.tsx`: kontrak dialog dan tautan; perlu diperluas untuk Kora serta BuildFlow.
- `src/features/work/work.test.tsx`: kontrak Featured Projects dan mockup Kora.
- `src/features/work/archive.test.tsx`: test baru untuk filter, preview aktif, empty state, dan expand/collapse.
- `src/content/projects.ts`: hanya bila pemeriksaan test menemukan copy atau fakta yang perlu dilokalkan/konsisten; jangan mengubah fakta dan akses proyek.
- `src/app/globals.css`: utility/keyframes terarah bila perlu; animasi tetap non-esensial dan aman untuk reduced motion.
- `src/features/work/WorkSection.tsx`: hanya bila diperlukan untuk semantik/spacing antara featured dan arsip; section ID harus tetap.

## Task 1: Tetapkan kontrak interaksi Featured dan Kora

**Files:**
- Modify: `src/features/work/work.test.tsx`
- Test: `src/features/work/work.test.tsx`

**Interfaces:**
- `ProjectOrbit` menerima `projects: readonly FeaturedProject[]` dan `onInspectProject(project: FeaturedProject): void`.
- Kora tetap proyek pertama; CTA studi kasus yang sudah ada tetap memanggil callback dengan Kora.
- Kontrol proyek aktif bernama aksesibel dan mengubah judul, ringkasan, metrik, teknologi, gambar, serta CTA secara sinkron.
- `KoraProductMockup` menyediakan tiga tombol tab berlabel `Now Playing`, `Library offline`, dan `Smart DJ / AutoEQ`.

- [ ] **Step 1: Tambahkan test gagal untuk navigasi proyek aktif.** Verifikasi Kora tampil pertama, memilih proyek berikutnya mengubah judul dan ringkasan, serta kontrol memiliki nama `Pilih proyek <judul>` dan `aria-pressed` yang tepat.
- [ ] **Step 2: Jalankan test terarah.** `npm test -- src/features/work/work.test.tsx`; pastikan gagal karena kontrol/editorial state baru belum ada.
- [ ] **Step 3: Tambahkan test gagal untuk tiga tab Kora.** Pilih masing-masing tab dengan klik keyboard-aktual melalui Testing Library, verifikasi `aria-selected`/state aktif dan konten mockup yang berbeda; verifikasi tulisan `Eksplorasi lokal` dan `Source code tersedia saat diminta`, dan tidak ada link eksternal Kora.
- [ ] **Step 4: Jalankan test terarah lagi.** Pastikan kegagalan menunjukkan interface/tab yang belum dibuat, bukan error setup.
- [ ] **Step 5: Implementasikan `KoraProductMockup.tsx`.** Buat UI portofolio representatif dengan frame perangkat CSS, tiga panel bertab, teks Bahasa Indonesia, dan keterangan eksplorasi lokal; jangan memakai aset seolah tangkapan layar produk asli.
- [ ] **Step 6: Ubah `ProjectOrbit.tsx` menjadi editorial index.** Render satu proyek aktif, panel visual dominan dan panel copy; gunakan kontrol prev/next atau indeks bernama aksesibel. Buang `lg:sticky`/orbit scroll behavior yang mengubah scroll menjadi syarat interaksi. Untuk Kora render mockup, untuk proyek lain render artwork yang sudah ada dengan fallback terdesain.
- [ ] **Step 7: Jalankan test terarah.** `npm test -- src/features/work/work.test.tsx`; semua test harus lulus.
- [ ] **Step 8: Periksa state lengkap.** Pastikan Kora tanpa link publik; setiap proyek lain hanya menampilkan tautan yang memang ada dan CTA studi kasus memakai perilaku route/dialog saat ini.

## Task 2: Bangun dossier studi kasus yang konsisten

**Files:**
- Modify: `src/features/case-study/ProjectCaseStudyDialog.tsx`
- Modify: `src/features/case-study/ProjectCaseStudyDialog.test.tsx`
- Modify only if required: `src/content/projects.ts`

**Interfaces:**
- Props dialog tidak berubah: `project: FeaturedProject | null`, `onClose(): void`.
- Tautan halaman penuh tetap hanya tampil jika `hasCaseStudyPage(project.id)` benar dan proyek bukan eksplorasi lokal.
- BuildFlow mempertahankan href `/projects/buildflow-erp` dan label `Buka studi kasus lengkap`.
- Kora tidak mendapat route publik dan `project.links` tetap kosong.

- [ ] **Step 1: Baca test dialog yang ada dan tambahkan regresi.** Buat test Kora tidak menampilkan tautan eksternal maupun tautan studi kasus publik, tetapi tetap memuat status eksplorasi lokal; tambahkan test BuildFlow untuk href dan label studi kasus lengkap.
- [ ] **Step 2: Jalankan `npm test -- src/features/case-study/ProjectCaseStudyDialog.test.tsx`.** Pastikan test baru gagal pada perilaku yang dituju.
- [ ] **Step 3: Restrukturisasi body dialog menjadi dossier editorial.** Pertahankan judul/identitas, ringkasan masalah, pendekatan, metrik sumber, keputusan engineering, arsitektur, teknologi, serta tautan valid. Gunakan section/heading semantik dan layout responsif; jangan menghilangkan konten hanya demi visual.
- [ ] **Step 4: Pertahankan lifecycle dialog native.** Jangan mengubah `useNativeDialog`, focus awal, close/Escape, atau pause/resume smooth scroll tanpa test regresi khusus.
- [ ] **Step 5: Jalankan test dialog.** Pastikan Kora, BuildFlow, close, dan tautan yang valid lulus.
- [ ] **Step 6: Audit copy dossier.** Terjemahkan copy UI umum ke Bahasa Indonesia; nama produk, teknologi, jurnal, serta istilah resmi dapat tetap sesuai nama aslinya. Jangan mengubah klaim/data sumber.

## Task 3: Buat preview arsip mengikuti pilihan aktif

**Files:**
- Create: `src/features/work/archive.test.tsx`
- Modify: `src/features/work/ScrambleArchiveDirectory.tsx`

**Interfaces:**
- `ScrambleArchiveDirectory` tetap tanpa props dan memakai `ADDITIONAL_PROJECTS`, `ARCHIVE_CATEGORIES`, serta `filterArchiveProjects`.
- Pilihan preview merujuk ke item yang ada pada `visibleProjects`; perubahan filter memilih item pertama hasil filter.
- Tombol expand/collapse tetap menampilkan teks `Tampilkan semua N proyek` / `Tampilkan ringkas` dan `aria-expanded`.

- [ ] **Step 1: Tambahkan test untuk preview awal dan pemilihan item.** Pastikan preview awal sama dengan item pertama; klik item lain mengubah nama, kode, fokus, tag, dan gambar/alt preview.
- [ ] **Step 2: Tambahkan test filter dan pemulihan.** Pilih kategori dan verifikasi daftar/preview beralih ke hasil kategori; kategori tanpa hasil menampilkan empty state dan tombol reset mengembalikan `All`.
- [ ] **Step 3: Tambahkan test expand/collapse.** Verifikasi enam baris awal, hitungan semua proyek, `aria-expanded`, dan tombol untuk kembali ringkas.
- [ ] **Step 4: Jalankan `npm test -- src/features/work/archive.test.tsx`.** Pastikan test gagal pada preview yang saat ini selalu item pertama.
- [ ] **Step 5: Implementasikan state pilihan aktif.** Simpan identitas item dengan key stabil `fileCode`; derived active item harus fallback aman ke `visibleProjects[0]` saat filter/expand menghapus item aktif.
- [ ] **Step 6: Restyle menjadi direktori editorial.** Di layar lebar gunakan daftar dan preview berdampingan; di mobile susun tanpa overflow horizontal. Gunakan tombol untuk memilih preview agar perilakunya keyboard-operable, tetapi pertahankan navigasi eksternal yang memang berasal dari item.
- [ ] **Step 7: Jalankan test arsip.** `npm test -- src/features/work/archive.test.tsx`; semua test lulus.

## Task 4: Integrasi, motion, dan validasi responsif

**Files:**
- Modify only if needed: `src/features/work/WorkSection.tsx`
- Modify only if needed: `src/app/globals.css`
- Test: `src/features/work/work.test.tsx`, `src/features/work/archive.test.tsx`, `src/features/case-study/ProjectCaseStudyDialog.test.tsx`

- [ ] **Step 1: Jalankan test fitur gabungan.** `npm test -- src/features/work/work.test.tsx src/features/work/archive.test.tsx src/features/case-study/ProjectCaseStudyDialog.test.tsx`.
- [ ] **Step 2: Audit CSS gerak.** Batasi entrance/transisi pada properti compositor; tambahkan aturan `prefers-reduced-motion: reduce` bila kelas baru memakai animasi. Jangan tambahkan autoplay atau scroll-linked state.
- [ ] **Step 3: Jalankan typecheck dan lint.** `npm run typecheck` lalu `npm run lint`; perbaiki temuan sebelum lanjut.
- [ ] **Step 4: Jalankan seluruh test.** `npm test`.
- [ ] **Step 5: Jalankan build produksi.** `npm run build`.
- [ ] **Step 6: Verifikasi browser pada lebar 320, 390, 768, 1024, 1440, dan 1920px.** Pastikan tidak ada overflow horizontal, pemotongan label, error console, atau CTA rusak; uji keyboard, pointer coarse, reduced motion, dan pergantian semua proyek/filter.
- [ ] **Step 7: Jalankan MotionCraft `audit_ui_copy` dan `audit_motion_performance` bila tersedia.** Catat angka/temuan aktual; jangan menyatakan lolos bila tool tidak tersedia atau audit gagal.
- [ ] **Step 8: Tinjau diff dan kontrak.** Pastikan ID `projects`, offset nav `-84`, lima slug publik, fakta/metrik, tautan yang sudah ada, dan akses lokal Kora tidak berubah.
- [ ] **Step 9: Buat commit implementasi setelah semua verifikasi lulus.** Gunakan pesan ringkas seperti `feat: redesign featured projects and archive`; jangan masukkan file verifikasi sementara dari luar repo.

## Self-Review

- **Cakupan spesifikasi:** Featured/index dan navigasi tercakup Task 1; mockup Kora dan larangan URL publik Task 1–2; dossier dan slug/tautan Task 2; filter/empty state/expand/preview Task 3; responsivitas, reduced motion, browser, dan MotionCraft Task 4.
- **Kesenjangan yang dicegah:** Tidak membuat foto/screenshot/logo baru; tidak mengubah halaman studi kasus publik; tidak mengubah proyek di luar cakupan; tidak menambah klaim atau angka; tidak memperkenalkan dependency.
- **Konsistensi interface:** Komponen baru hanya menerima/menghasilkan state lokal; prop publik `ProjectOrbit` dan `ProjectCaseStudyDialog` tetap sama; archive tetap memakai tipe/domain saat ini.
- **Catatan cakupan:** Pengalaman proyek terhubung erat melalui data featured, dialog, serta arsip; rencana ini satu fase tetapi setiap task menghasilkan unit yang dapat diuji sebelum integrasi.
