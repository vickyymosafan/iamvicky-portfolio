export const HOME_COPY = {
  navigation: {
    work: "Karya",
    process: "Cara kerja",
    about: "Tentang",
    contact: "Kontak",
    explore: "Jelajahi karya",
    downloadCv: "Unduh CV",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    command: "Cari portofolio",
  },
  hero: {
    eyebrow: "PRODUCT ENGINEER / AI SYSTEMS / JEMBER, INDONESIA",
    title: "Saya membangun produk digital yang tahan diuji.",
    body:
      "Product Engineer yang merancang, membangun, dan memverifikasi aplikasi production-grade dengan fondasi full-stack yang kuat dan AI workflow yang disiplin.",
    explore: "Jelajahi karya",
    downloadCv: "Unduh CV",
    objectLabel:
      "Objek sistem modular yang menggambarkan alur produk, data, dan verifikasi.",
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
      "Setiap produk dimulai dari masalah yang jelas, lalu bergerak melalui fondasi, implementasi, dan bukti yang bisa diperiksa.",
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
        title: "AI membantu tanpa mengambil alih kendali.",
        body: "Craftrig MCP mengatur urutan task, kepemilikan file, dan artefak kerja agar bantuan AI tetap dapat dilacak.",
        proof: "DAG task dan file locks",
      },
      {
        eyebrow: "04 / MENGUJI SEBELUM MENGIRIM",
        title: "Rilis membutuhkan bukti.",
        body: "Typecheck, lint, test, browser QA, dan accessibility audit menjadi bagian dari keputusan rilis.",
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
    body: "Mari membicarakan produk, sistem, atau workflow engineering yang perlu dibuat lebih terarah dan dapat diandalkan.",
    start: "Mulai percakapan",
    github: "Lihat GitHub",
    cv: "Unduh CV",
  },
  about: {
    eyebrow: "TENTANG",
    title: "Fondasi software yang kuat, dibantu AI yang terarah.",
    body: "Saya membangun produk yang bisa dipakai, diuji, dan dijelaskan dengan jujur. Full-stack engineering, sistem AI, dan mobile native menjadi tiga ruang kerja utama.",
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
    subtitle: "Riset retrieval hybrid · SEJURNAL 2026",
    summary: "Asisten akademik yang menggabungkan semantic search, BM25, weighted RRF, dan Redis untuk jawaban bersitasi.",
    problem: "Pencarian akademik perlu menggabungkan relevansi makna, kata kunci, dan bukti yang bisa dirujuk.",
    solution: "Pipeline retrieval hybrid menyatukan vector search dan keyword reranking sebelum konteks dikirim ke model.",
    decisions: ["Weighted RRF menggabungkan dua sinyal retrieval.", "Redis menyimpan jalur cepat untuk query berulang.", "Jawaban membawa sitasi agar hasil dapat diperiksa."],
  },
  "beyond-rag": {
    subtitle: "Platform pencarian agentic",
    summary: "Sistem pencarian multi-hop dengan self-critic loop dan failover model untuk menjaga grounding jawaban.",
    problem: "Pertanyaan kompleks membutuhkan beberapa langkah pencarian dengan kontrol grounding yang jelas.",
    solution: "Membangun pipeline agentic yang memecah query, menjalankan retrieval bertahap, lalu memeriksa hasil sebelum disajikan.",
    decisions: ["Self-critic loop memeriksa grounding jawaban.", "Failover model menjaga ketersediaan jalur inference.", "Citations dan LaTeX membuat hasil siap dibaca akademik."],
  },
  "mcp-craftrig": {
    subtitle: "Governance untuk workflow coding agent",
    summary: "Rig MCP yang mengatur blueprint, dependency graph, file ownership, dan quality gate untuk delivery berbasis AI.",
    problem: "Bantuan coding agent perlu batas file, urutan kerja, dan bukti rilis agar tetap dapat diaudit.",
    solution: "Craftrig mengubah kebutuhan menjadi DAG task, menerapkan file lock, lalu mengumpulkan evidence sebelum rilis.",
    decisions: ["Task disusun berdasarkan dependency graph.", "File lock mencegah dua task menulis area yang sama.", "Playwright, Axe, dan test suite menjadi bagian quality gate."],
  },
  "buildflow-erp": {
    subtitle: "ERP operasional konstruksi modular",
    summary: "Platform ERP konstruksi dengan modul procurement, inventory, accounting, dan kontrol operasional yang terhubung.",
    problem: "Data konstruksi sering tersebar antara pengadaan, stok, proyek, dan pembukuan.",
    solution: "Membangun sistem modular dengan kontrak data, event propagation, dan ledger yang menjaga konsistensi lintas domain.",
    decisions: ["ERD dan kontrak API dikunci sebelum implementasi.", "RBAC memisahkan tanggung jawab operasional.", "Outbox dan ledger menjaga event serta transaksi tetap dapat ditelusuri."],
  },
};
