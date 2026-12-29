export const HOME_COPY = {
  navigation: {
    work: "Karya",
    process: "Cara kerja",
    experience: "Pengalaman",
    stack: "Bukti",
    about: "Tentang",
    contact: "Kontak",
    explore: "Jelajahi karya",
    downloadCv: "Unduh CV",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    command: "Cari portofolio",
  },
  hero: {
    eyebrow: "PRODUCT ENGINEER / AI SYSTEMS",
    title: "Saya membangun produk digital yang tahan diuji.",
    body:
      "Product Engineer yang nulis, ngirim, dan ngecek aplikasi production-grade sendiri. Full-stack dulu, lalu AI workflow yang disiplin: Craftrig pegang orkestrasi & verifikasi, MotionCraft pegang arah desain.",
    explore: "Jelajahi karya",
    downloadCv: "Unduh CV",
    objectLabel:
      "Objek sistem modular yang menggambarkan alur produk, data, dan verifikasi.",
    stageTag: "SYSTEM / 001",
    scriptAccent: "tahan diuji.",
    stageCaption: "Studio / produk yang diuji sebelum rilis",
    scrollHint: "Gulir untuk menjelajahi",
    cinematic: {
      diveCaption: "Kamera masuk ke layar laptop",
      caseTitle: "Di balik layar setiap produk.",
      caseBody:
        "Tiap proyek dirakit, diuji, dan dicek di studio yang sama - dari blueprint sampai rilis.",
      ticketTitle: "VICKY MOSAFAN",
      ticketRole: "PRODUCT ENGINEER",
      ticketRows: [
        { label: "Proyek dikirim", value: "21" },
        { label: "Tools Craftrig", value: "40" },
        { label: "Tes lulus", value: "88/88" },
      ],
      screenLabel: "vickylabs / production systems",
      screenStatus: "ALL SYSTEMS VERIFIED",
    },
    metrics: [
      { value: "21", label: "proyek dikirim" },
      { value: "40", label: "tools Craftrig MCP" },
      { value: "88/88", label: "tes lulus" },
    ],
  },
  story: {
    eyebrow: "CARA KERJA",
    title: "Dari ide menjadi sistem.",
    intro:
      "Tiap produk mulai dari masalah yang jelas, lalu jalan lewat fondasi, implementasi, dan bukti yang bisa dicek siapa pun.",
    chapters: [
      {
        eyebrow: "01 / MEMAHAMI MASALAH",
        title: "Kebutuhan dibuat bisa diuji.",
        body: "Ide diterjemahkan menjadi tujuan, batasan, dan kriteria keberhasilan yang dapat dipahami sebelum kode ditulis.",
        proof: "PRD dan acceptance criteria",
      },
      {
        eyebrow: "02 / MENYUSUN FONDASI",
        title: "Struktur menjaga arah.",
        body: "ERD, kontrak API, batas modul, dan aturan akses disusun supaya keputusan teknis tetap konsisten saat produk berkembang.",
        proof: "ERD, OpenAPI, dan module boundaries",
      },
      {
        eyebrow: "03 / MEMBANGUN DENGAN AI YANG TERARAH",
        title: "AI bantu, bukan ambil alih.",
        body: "OpenCode jadi host-nya: satu agent fullstack dengan peran jelas. Craftrig yang atur urutan task, file lock, dan artefak kerja supaya tiap langkah AI tetap bisa dilacak.",
        proof: "DAG task, role agent, dan file locks",
      },
      {
        eyebrow: "04 / MENGUJI SEBELUM MENGIRIM",
        title: "Rilis butuh bukti.",
        body: "Typecheck, lint, unit test, lalu Chrome agent dan browser QA di 13 viewport. MotionCraft audit copy dan motion sebelum gate terakhir.",
        proof: "Quality gate dan evidence report",
      },
    ],
  },
  work: {
    eyebrow: "KARYA TERPILIH",
    title: "Produk yang saya kirim.",
    intro: "Beberapa sistem yang memperlihatkan cara saya memecahkan masalah produk, data, dan delivery.",
    openCaseStudy: (title: string) => `Buka studi kasus ${title}`,
    localExploration: "Eksplorasi lokal",
    localExplorationDetail: "Source code tersedia saat diminta",
  },
  archive: {
    eyebrow: "ARSIP PROYEK",
    title: "Eksperimen, riset, dan sistem lain.",
    intro: "Jelajahi karya berdasarkan jenis masalah dan medium yang dikerjakan.",
    filters: ["Semua", "AI & data", "Full-stack", "Mobile", "Fintech", "Research", "Open source"],
    empty: "Belum ada proyek di filter ini.",
    reset: "Tampilkan semua",
    open: "Lihat proyek",
  },
  workflow: {
    title: "Workflow AI yang dapat diperiksa.",
    stages: [
      "Blueprint dan kebutuhan",
      "Orkestrasi task",
      "Implementasi modular",
      "QA deterministik",
      "Quality gate dan rilis",
    ],
  },
  contact: {
    eyebrow: "SIAP MEMBANGUN",
    title: "Ada masalah yang perlu dibangun?",
    body: "Ceritain produk, sistem, atau workflow yang bikin pusing. Saya bantu petakan, bangun, dan uji sampai jelas.",
    start: "Mulai percakapan",
    github: "Lihat GitHub",
    cv: "Unduh CV",
  },
  about: {
    eyebrow: "TENTANG",
    title: "Fondasi software yang kuat, dibantu AI yang terarah.",
    body: "Saya bikin produk yang bisa dipakai, diuji, dan dijelaskan dengan jujur. Full-stack engineering, sistem AI, dan mobile native - tiga ruang kerja utama.",
  },
} as const;

