import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const BUILDFLOW_CASE_STUDY: CaseStudyRecord = {
  slug: "buildflow-erp",
  index: "01",
  title: "BuildFlow Construction ERP",
  shortTitle: "BuildFlow ERP",
  subtitle: "12 irisan vertikal inti + 21 ekstensi enterprise untuk kontraktor menengah",
  tagline:
    "Menyatukan baseline anggaran Bill of Quantities (BOQ), pencocokan pengadaan 3-arah, buku besar stok multi-gudang, laporan harian lapangan PWA offline, dan akuntansi berpasangan ganda dalam satu ruang kerja enterprise yang tenang.",
  category: "ERP Konstruksi Enterprise",
  year: "2026",
  role: "Arsitek Full-Stack & Desainer UI/UX Utama",
  scopeBadge: "33 Modul NestJS · 34 Rute Dashboard",
  heroImage: "/images/redesign/proj-buildflow-erp.jpg",
  repoUrl: "https://github.com/vickyymosafan/fullstack_buildflow-erp",
  repoLabel: "Lihat Repositori BuildFlow",
  stats: [
    {
      value: "12 + 21",
      label: "Modul ERP",
      detail: "12 irisan inti + 21 ekstensi enterprise",
    },
    {
      value: "3-Way",
      label: "Penguncian Pengadaan",
      detail: "PO · Penerimaan Barang · Invoice Vendor",
    },
    {
      value: "NUMERIC(18,4)",
      label: "Presisi Buku Besar",
      detail: "GL double-entry tanpa drift float sama sekali",
    },
    {
      value: "Offline PWA",
      label: "Pelaporan Lapangan",
      detail: "Laporan site, cuaca & antrean foto",
    },
  ],
  storyIntro:
    "Kontraktor konstruksi menengah (50 sampai 300 orang) jarang gagal karena kurang keahlian teknis di lapangan. Margin mereka bocor justru karena lokasi proyek, meja pembelian, gudang, dan kantor keuangan masing-masing jalan di empat spreadsheet terpisah yang baru cocok beberapa minggu setelah material dituang.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "KERETAKAN OPERASIONAL",
      title: "Menutup Jarak antara Eksekusi Lapangan dan Kebenaran Finansial",
      body: "Saat estimator mengunci Bill of Quantities (BOQ) di saat kontrak ditandatangani, setiap Purchase Request, pengiriman ke site, klaim progres subkontraktor, dan jurnal berikutnya harus tetap terikat ke baseline itu. Di setup kontraktor tradisional, supervisor kirim permintaan material lewat chat, gudang mencatat semen manual, dan Keuangan baru sadar ada pemborosan anggaran 14% saat tutup bulan.",
      calloutLabel: "Objektif Utama",
      calloutValue: "Setiap rupiah yang keluar di lokasi langsung bisa dilacak balik ke kode biaya WBS & BOQ yang terkunci.",
    },
    {
      index: "02",
      eyebrow: "ARSITEKTUR SISTEM & DISIPLIN ASYNC",
      title: "Monolit modular dengan CQRS & outbox transaksional",
      body: "Dibangun di dalam workspace pnpm + Turborepo, BuildFlow memadupadankan klien Next.js 15 App Router (web dan PWA offline) dengan REST API CQRS NestJS dan PostgreSQL 16 (kunci UUIDv7, finansial NUMERIC(18,4), kuantitas NUMERIC(14,4)). Efek samping antar-modul—misalnya memposting Goods Receipt ke Inventory sekaligus memicu jurnal akrual di Finance—dipublikasikan lewat tabel domain_outbox PostgreSQL yang diproses asinkron oleh worker Redis 7 + BullMQ.",
      calloutLabel: "Zero Split-Brain",
      calloutValue: "domain_outbox menjamin commit database atomik sebelum BullMQ mengirim event ke modul lain.",
    },
    {
      index: "03",
      eyebrow: "UI/UX ENTERPRISE & GOVERNANCE",
      title: "Data padat yang tetap tenang, akses yang terkendali",
      body: "Manajer konstruksi meninjau ratusan baris BOQ dan antrean persetujuan setiap hari. Alih-alih dashboard neon yang berisik, BuildFlow memakai kontrak desain enterprise Slate-and-Navy yang tenang dengan kode dokumen monospace tabular (PR/PROJ-2026/001, PO/2026/10/0042, JV/2026/10/0123). Akses diatur oleh Triple-Tier RBAC scoping (organization -> branch -> project) dan Segregation of Duties yang ketat, jadi pengaju tidak mungkin menyetujui sendiri PO bernilai tinggi atau pencairan vendor.",
      calloutLabel: "Matriks RBAC + SoD",
      calloutValue: "8 peran operasional · autentikasi Argon2id · MFA Eksekutif · audit log append-only.",
    },
  ],
  designSystem: {
    themeLabel: "Sistem Enterprise Konstruksi dengan Data Padat yang Tenang",
    philosophy:
      "Keterbacaan tinggi untuk sesi keuangan dan engineering yang panjang. Restraint warna menyimpan amber hangat dan crimson redup khusus untuk pemborosan anggaran, variance hold, dan persetujuan yang tertunda.",
    geometryRule: "Radius presisi terstruktur: 4px badge & kontrol, 6px input padat, 8px kartu, border 1px yang tajam.",
    densityRule: "Rail navy gelap 240px yang bisa dilipat + header utilitas 64px yang sticky + gutter grid modular 16px.",
    swatches: [
      { name: "Deep Navy", hex: "#17324D", role: "Rail Navigasi & Chrome Utama", onHex: "#FFFFFF" },
      { name: "Steel Blue", hex: "#2F6B9A", role: "CTA Utama & Seleksi Aktif", onHex: "#FFFFFF" },
      { name: "Off-White Canvas", hex: "#F4F7FA", role: "Permukaan Viewport Aplikasi", onHex: "#17324D" },
      { name: "Slate Ink", hex: "#2D3D4B", role: "Teks Utama & Copy Buku Besar", onHex: "#FFFFFF" },
      { name: "Sage Approved", hex: "#4D8B70", role: "Status 3-Way Matched & Disetujui", onHex: "#FFFFFF" },
      { name: "Amber Warning", hex: "#C18A3A", role: "Menunggu Persetujuan & Alert Threshold", onHex: "#FFFFFF" },
      { name: "Muted Crimson", hex: "#B95B5B", role: "Overrun BOQ & Variance Ditolak", onHex: "#FFFFFF" },
    ],
    typography: [
      {
        role: "Interface & Hierarki",
        family: "Inter",
        usage: "Navigasi, heading modul, form ERP padat, label KPI",
        sample: "Kontrol Proyek Eksekutif · 12 Site Aktif",
      },
      {
        role: "Kode Dokumen & Buku Besar",
        family: "JetBrains Mono",
        usage: "Penomoran PR/PO/JV, kolom mata uang IDR, kuantitas stok (tabular-nums)",
        sample: "PO/2026/10/0042 · IDR 32,000,000,000.0000",
      },
    ],
    uxPrinciples: [
      "Setiap tabel finansial meratakan mata uang ke kanan dengan angka tabular supaya mata tak lelah memindai vertikal.",
      "Antrean persetujuan menampilkan baseline BOQ vs. committed spend secara inline, jadi direktor tak perlu keluar dari drawer review.",
      "Mobile Site Operations beralih ke target sentuh 48px yang besar dengan badge sinkronisasi IndexedDB offline untuk site ber-sinyal lemah.",
      "Aksi destruktif atau posting ke buku besar mewajibkan ringkasan konfirmasi yang menunjukkan dampak debit/kredit persisnya.",
    ],
  },
  uiScreens: [
    {
      id: "buildflow-exec-dashboard",
      tabLabel: "Ringkasan eksekutif",
      title: "Dashboard KPI direktur dan kesehatan proyek",
      routeBadge: "/dashboard · Tangkapan asli",
      summary:
        "Tangkapan asli dashboard direktur: 12 proyek aktif, nilai kontrak IDR 32,0 M, utilisasi anggaran 68%, arus kas bulanan, dan antrean persetujuan dalam satu layar.",
      uxHighlights: [
        "Strip KPI teratas menampilkan nilai kontrak, utilisasi, dan AR jatuh tempo di atas lipatan layar.",
        "Widget persetujuan tertunda menyimpan konteks PO/PR tepat di samping aksi direktur.",
        "Rail kiri Deep Navy mengelompokkan 12 modul inti tanpa membuat layar terasa penuh.",
      ],
    },
    {
      id: "buildflow-mobile-pwa",
      tabLabel: "PWA lapangan",
      title: "Laporan harian site yang tetap jalan saat sinyal hilang",
      routeBadge: "/site-ops/daily-reports · Tangkapan mobile asli",
      summary:
        "Tangkapan mobile asli untuk supervisor di lokasi: form cuaca, jumlah pekerja, catatan progres, dan foto lapangan masuk ke antrean sinkronisasi offline.",
      uxHighlights: [
        "Form satu kolom dengan pemilih cuaca dan status yang besar, nyaman dipakai sambil berdiri.",
        "Draft dan foto disimpan lokal sampai koneksi kembali.",
        "Entri terstruktur langsung masuk ke WBS proyek dan BI eksekutif.",
      ],
    },
    {
      id: "buildflow-process-erd",
      tabLabel: "Proses & ERD",
      title: "Siklus konstruksi enam tahap dan ERD multi-tenant",
      routeBadge: "docs/architecture · Diagram arsitektur asli",
      summary:
        "Dua diagram asli dari dokumentasi BuildFlow: alur nilai kontraktor dari akuisisi sampai closeout, dan ERD konseptual PostgreSQL 16 yang menghubungkan proyek, BOQ, pengadaan, stok, serta buku besar.",
      uxHighlights: [
        "Memetakan setiap serah terima dari lead dan kontrak sampai handover as-built.",
        "Menunjukkan scoping tenant tiga lapis: organisasi, cabang, lalu proyek.",
        "Dipakai bersama oleh handler CQRS NestJS dan skema Prisma/Drizzle.",
      ],
    },
  ],
  workflowTitle: "Alur Kerja ERP Konstruksi dari Hulu ke Hilir",
  workflowSubtitle:
    "Bagaimana satu proyek mengalir lewat 6 fase operasional BuildFlow—dari memenangkan tender sampai menutup rekening akhir dengan buku besar yang seimbang.",
  workflowSteps: [
    {
      step: "01",
      phase: "ACQUIRE",
      title: "Kualifikasi lead, proposal tender & tanda tangan kontrak",
      actor: "Sales / Direktur Komersial",
      userAction:
        "Mencatat inquiry klien di CRM, menyiapkan estimasi tender, dan mengubah proposal yang disetujui menjadi Kontrak Konstruksi formal dengan ketentuan retensi dan milestone penagihan.",
      systemAction:
        "Membuat record proyek ter-scope di bawah organization_id dan branch_id, menghasilkan kode kontrak immutable, dan menyiapkan peran workspace proyek.",
      guarantee: "Semua anggaran dan penagihan di hilir mewarisi nilai kontrak dan aturan retensi yang sudah ditandatangani.",
    },
    {
      step: "02",
      phase: "PLAN",
      title: "Jadwal WBS & baseline BOQ yang dikunci",
      actor: "Project Manager & Quantity Surveyor",
      userAction:
        "Menyusun Work Breakdown Structure (WBS), milestone Gantt, dan anggaran BOQ per item untuk material, tenaga kerja, dan peralatan, lalu mengajukan baseline untuk dikunci Direktur.",
      systemAction:
        "Membekukan snapshot baseline BOQ yang terversioning. Setiap penambahan scope berikutnya wajib lewat Change Order (Addendum) yang terlacak, bukan edit anggaran diam-diam.",
      guarantee: "Pengecekan committed cost selalu membandingkan dengan baseline yang terkunci versinya dan bisa diaudit.",
    },
    {
      step: "03",
      phase: "PROCURE",
      title: "PR -> RFQ -> PO -> penerimaan barang -> 3-way match",
      actor: "Site Engineer, Manajer Pengadaan & Staf Gudang",
      userAction:
        "Site mengajukan Purchase Request yang terikat ke kode biaya WBS; Pengadaan membandingkan penawaran RFQ vendor dan menerbitkan Purchase Order; Gudang mencatat penerimaan barang fisik saat pengiriman tiba.",
      systemAction:
        "Memvalidasi PO + GR + Invoice Vendor dalam toleransi, menambahkan entri immutable ke stock_movements, dan mengantrekan event domain_outbox lewat BullMQ.",
      guarantee: "Segregation of Duties memblokir persetujuan mandiri; invoice yang tak cocok di-hold otomatis sebelum posting AP.",
    },
    {
      step: "04",
      phase: "EXECUTE",
      title: "Laporan harian lapangan PWA offline, checklist QC & log HSE",
      actor: "Site Supervisor & Petugas HSE",
      userAction:
        "Mencatat cuaca harian, kehadiran mandor dan pekerja, progres fisik dalam persen, checklist inspeksi QC, defect NCR, dan foto site langsung dari mobile PWA.",
      systemAction:
        "Mengantrekan entri offline secara lokal saat signal hilang, mengunggah lampiran terenkripsi ke bucket privat S3/R2 (signed URL 15 menit), dan memperbarui progres aktual WBS.",
      guarantee: "Progres lapangan terus terupdate tanpa kehilangan bukti di basement tanpa sinyal atau site terpencil.",
    },
    {
      step: "05",
      phase: "CONTROL",
      title: "Varians biaya, tagihan progres & GL double-entry",
      actor: "Manajer Keuangan & Cost Controller",
      userAction:
        "Meninjau varians Budget vs. Committed vs. Actual secara real-time, membuat invoice Progress Claim klien (AR), menyetujui rilis AP vendor, dan merekonsiliasi arus kas Treasury.",
      systemAction:
        "Memposting Journal Voucher seimbang (JV/...) langsung ke Chart of Accounts di PostgreSQL 16 dengan presisi NUMERIC(18,4) di dalam transaksi Serializable/ACID.",
      guarantee: "Invariant database & domain menegakkan SUM(debit) === SUM(credit) di setiap entri jurnal yang diposting.",
    },
    {
      step: "06",
      phase: "CLOSE",
      title: "Rekening akhir, arsip as-built & serah terima pasca-proyek",
      actor: "Project Director & Document Controller",
      userAction:
        "Menutup punchlist NCR yang masih terbuka, mengarsipkan gambar CAD/BIM As-Built final, melepas penagihan retensi, dan menyelesaikan serah terima plus evaluasi kinerja kontraktor.",
      systemAction:
        "Mengunci periode finansial proyek dari posting mundur, membuat laporan profitabilitas final proyek di BI Eksekutif, dan menyimpan audit trail append-only.",
      guarantee: "Jejak audit regulasi dan finansial yang lengkap terjaga untuk garansi pasca-serah-terima dan pelepasan retensi.",
    },
  ],
  moduleGroups: [
    "All",
    "Operasi Inti",
    "Keuangan & Rantai Pasok",
    "Lapangan, QC & Ekstensi Enterprise",
  ],
  modules: [
    {
      code: "M01",
      name: "Platform Inti, Multi-Tenant RBAC & Audit",
      group: "Operasi Inti",
      summary: "Hierarki organisasi/cabang/proyek, 8 template peran, aturan Segregation of Duties, autentikasi Argon2id, MFA, dan audit log append-only.",
      capabilities: [
        "Isolasi tenant tiga tingkat (organization_id -> branch_id -> project_id)",
        "Approval matrix dengan threshold monetery dan pemeriksaan SoD pembuat != penyetuju",
        "Audit log tahan-tamper yang merekam aktor, IP, diff entitas, dan timestamp",
      ],
    },
    {
      code: "M02",
      name: "CRM, Pipeline Tender & Kontrak",
      group: "Operasi Inti",
      summary: "Direktori klien, siklus bid/proposal, pengelolaan milestone kontrak, dan simulasi eksposur Liquidated Damages (LD).",
      capabilities: [
        "Konversi lead-ke-proposal dengan peluang bid dan pelacakan nilai kontrak",
        "Simulator retensi kontrak, addendum, dan keterlambatan Liquidated Damages (LD)",
        "Provisioning proyek satu klik begitu status kontrak jadi ditandatangani",
      ],
    },
    {
      code: "M03",
      name: "Manajemen Proyek (WBS, Gantt & Milestone)",
      group: "Operasi Inti",
      summary: "Work Breakdown Structure hierarkis yang menghubungkan baseline jadwal, progres fisik dalam persen, dan deliverable milestone.",
      capabilities: [
        "Pohon WBS multi-level yang terikat ke kode biaya BOQ dan progres harian site",
        "Varians jadwal baseline vs. aktual dan gerbang penyelesaian milestone",
        "Penugasan roster tim proyek dengan visibilitas ter-scope per cabang/site",
      ],
    },
    {
      code: "M04",
      name: "Estimasi Biaya & Kontrol BOQ",
      group: "Keuangan & Rantai Pasok",
      summary: "Penguncian baseline Bill of Quantities per item, varians Budget vs. Committed vs. Actual real-time, dan Change Order formal.",
      capabilities: [
        "Baseline BOQ terkunci versinya yang mencegah drift anggaran tanpa persetujuan",
        "Cek anggaran pra-commit otomatis di setiap Purchase Request",
        "Alur kerja Change Order / Variation yang merevisi plafon kontrak dan anggaran",
      ],
    },
    {
      code: "M05",
      name: "Pengadaan, RFQ Bidding & 3-Way Matching",
      group: "Keuangan & Rantai Pasok",
      summary: "Rantai procure-to-pay lengkap dari PR dan perbandingan RFQ vendor sampai PO, Penerimaan Barang, dan verifikasi invoice 3-arah otomatis.",
      capabilities: [
        "Perbandingan penawaran vendor berdampingan dan riwayat rating vendor",
        "3-way match ketat yang membandingkan PO, Penerimaan Barang, dan Invoice Vendor",
        "Status hold otomatis & eskalasi saat harga atau kuantitas melewati toleransi",
      ],
    },
    {
      code: "M06",
      name: "Inventori & Buku Besar Stok Multi-Gudang",
      group: "Keuangan & Rantai Pasok",
      summary: "Pelacakan depot pusat dan gudang site proyek yang digerakkan oleh ledger stock_movements immutable yang append-only.",
      capabilities: [
        "Ledger stock_movements immutable (GR Masuk, Site Issue, Transfer Antar-Site)",
        "Valuasi stok real-time dan alert reorder stok menipis per site",
        "Nol penimpaan saldo diam-diam—koreksi diposting sebagai entri penyesuaian yang diaudit",
      ],
    },
    {
      code: "M07",
      name: "Keuangan, GL Double-Entry & Treasury",
      group: "Keuangan & Rantai Pasok",
      summary: "Chart of Accounts, Journal Voucher double-entry otomatis, progress billing AR, pencairan AP, dan P&L proyek.",
      capabilities: [
        "Ledger double-entry yang menegakkan SUM(debit) === SUM(credit) dengan NUMERIC(18,4)",
        "Akrual otomatis dari Goods Receipt yang disetujui & klaim subkontraktor",
        "Dashboard profitabilitas proyek, aging AR/AP, dan proyeksi arus kas Treasury",
      ],
    },
    {
      code: "M08",
      name: "HR, Workforce & Timesheet Proyek",
      group: "Operasi Inti",
      summary: "Direktori karyawan & mandor site, log kehadiran site, alur cuti, dan alokasi biaya tenaga kerja balik ke WBS proyek.",
      capabilities: [
        "Timesheet proyek harian yang membebankan jam kerja langsung ke kode biaya WBS",
        "Kehadiran, lembur, dan persetujuan cuti yang selaras dengan kalender site",
        "Akses berbasis peran yang menyinkronkan profil HR dengan scope otorisasi ERP",
      ],
    },
    {
      code: "M09",
      name: "Site Operations PWA Offline & Laporan Harian",
      group: "Lapangan, QC & Ekstensi Enterprise",
      summary: "Alur kerja Daily Site Report (DSR) mobile-first yang dibangun untuk lingkungan konstruksi offline dengan bukti foto dan pemulihan sinkronisasi.",
      capabilities: [
        "Merekam cuaca, jumlah tenaga kerja, jam peralatan, dan log naratif site",
        "Penyimpanan draft offline dengan retry latar otomatis begitu sinyal kembali",
        "Penyimpanan foto S3/R2 privat yang disajikan lewat signed URL berumur pendek (<= 15 menit)",
      ],
    },
    {
      code: "M10",
      name: "Document Control, QC/HSE & BI Eksekutif",
      group: "Lapangan, QC & Ekstensi Enterprise",
      summary: "Gambar CAD/BIM dan submittal terversioning, checklist inspeksi QC, pelacakan defect NCR, laporan insiden HSE, dan analitik BI.",
      capabilities: [
        "Kontrol revisi gambar, submittal RFI, dan pak closeout As-Built",
        "Checklist QC, Non-Conformance Reports (NCR), dan kepatuhan keselamatan HSE",
        "Rollup BI Direktur lintas portofolio untuk margin, S-curves, dan proyeksi kas",
      ],
    },
    {
      code: "EXT",
      name: "21 Enterprise Extensions (BIM, Subkontraktor, Peralatan, DR)",
      group: "Lapangan, QC & Ekstensi Enterprise",
      summary: "Vertical extensions khusus yang terverifikasi di repositori untuk perusahaan konstruksi berskala besar.",
      capabilities: [
        "BIM 4D/5D Clash Check & topik issue BCF, Photogrammetry, & IoT Gateway",
        "Portal Subkontraktor & Vendor, Maintenance Peralatan, & pelacakan Precast",
        "Joint Operations, Closeout/Handover, Sustainability, & drill Disaster Recovery PITR",
      ],
    },
  ],
  architecture: [
    { id: "bf-web", label: "Next.js 15 + Offline PWA", sublabel: "34 Rute · UI Enterprise yang Tenang", layer: "client" },
    { id: "bf-api", label: "NestJS CQRS REST API", sublabel: "33 Modul · Triple-Tier RBAC", layer: "orchestration" },
    { id: "bf-outbox", label: "Redis 7 + BullMQ Outbox", sublabel: "Relai Event domain_outbox", layer: "ai" },
    { id: "bf-db", label: "PostgreSQL 16 + S3/R2", sublabel: "UUIDv7 · GL NUMERIC(18,4)", layer: "data" },
  ],
  invariants: [
    {
      title: "Akuntansi Double-Entry yang Seimbang",
      category: "Integritas Finansial",
      detail: "Setiap entri jurnal mewajibkan SUM(debit) === SUM(credit) dalam aritmetika PostgreSQL NUMERIC(18,4)—nol drift pembulatan floating-point.",
    },
    {
      title: "Pengiriman Event Transactional Outbox",
      category: "Keandalan Async",
      detail: "Event domain ditulis ke domain_outbox di dalam transaksi SQL yang sama persis dengan mutasi state, sebelum BullMQ meneruskan update antar-modul.",
    },
    {
      title: "Segregation of Duties (SoD) & Triple-Tier RBAC",
      category: "Governance Keamanan",
      detail: "Setiap query menegakkan scoping organization_id -> branch_id -> project_id, kredensial Argon2id, MFA Eksekutif, dan aturan larangan menyetujui diri sendiri.",
    },
    {
      title: "Ledger Stok & Audit yang Immutable",
      category: "Auditabilitas",
      detail: "stock_movements dan audit_logs strictly append-only; penyesuaian dan pembalikan inventori membuat record baru yang bisa dilacak.",
    },
  ],
  techStack: [
    "Next.js 15 App Router",
    "NestJS CQRS",
    "TypeScript",
    "PostgreSQL 16",
    "Prisma / Drizzle",
    "Redis 7 + BullMQ",
    "MinIO / R2 S3",
    "Turborepo + pnpm",
    "Offline PWA",
    "OpenAPI 3.1",
  ],
};
