import type { ExperienceItem } from "@/domain/portfolio";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "destino",
    index: "01",
    role: "Engineer Pengembangan Web",
    company: "Destino Copytrade",
    period: "Okt 2026 - Des 2026",
    locationOrMode: "Pekerja lepas - Remote - Web fintech",
    image: "/images/redesign/proj-destino-copytrade.webp",
    summary:
      "Kerja sama sama founder Al Fikri buat company profile 5 halaman dan portal transparansi keuangan buat operasi copytrading TMGM, lengkap sama ticker pasar langsung dan simulator risiko interaktif.",
    highlights: [
      "Kirim 5 halaman responsif (Beranda, Strategi Trading, Kinerja Terverifikasi & Ledger PnL, Kalkulator Risiko Interaktif, Testimoni Klien) dengan Next.js 16 dan React 19.",
      "Bangun API route Next.js buat nyajikan ticker pasar langsung dan feed performa Myfxbook dengan snapshot fallback deterministik biar tetap available.",
      "Bikin simulator lot-sizing, multiplier, dan drawdown interaktif biar investor bisa nilai eksposur risiko secara transparan.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "API Routes", "Myfxbook"],
    links: [{ label: "destinocopytrade.com", href: "https://destinocopytrade.com/", kind: "live" }],
  },
  {
    id: "mql5",
    index: "02",
    role: "Pengembang Trading Algoritmik",
    company: "MQL5 Algo Trading",
    period: "Jan 2026 - Des 2026",
    locationOrMode: "Pekerja lepas - Remote - Tooling kuantitatif",
    image: "/images/redesign/proj-mcp-craftrig.webp",
    summary:
      "Rancang, terbitkan, dan rawat 11 produk trading algoritmik MetaTrader 5 komersial buat trader ritel internasional, dengan rating pelanggan 5.0 / 5.0.",
    highlights: [
      "Terbitkan 11 produk komersial di MQL5 Market resmi (2 Expert Advisor otomatis dan 9 indikator teknis kustom).",
      "Bangun eksekusi order deterministik, position sizing, dan kontrol risiko drawdown dalam C++/MQL5.",
      "Jaga rating global 5.0 / 5.0 lewat dukungan teknis yang responsif, perbaikan bug berkelanjutan, dan siklus rilis yang bersih.",
    ],
    stack: ["MQL5", "C++", "MetaTrader 5", "Risk Controls", "Release Engineering"],
    links: [
      {
        label: "Profil MQL5",
        href: "https://www.mql5.com/en/users/vickymosafan",
        kind: "profile",
      },
    ],
  },
  {
    id: "posyandu",
    index: "03",
    role: "Pengembang Web Full-Stack",
    company: "Universitas Muhammadiyah Jember - Digital Posyandu",
    period: "Jul 2025 - Agu 2026",
    locationOrMode: "Pekerja lepas - Jember, Jawa Timur - Hybrid - HAKI terdaftar",
    image: "/images/redesign/proj-digital-posyandu.webp",
    summary:
      "Bangun PWA pemantauan kesehatan lansia offline-first - terdaftar resmi sebagai Hak Cipta Kekayaan Intelektual (HAKI / DJKI) - dengan QR ID pasien, klasifikasi risiko klinis, dan REST API yang teruji.",
    highlights: [
      "Catat BMI, tekanan darah, kolesterol, asam urat, dan gula darah dengan klasifikasi risiko klinis otomatis, pemindaian QR pasien, serta analitik tren Recharts.",
      "Bangun REST API Express.js + TypeScript dengan Prisma, PostgreSQL, autentikasi JWT cookie httpOnly, RBAC Admin & Petugas Kesehatan, validasi Zod, dan suite Jest/Supertest.",
      "Terapkan persistensi offline IndexedDB Dexie.js biar petugas kesehatan lapangan bisa catat pemeriksaan dengan andal tanpa koneksi mobile.",
    ],
    stack: ["Next.js", "Express.js", "TypeScript", "Prisma", "PostgreSQL", "Dexie.js", "Jest"],
    links: [
      { label: "Demo langsung", href: "https://posyandu-digital.vercel.app", kind: "live" },
      {
        label: "Catatan IP (PDKI)",
        href: "https://pdki-indonesia.dgip.go.id/detail/e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        kind: "profile",
      },
      { label: "Frontend", href: "https://github.com/vickyymosafan/fe_posyandu-digital", kind: "github" },
      { label: "Backend", href: "https://github.com/vickyymosafan/be_posyandu-digital", kind: "github" },
    ],
  },
  {
    id: "antosa",
    index: "04",
    role: "Magang Pengembang Web Full-Stack",
    company: "PT Antosa Architect",
    period: "Apr 2025 - Jul 2025",
    locationOrMode: "Magang - Jember, Jawa Timur - Hybrid",
    image: "/images/redesign/icon-architecture-building.webp",
    summary:
      "Bangun SIM Architect, platform manajemen proyek arsitektur dengan 3 peran, dan situs perusahaan berbasis PHP MVC kustom dengan deployment Railway otomatis.",
    highlights: [
      "Kirim alur kerja 3 peran (Admin, Staf Proyek, Klien) yang mencakup pelacakan milestone, log audit verifikasi Bill of Quantities & Cost Estimate, vault desain, dan kuota revisi.",
      "Rancang database MySQL 10 tabel ternormalisasi yang diperkuat dengan hashing password, regenerasi sesi, dan log audit login.",
      "Rilis situs perusahaan pakai PHP MVC kustom dan Tailwind CSS dengan pipeline CI/CD GitHub-to-Railway otomatis.",
    ],
    stack: ["PHP", "Custom MVC", "MySQL", "Tailwind CSS", "Railway CI/CD"],
    links: [
      { label: "GitHub", href: "https://github.com/vickyymosafan/antosa-architect", kind: "github" },
    ],
  },
  {
    id: "mandiri",
    index: "05",
    role: "Magang Virtual Pengembang Aplikasi Mobile",
    company: "PT Bank Mandiri (Persero) Tbk. x Rakamin Academy",
    period: "Feb 2025 - Mar 2025",
    locationOrMode: "Magang virtual - Remote - Android / Kotlin",
    image: "/images/redesign/icon-mobile-kotlin.webp",
    summary:
      "Bangun klien Android native NewsApp dalam Kotlin yang terhubung ke REST API berita eksternal, lengkap dengan unit testing otomatis dan alur merge GitLab terstruktur.",
    highlights: [
      "Kembangkan klien Android native NewsApp dalam Kotlin yang nyambung ke endpoint REST berita langsung dengan pemisahan repository yang bersih.",
      "Terapkan unit testing otomatis, penanganan status jaringan yang tangguh, dan alur merge request GitLab yang disiplin.",
    ],
    stack: ["Kotlin", "Android", "REST API", "Unit Testing", "GitLab"],
    links: [],
  },
];