export const PROJECT_COPY: Record<string, {
  subtitle: string;
  summary: string;
  problem: string;
  solution: string;
  decisions: string[];
}> = {
  kora: {
    subtitle: "Produk mobile Android dengan audio intelligence lokal",
    summary: "Aplikasi musik Android native yang menyatukan playback, library offline, DSP audio, dan eksplorasi musik dalam satu pengalaman.",
    problem: "Discovery, playback, library lokal, dan kontrol audio sering terpisah dalam alur yang tidak saling terhubung.",
    solution: "Membangun aplikasi Kotlin dan Jetpack Compose dengan Media3 ExoPlayer, Rust Core melalui UniFFI, serta modul playback, discovery, library, DSP, dan integrasi Android.",
    decisions: ["Media3 ExoPlayer menangani playback audio/video, queue, chapters, dan Picture-in-Picture.", "Rust Core melalui UniFFI memisahkan logika inti yang perlu diuji.", "Smart DJ lokal, AutoEQ, DSP, offline library, lirik, widget, dan Quick Settings tile dipisahkan dalam modul yang jelas."],
  },
  "hybrid-rag-thesis": {
    subtitle: "Riset retrieval hybrid - SEJURNAL 2026",
    summary: "Asisten akademik yang menggabungkan semantic search, BM25, weighted RRF, dan Redis untuk jawaban bersitasi.",
    problem: "Pencarian akademik perlu menggabungkan relevansi makna, kata kunci, dan bukti yang bisa dirujuk.",
    solution: "Pipeline retrieval hybrid menyatukan vector search dan keyword reranking sebelum konteks dikirim ke model.",
    decisions: ["Weighted RRF menggabungkan dua sinyal retrieval.", "Redis menyimpan jalur cepat untuk query berulang.", "Jawaban membawa sitasi agar hasil dapat diperiksa."],
  },
  "beyond-rag": {
    subtitle: "Platform pencarian agentic",
    summary: "Sistem pencarian multi-hop dengan self-critic loop dan failover model untuk menjaga grounding jawaban.",
    problem: "Pertanyaan kompleks butuh beberapa langkah pencarian dengan kontrol grounding yang jelas.",
    solution: "Membangun pipeline agentic yang memecah query, menjalankan retrieval bertahap, lalu memeriksa hasil sebelum disajikan.",
    decisions: ["Self-critic loop memeriksa grounding jawaban.", "Failover model menjaga ketersediaan jalur inference.", "Citations dan LaTeX membuat hasil siap dibaca akademik."],
  },
  "mcp-craftrig": {
    subtitle: "Governance untuk workflow coding agent",
    summary: "Rig MCP yang mengatur blueprint, dependency graph, file ownership, dan quality gate untuk delivery berbasis AI.",
    problem: "Bantuan coding agent butuh batas file, urutan kerja, dan bukti rilis agar tetap bisa diaudit.",
    solution: "Craftrig mengubah kebutuhan menjadi DAG task, menerapkan file lock, lalu mengumpulkan evidence sebelum rilis.",
    decisions: ["Task disusun berdasarkan dependency graph.", "File lock mencegah dua task menulis area yang sama.", "Playwright, Axe, dan test suite jadi bagian quality gate."],
  },
  "buildflow-erp": {
    subtitle: "ERP operasional konstruksi modular",
    summary: "Platform ERP konstruksi dengan modul procurement, inventory, accounting, dan kontrol operasional yang terhubung.",
    problem: "Data konstruksi sering tersebar antara pengadaan, stok, proyek, dan pembukuan.",
    solution: "Membangun sistem modular dengan kontrak data, event propagation, dan ledger yang menjaga konsistensi lintas domain.",
    decisions: ["ERD dan kontrak API dikunci sebelum implementasi.", "RBAC memisahkan tanggung jawab operasional.", "Outbox dan ledger menjaga event serta transaksi tetap bisa ditelusuri."],
  },
  "arven-ecommerce": {
    subtitle: "Storefront fashion D2C & mesin checkout atomik",
    summary: "Platform fashion D2C premium ujung-ke-ujung dengan reservasi inventaris atomik dan webhook pembayaran Midtrans idempoten untuk menangani drop produk bervolume tinggi.",
    problem: "Peluncuran produk fashion terbatas berisiko overselling saat checkout bersamaan dan menimbulkan transisi order duplikat ketika webhook pembayaran melakukan retry.",
    solution: "Membangun monorepo pnpm + Turborepo yang memadukan storefront Next.js dan konsol admin, API commerce NestJS, PostgreSQL + Prisma, antrean Redis/BullMQ, adapter Midtrans, serta kontrol keamanan RBAC.",
    decisions: ["Merancang jendela reservasi stok atomik agar checkout bersamaan tidak pernah oversell inventaris SKU terbatas.", "Menambahkan idempotency key pada webhook Midtrans yang dipadukan dengan transactional outbox untuk fulfillment order yang andal.", "Menyusun PRD bisnis dan teknis lengkap, kebijakan keamanan RBAC, serta pemeriksaan CI otomatis di seluruh monorepo."],
  },
  "digital-posyandu": {
    subtitle: "Pemantauan kesehatan lansia offline-first - HAKI terdaftar (HAKI / DJKI)",
    summary: "PWA layanan kesehatan komunitas dengan hak cipta nasional terdaftar (HAKI / DJKI) yang memungkinkan petugas lapangan mencatat biometrik lansia secara offline lewat QR ID pasien dengan klasifikasi risiko klinis otomatis.",
    problem: "Petugas kesehatan komunitas sering bekerja di lingkungan minim koneksi sambil menghitung risiko tekanan darah, glukosa, asam urat, dan kolesterol secara manual di kertas.",
    solution: "Menghadirkan PWA offline-first Next.js + Dexie.js IndexedDB dengan pemindaian QR pasien dan dashboard tren klinis Recharts yang terhubung ke REST API Express.js + TypeScript + Prisma + PostgreSQL yang diperkuat.",
    decisions: ["Memperkuat backend dengan autentikasi JWT cookie httpOnly, RBAC Admin & Petugas Kesehatan, validasi skema Zod, dan rate limiting request.", "Mencakup endpoint API klinis dan autentikasi kritis dengan suite integration test Jest dan Supertest otomatis.", "Menerapkan persistensi lokal Dexie.js IndexedDB agar pemeriksaan tetap berjalan offline dan tersinkron dengan andal saat koneksi kembali."],
  },
  "destino-copytrade": {
    subtitle: "Portal transparansi keuangan & simulator risiko",
    summary: "Portal klien 5 halaman untuk mitra copytrading TMGM - dikembangkan bersama founder Al Fikri - yang menyajikan ticker pasar langsung, ledger performa Myfxbook terverifikasi, dan simulator lot-sizing interaktif.",
    problem: "Calon investor butuh laporan PnL historis yang bisa diverifikasi dan simulasi drawdown yang tetap online meski API pasar pihak ketiga lagi lambat.",
    solution: "Merilis 5 rute responsif (Beranda, Strategi Trading, Ledger Kinerja Terverifikasi, Kalkulator Risiko Interaktif, Testimoni Klien) dengan Next.js 16, React 19, dan Tailwind CSS 4 yang didukung API route tangguh dengan fallback deterministik.",
    decisions: ["Membangun API route Next.js untuk ticker pasar langsung dan feed performa Myfxbook dengan snapshot fallback deterministik demi uptime 100%.", "Membuat kalkulator risiko, lot-sizing, dan multiplier interaktif yang menyajikan simulasi drawdown instan.", "Menata tabel ledger keuangan yang siap mobile dengan tipografi tabular yang tajam di kelima rute."],
  },
  "nexapip-marketplace": {
    subtitle: "Marketplace Expert Advisor MT5 dengan checkout IDR seumur hidup",
    summary: "Marketplace Expert Advisor MetaTrader 5 full-stack dengan Next.js 16, Prisma 7, dan PostgreSQL, memadukan checkout IDR sekali bayar seumur hidup via Mayar dengan vault biner .ex5 terverifikasi SHA-256.",
    problem: "Trader ritel sering beli EA lewat obrolan informal dan skema sewa berulang tanpa checkout Rupiah yang tepercaya, verifikasi integritas biner, atau pustaka unduhan permanen.",
    solution: "Membangun storefront Clean Architecture Next.js 16 + Prisma 7 + PostgreSQL dengan checkout IDR Mayar (QRIS, e-wallet, virtual account), vault biner .ex5 privat tervalidasi SHA-256, pustaka pembeli permanen, dan studio rilis admin.",
    decisions: ["Menyimpan biner .ex5 di luar public/ dan memverifikasi ekstensi file, header biner, batas ukuran file, serta checksum SHA-256 sambil menolak unggahan .ex4 dan .mq5.", "Memisahkan lapisan domain, application, infrastructure, dan app agar aturan harga, checkout, dan pustaka tetap independen framework dan dapat diuji unit.", "Mengamankan akses dengan cookie sesi httpOnly, hashing password scrypt, dan route guard, ditambah studio admin untuk menerbitkan update versi langsung ke pembeli."],
  },
};
