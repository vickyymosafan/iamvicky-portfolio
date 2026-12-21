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
} as const;
