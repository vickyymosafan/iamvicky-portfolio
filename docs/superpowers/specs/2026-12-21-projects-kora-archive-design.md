# Fase 1 — Featured Projects, Kora, dan Arsip Proyek

**Status:** menunggu tinjauan pengguna  
**Tanggal:** 21 Desember 2026  
**Cakupan:** bagian `projects`, dialog studi kasus, dan direktori arsip

## Tujuan

Mengganti presentasi proyek yang masih terasa seperti deretan kartu menjadi pengalaman editorial sinematik yang konsisten dengan hero Emerald Studio Zine. Pengunjung harus dapat memahami satu proyek unggulan pada satu waktu, memeriksa bukti dan keputusan engineering, lalu menjelajah proyek lain tanpa kehilangan konteks. Kora harus terasa sebagai produk mobile yang nyata melalui mockup UI, bukan sekadar tile proyek, tanpa menyiratkan bahwa aplikasi atau demo publik tersedia.

## Arah visual dan interaksi

### 1. Featured Projects

- Gunakan **editorial project index**: satu proyek aktif menjadi fokus utama, bukan lima kartu dengan bobot sama.
- Desktop: komposisi dua bidang. Bidang visual dominan menampilkan artwork/visual produk dengan indeks, kategori, dan label status; bidang editorial menampilkan judul, ringkasan berbahasa Indonesia, tiga metrik, teknologi utama, dan CTA studi kasus.
- Mobile/tablet: susun visual di atas dan copy di bawah; navigasi proyek berupa kontrol sentuh/keyboard yang jelas. Tidak mengandalkan hover dan tidak mengunci scroll vertikal.
- Navigasi proyek tetap dapat dioperasikan dengan tombol yang memiliki nama aksesibel. Perubahan proyek memperbarui visual, metadata, dan CTA sebagai satu kesatuan.
- Kora tetap proyek unggulan pertama. Tampilkan `Eksplorasi lokal` dan `Source code tersedia saat diminta`; jangan tampilkan tautan GitHub, demo, Play Store, atau URL publik.
- Gunakan fakta dan metrik yang sudah tersedia pada data proyek. Jangan membuat angka, status rilis, atau validasi baru.

### 2. Kora sebagai mockup produk

- Sediakan tampilan mockup Android yang kontekstual pada panel visual Kora, dengan tiga layar yang dapat dipilih: **Now Playing**, **Library offline**, dan **Smart DJ / AutoEQ**.
- Mockup berupa UI portofolio yang representatif, bukan tangkapan layar produk atau klaim bahwa fitur sudah dirilis. Label eksplorasi lokal tetap terlihat.
- Kontrol tab harus berfungsi dengan pointer, keyboard, dan teknologi bantu; area layar tidak boleh memotong label penting pada ukuran kecil.
- Mockup tidak menambah URL eksternal dan tetap menggunakan copy Indonesia.

### 3. Dialog dan studi kasus

- Dialog menjadi dossier editorial: identitas proyek, ringkasan masalah, pendekatan/solusi, metrik yang tersedia, keputusan engineering, arsitektur, stack, dan tautan yang benar-benar ada.
- Struktur dapat menyesuaikan proyek yang belum memiliki route penuh; jangan menampilkan CTA rusak atau menyiratkan semua proyek memiliki halaman publik.
- Pertahankan route dan slug publik yang ada. BuildFlow tetap menawarkan tautan `Buka studi kasus lengkap` ke `/projects/buildflow-erp`.
- Kora boleh memiliki studi kasus internal/dialog, tetapi tanpa route atau URL publik baru pada fase ini.

### 4. Arsip proyek

- Pertahankan filter kategori, jumlah item, empty state, dan kontrol `Tampilkan semua proyek`.
- Ubah arsip menjadi direktori editorial berindeks dengan daftar proyek di satu sisi dan preview aktif di sisi lain pada layar lebar; pada layar kecil preview berpindah di atas/bawah daftar tanpa overflow horizontal.
- Preview mengikuti item yang dipilih, bukan selalu item pertama. Item aktif harus terlihat secara visual dan diumumkan secara semantik.
- Tautan arsip tetap menuju tujuan yang sudah ada; jangan menciptakan demo atau halaman proyek yang belum tersedia.

