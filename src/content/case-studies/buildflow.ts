import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const BUILDFLOW_CASE_STUDY: CaseStudyRecord = {
  slug: "buildflow-erp",
  index: "01",
  title: "BuildFlow Construction ERP",
  shortTitle: "BuildFlow ERP",
  subtitle: "12 slice vertikal inti + 21 ekstensi enterprise, dibikin buat kontraktor menengah",
  tagline:
    "Nyatuin baseline anggaran Bill of Quantities (BOQ), pencocokan procurement 3 arah, buku besar stok multi-gudang, laporan harian lapangan PWA offline, dan akuntansi double-entry dalam satu ruang kerja enterprise yang tenang.",
  category: "ERP Konstruksi Enterprise",
  year: "2026",
  role: "Arsitek Full-Stack & Desainer UI/UX Utama",
  scopeBadge: "33 Modul NestJS · 34 Rute Dashboard",
  heroImage: "/images/redesign/proj-buildflow-erp.jpg",
  repoUrl: "https://github.com/vickyymosafan/fullstack_buildflow-erp",
  repoLabel: "Cek repo BuildFlow di GitHub",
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
    "Kontraktor menengah (50 sampai 300 orang) jarang jatuh gara-gara kurang skill teknis di lapangan. Margin mereka bocor justru karena lokasi proyek, meja pembelian, gudang, dan kantor keuangan jalan sendiri-sendiri di empat spreadsheet terpisah—baru ketahuan cocoknya beberapa minggu setelah material dituang.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "KERETAKAN OPERASIONAL",
      title: "Nutup Jarak antara Eksekusi Lapangan dan Kebenaran Finansial",
      body: "Begitu estimator ngunci Bill of Quantities (BOQ) di titik kontrak ditandatangani, setiap Purchase Request, pengiriman ke site, klaim progres subkontraktor, dan jurnal sesudahnya harus tetap nyambung ke baseline itu. Di setup kontraktor tradisional, supervisor minta material lewat chat, gudang nyatet semen manual, dan Keuangan baru sadar ada pemborosan anggaran 14% pas tutup bulan.",
      calloutLabel: "Objektif Utama",
      calloutValue: "Tiap rupiah yang keluar di lokasi bisa langsung dilacak balik ke kode biaya WBS & BOQ yang udah dikunci.",
    },
    {
      index: "02",
      eyebrow: "ARSITEKTUR SISTEM & DISIPLIN ASYNC",
      title: "Monolit modular dengan CQRS & outbox transaksional",
      body: "BuildFlow dibangun di workspace pnpm + Turborepo, nyambungin klien Next.js 15 App Router (web plus PWA offline) dengan REST API CQRS NestJS dan PostgreSQL 16 (kunci UUIDv7, finansial NUMERIC(18,4), kuantitas NUMERIC(14,4)). Efek samping antar-modul—misalnya posting Goods Receipt ke Inventory sekaligus micu jurnal akrual di Finance—dilempar lewat tabel domain_outbox PostgreSQL yang diproses async oleh worker Redis 7 + BullMQ.",
      calloutLabel: "Zero Split-Brain",
      calloutValue: "domain_outbox njamin commit database tetap atomik sebelum BullMQ ngirim event ke modul lain.",
    },
    {
      index: "03",
      eyebrow: "UI/UX ENTERPRISE & GOVERNANCE",
      title: "Data padat tapi tetap tenang, akses yang terkendali",
      body: "Manajer konstruksi nge-review ratusan baris BOQ dan antrean persetujuan tiap hari. Daripada dashboard neon yang berisik, BuildFlow pakai kontrak desain enterprise Slate-and-Navy yang tenang dengan kode dokumen monospace tabular (PR/PROJ-2026/001, PO/2026/10/0042, JV/2026/10/0123). Akses diatur Triple-Tier RBAC scoping (organization -> branch -> project) dan Segregation of Duties yang ketat, jadi pengaju nggak mungkin nyetujuin sendiri PO bernilai tinggi atau pencairan vendor.",
      calloutLabel: "Matriks RBAC + SoD",
      calloutValue: "8 peran operasional · autentikasi Argon2id · MFA Eksekutif · audit log append-only.",
    },
  ],
  designSystem: {
    themeLabel: "Sistem enterprise konstruksi dengan data padat yang tetap tenang",
    philosophy:
      "Keterbacaan tinggi buat sesi keuangan dan engineering yang panjang. Warnanya nahan diri—amber hangat dan crimson redup cuma dipakai buat pemborosan anggaran, variance hold, dan persetujuan yang masih nyangkut.",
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
      "Tabel finansial nomor duitnya rata kanan dengan angka tabular, jadi mata nggak cepat lelah waktu nyisir kolom vertikal.",
      "Antrean persetujuan nampilin baseline BOQ vs. committed spend inline, jadi direktur nggak perlu keluar dari drawer review.",
      "Mobile Site Operations ganti ke target sentuh 48px yang gede, plus badge sinkronisasi IndexedDB offline buat site bersinyal lemah.",
      "Aksi destruktif atau posting ke buku besar wajib lewat ringkasan konfirmasi yang nunjukin dampak debit/kredit persisnya.",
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
        "Strip KPI paling atas nampilin nilai kontrak, utilisasi, dan AR jatuh tempo tanpa perlu scroll.",
        "Widget persetujuan tertunda nyimpen konteks PO/PR persis di sebelah aksi direktur.",
        "Rail kiri Deep Navy ngelompokin 12 modul inti, tapi layar tetap nggak berasa penuh.",
      ],
    },
    {
      id: "buildflow-mobile-pwa",
      tabLabel: "PWA lapangan",
      title: "Laporan harian site yang tetap jalan saat sinyal hilang",
      routeBadge: "/site-ops/daily-reports · Tangkapan mobile asli",
      summary:
        "Tangkapan mobile asli buat supervisor di lokasi: form cuaca, jumlah pekerja, catatan progres, dan foto lapangan langsung masuk antrean sinkronisasi offline.",
      uxHighlights: [
        "Form satu kolom dengan pemilih cuaca dan status yang gede, enak dipakai sambil berdiri.",
        "Draft dan foto disimpan lokal sampai koneksi balik.",
        "Entri terstruktur langsung nyambung ke WBS proyek dan BI eksekutif.",
      ],
    },
    {
      id: "buildflow-process-erd",
      tabLabel: "Proses & ERD",
      title: "Siklus konstruksi enam tahap dan ERD multi-tenant",
      routeBadge: "docs/architecture · Diagram arsitektur asli",
      summary:
        "Dua diagram asli dari dokumentasi BuildFlow: alur nilai kontraktor dari akuisisi sampai closeout, dan ERD konseptual PostgreSQL 16 yang nyambungin proyek, BOQ, procurement, stok, serta buku besar.",
      uxHighlights: [
        "Ngasih lihat tiap serah terima, dari lead dan kontrak sampai handover as-built.",
        "Nunjukin scoping tenant tiga lapis: organisasi, cabang, lalu proyek.",
        "Dipakai bareng sama handler CQRS NestJS dan skema Prisma/Drizzle.",
      ],
    },
  ],
  workflowTitle: "Alur kerja ERP konstruksi dari hulu ke hilir",
  workflowSubtitle:
    "Gimana satu proyek ngalir lewat 6 fase operasional BuildFlow—dari menangin tender sampai nutup rekening akhir dengan buku besar yang tetap balance.",
  workflowSteps: [
    {
      step: "01",
      phase: "ACQUIRE",
      title: "Kualifikasi lead, proposal tender & tanda tangan kontrak",
      actor: "Sales / Direktur Komersial",
      userAction:
        "Nyatet inquiry klien di CRM, nyiapin estimasi tender, lalu ngubah proposal yang disetujui jadi Kontrak Konstruksi formal lengkap dengan ketentuan retensi dan milestone penagihan.",
      systemAction:
        "Bikin record proyek yang udah ter-scope di bawah organization_id dan branch_id, nerbitin kode kontrak immutable, dan nyiapin peran workspace proyek.",
      guarantee: "Semua anggaran dan penagihan di hilir ikut nilai kontrak plus aturan retensi yang udah ditandatangani.",
    },
    {
      step: "02",
      phase: "PLAN",
      title: "Jadwal WBS & baseline BOQ yang dikunci",
      actor: "Project Manager & Quantity Surveyor",
      userAction:
        "Nyusun Work Breakdown Structure (WBS), milestone Gantt, dan anggaran BOQ per item buat material, tenaga kerja, dan peralatan—abis itu ngajuin baseline buat dibekukan Direktur.",
      systemAction:
        "Ngebekuin snapshot baseline BOQ yang terversioning. Tambahan scope berikutnya wajib lewat Change Order (Addendum) yang terlacak, bukan edit anggaran diam-diam.",
      guarantee: "Pengecekan committed cost selalu ngebandingin ke baseline yang versinya udah dikunci dan bisa diaudit.",
    },
    {
      step: "03",
      phase: "PROCURE",
      title: "PR -> RFQ -> PO -> penerimaan barang -> 3-way match",
      actor: "Site Engineer, Manajer Pengadaan & Staf Gudang",
      userAction:
        "Site ngajuin Purchase Request yang nyangkut ke kode biaya WBS; Procurement ngebandingin penawaran RFQ vendor dan nerbitin Purchase Order; Gudang nyatet penerimaan barang fisik begitu kiriman dateng.",
      systemAction:
        "Ngecek PO + GR + Invoice Vendor masih di dalam toleransi, nambah entri immutable ke stock_movements, dan nyuruh event domain_outbox masuk antrean lewat BullMQ.",
      guarantee: "Segregation of Duties ngeblokir persetujuan mandiri; invoice yang nggak cocok di-hold otomatis sebelum posting AP.",
    },
    {
      step: "04",
      phase: "EXECUTE",
      title: "Laporan harian lapangan PWA offline, checklist QC & log HSE",
      actor: "Site Supervisor & Petugas HSE",
      userAction:
        "Nyatet cuaca harian, kehadiran mandor dan pekerja, progres fisik dalam persen, checklist inspeksi QC, defect NCR, dan foto site langsung dari mobile PWA.",
      systemAction:
        "Ngasih antre entri offline secara lokal pas sinyal hilang, ngunggah lampiran terenkripsi ke bucket privat S3/R2 (signed URL 15 menit), dan update progres aktual WBS.",
      guarantee: "Progres lapangan tetap ke-update tanpa kehilangan bukti, entah di basement tanpa sinyal atau site terpencil.",
    },
    {
      step: "05",
      phase: "CONTROL",
      title: "Varians biaya, tagihan progres & GL double-entry",
      actor: "Manajer Keuangan & Cost Controller",
      userAction:
        "Nge-review varians Budget vs. Committed vs. Actual secara real-time, bikin invoice Progress Claim klien (AR), nyetujuin rilis AP vendor, dan merekonsiliasi arus kas Treasury.",
      systemAction:
        "Ngepost Journal Voucher seimbang (JV/...) langsung ke Chart of Accounts di PostgreSQL 16 dengan presisi NUMERIC(18,4) di dalam transaksi Serializable/ACID.",
      guarantee: "Invariant database & domain ngejaga SUM(debit) === SUM(credit) di tiap entri jurnal yang diposting.",
    },
    {
      step: "06",
      phase: "CLOSE",
      title: "Rekening akhir, arsip as-built & serah terima pasca-proyek",
      actor: "Project Director & Document Controller",
      userAction:
        "Nutup punchlist NCR yang masih kebuka, ngarsipin gambar CAD/BIM As-Built final, ngelepas penagihan retensi, dan beresin serah terima plus evaluasi kinerja kontraktor.",
      systemAction:
        "Ngunci periode finansial proyek dari posting mundur, bikin laporan profitabilitas final proyek di BI Eksekutif, dan nyimpen audit trail append-only.",
      guarantee: "Jejak audit regulasi dan finansial tetap lengkap buat garansi pasca-serah-terima dan pelepasan retensi.",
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
      summary: "Hierarki organisasi -> cabang -> proyek, 8 template peran, aturan Segregation of Duties, autentikasi Argon2id, MFA, dan audit log yang append-only.",
      capabilities: [
        "Isolasi tenant tiga tingkat (organization_id -> branch_id -> project_id)",
        "Approval matrix dengan threshold moneter plus cek SoD pembuat != penyetuju",
        "Audit log tahan-tamper yang nyatet aktor, IP, diff entitas, dan timestamp",
      ],
    },
    {
      code: "M02",
      name: "CRM, Pipeline Tender & Kontrak",
      group: "Operasi Inti",
      summary: "Direktori klien, siklus bid/proposal, milestone kontrak, dan simulasi eksposur Liquidated Damages (LD).",
      capabilities: [
        "Ubah lead jadi proposal, lengkap dengan peluang bid dan pelacakan nilai kontrak",
        "Simulator retensi kontrak, addendum, dan keterlambatan Liquidated Damages (LD)",
        "Provisioning proyek sekali klik begitu kontrak ditandatangani",
      ],
    },
    {
      code: "M03",
      name: "Manajemen Proyek (WBS, Gantt & Milestone)",
      group: "Operasi Inti",
      summary: "Work Breakdown Structure hierarkis yang nyambungin baseline jadwal, progres fisik dalam persen, dan deliverable milestone.",
      capabilities: [
        "Pohon WBS multi-level yang nyambung ke kode biaya BOQ dan progres harian site",
        "Varians jadwal baseline vs. aktual plus gerbang penyelesaian milestone",
        "Penugasan roster tim proyek dengan visibilitas ter-scope per cabang/site",
      ],
    },
    {
      code: "M04",
      name: "Estimasi Biaya & Kontrol BOQ",
      group: "Keuangan & Rantai Pasok",
      summary: "Ngunci baseline Bill of Quantities per item, ngecek varians Budget vs. Committed vs. Actual real-time, dan Change Order formal.",
      capabilities: [
        "Baseline BOQ yang versinya dikunci, jadi anggaran nggak bisa drift tanpa persetujuan",
        "Cek anggaran pra-commit otomatis di tiap Purchase Request",
        "Alur kerja Change Order / Variation yang merevisi plafon kontrak dan anggaran",
      ],
    },
    {
      code: "M05",
      name: "Procurement, RFQ Bidding & 3-Way Matching",
      group: "Keuangan & Rantai Pasok",
      summary: "Rantai procure-to-pay lengkap: dari PR dan perbandingan RFQ vendor sampai PO, Penerimaan Barang, dan verifikasi invoice 3 arah yang otomatis.",
      capabilities: [
        "Perbandingan penawaran vendor berdampingan plus riwayat rating vendor",
        "3-way match ketat yang ngebandingin PO, Penerimaan Barang, dan Invoice Vendor",
        "Status hold otomatis & eskalasi begitu harga atau kuantitas lewat toleransi",
      ],
    },
    {
      code: "M06",
      name: "Inventori & Buku Besar Stok Multi-Gudang",
      group: "Keuangan & Rantai Pasok",
      summary: "Pelacakan depot pusat dan gudang site proyek, digerakkan ledger stock_movements immutable yang append-only.",
      capabilities: [
        "Ledger stock_movements immutable (GR Masuk, Site Issue, Transfer Antar-Site)",
        "Valuasi stok real-time plus alert reorder stok menipis per site",
        "Nggak ada penimpaan saldo diam-diam—koreksi diposting sebagai entri penyesuaian yang diaudit",
      ],
    },
    {
      code: "M07",
      name: "Keuangan, GL Double-Entry & Treasury",
      group: "Keuangan & Rantai Pasok",
      summary: "Chart of Accounts, Journal Voucher double-entry otomatis, progress billing AR, pencairan AP, dan P&L proyek.",
      capabilities: [
        "Ledger double-entry yang ngejaga SUM(debit) === SUM(credit) dengan NUMERIC(18,4)",
        "Akrual otomatis dari Goods Receipt yang disetujui & klaim subkontraktor",
        "Dashboard profitabilitas proyek, aging AR/AP, dan proyeksi arus kas Treasury",
      ],
    },
    {
      code: "M08",
      name: "HR, Workforce & Timesheet Proyek",
      group: "Operasi Inti",
      summary: "Direktori karyawan & mandor site, log kehadiran site, alur cuti, dan alokasi biaya tenaga kerja yang balik ke WBS proyek.",
      capabilities: [
        "Timesheet proyek harian yang mbebankan jam kerja langsung ke kode biaya WBS",
        "Kehadiran, lembur, dan persetujuan cuti yang nyambung sama kalender site",
        "Akses berbasis peran yang nyinkronin profil HR dengan scope otorisasi ERP",
      ],
    },
    {
      code: "M09",
      name: "Site Operations PWA Offline & Laporan Harian",
      group: "Lapangan, QC & Ekstensi Enterprise",
      summary: "Alur kerja Daily Site Report (DSR) mobile-first yang dibikin buat lingkungan konstruksi offline, lengkap dengan bukti foto dan pemulihan sinkronisasi.",
      capabilities: [
        "Nyatet cuaca, jumlah tenaga kerja, jam peralatan, dan log naratif site",
        "Draft disimpan offline dengan retry latar otomatis begitu sinyal balik",
        "Foto disimpan di S3/R2 privat dan disajikan lewat signed URL umur pendek (<= 15 menit)",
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
        "Rollup BI Direktur lintas portofolio buat margin, S-curves, dan proyeksi kas",
      ],
    },
    {
      code: "EXT",
      name: "21 Enterprise Extensions (BIM, Subkontraktor, Peralatan, DR)",
      group: "Lapangan, QC & Ekstensi Enterprise",
      summary: "Ekstensi vertikal khusus yang udah diverifikasi di repo buat perusahaan konstruksi skala besar.",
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
      detail: "Tiap entri jurnal wajib lolos SUM(debit) === SUM(credit) dalam aritmetika PostgreSQL NUMERIC(18,4)—nol drift pembulatan floating-point.",
    },
    {
      title: "Pengiriman Event Transactional Outbox",
      category: "Keandalan Async",
      detail: "Event domain ditulis ke domain_outbox di transaksi SQL yang sama persis dengan mutasi state, barulah BullMQ nerusin update ke modul lain.",
    },
    {
      title: "Segregation of Duties (SoD) & Triple-Tier RBAC",
      category: "Governance Keamanan",
      detail: "Tiap query ngejaga scoping organization_id -> branch_id -> project_id, kredensial Argon2id, MFA Eksekutif, dan aturan larangan nyetujuin diri sendiri.",
    },
    {
      title: "Ledger Stok & Audit yang Immutable",
      category: "Auditabilitas",
      detail: "stock_movements dan audit_logs strictly append-only; penyesuaian dan pembalikan inventori bikin record baru yang bisa dilacak.",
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