## Copy, palet, dan aset

- Copy UI memakai Bahasa Indonesia konsultatif, ringkas, dan faktual. Nama teknologi, nama produk, nama jurnal, dan istilah teknis resmi boleh tetap sesuai nama aslinya.
- Pertahankan token warna proyek: `#07110F`, `#0E1C18`, `#F1EEE5`, `#C8F169`, `#7DD3FC`, dan `#FF8A72`.
- Gunakan aset yang telah tersedia dan cocok dengan proyek. Fallback visual harus tetap dirancang, bukan ikon generik yang tampak seperti gambar rusak.
- Jangan membuat atau memakai foto sertifikat, tangkapan layar produk, logo, maupun bukti baru tanpa sumber terverifikasi. Pembuatan aset Nano Banana/MotionCraft hanya dilakukan bila aset yang ada tidak memadai dan spesifikasi asetnya disetujui.

## Gerak dan aksesibilitas

- Entrance dan transisi fokus menggunakan gerak singkat yang tidak menghalangi interaksi. Parallax/spotlight hanya untuk fine pointer dan tidak menjadi syarat untuk memahami konten.
- `prefers-reduced-motion` menampilkan state akhir tanpa animasi yang tidak perlu.
- Tidak ada autoplay yang mengubah proyek aktif, scroll hijack, atau horizontal overflow. Carousel/snap pada layar kecil harus tetap dapat digunakan dengan keyboard dan gestur.
- Pertahankan kontras, focus-visible, heading semantik, alt text informatif, dan target kontrol yang layak disentuh.

## Batas teknis dan kontrak yang dipertahankan

- Pertahankan section ID `projects`, navigation offset `-84`, serta ID bagian lain.
- `FEATURED_PROJECTS` menempatkan Kora pertama dan Kora tetap `access: "local-exploration"`, `links: []`.
- Pertahankan lima slug studi kasus publik yang ada: `buildflow-erp`, `arven-ecommerce`, `nexapip-marketplace`, `mcp-craftrig`, dan `beyond-rag`.
- Isi studi kasus tetap berada di boundary konten/server yang sudah ada; file konten studi kasus mempertahankan `import "server-only";`.
- Domain, konten, UI, dan mockup tetap mengikuti boundary arsitektur yang ada. Hindari impor library baru bila kemampuan yang sama dapat dibuat dengan dependensi saat ini.

## Kriteria penerimaan

1. Semua proyek unggulan dapat dinavigasi dan setiap state memperbarui konten yang sesuai.
2. Kora menampilkan tiga mockup yang dapat dipilih, dengan status lokal dan tanpa tautan publik.
3. Detail proyek mempertahankan fakta, metrik, slug, tautan, dan perilaku route yang benar.
4. Arsip mempertahankan filter dan expand/collapse, serta preview berubah mengikuti proyek aktif.
5. Layout berfungsi pada lebar 320–1920px; tidak ada horizontal overflow atau teks penting yang terpotong.
6. Keyboard, focus-visible, reduced motion, dan coarse pointer diuji.
7. `npm run typecheck`, `npm run lint`, `npm test`, dan `npm run build` lulus; uji browser memverifikasi desktop, tablet, dan mobile tanpa error runtime.
8. MotionCraft copy/performance audit dijalankan pada hasil akhir bila tool tersedia; hasil aktual dicatat tanpa mengklaim audit yang belum dijalankan.

## Di luar cakupan fase ini

Redesign workflow, pengalaman kerja, kompetensi/riset/kredensial, tentang, footer, maupun penambahan visual untuk 22 sertifikasi. Bagian-bagian itu akan menjadi fase terpisah agar satu siklus verifikasi tidak mencampur banyak kontrak UI.
