import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const NEXAPIP_CASE_STUDY: CaseStudyRecord = {
  slug: "nexapip-marketplace",
  index: "03",
  title: "NexaPip Marketplace",
  shortTitle: "NexaPip Marketplace",
  subtitle: "Toko Expert Advisor MetaTrader 5 (.ex5) Indonesia · Binary Vault IDR Lifetime dengan SHA-256",
  tagline:
    "Marketplace 4-layer yang rapi dengan Next.js 16 + Prisma 7 + PostgreSQL, menggantikan sewa bot lewat chat yang opak dengan transparansi 99.9% Real Tick dari Strategy Tester, checkout Lifetime IDR via Mayar, dan vault .ex5 privat yang tervalidasi kriptografis.",
  category: "Fintech & Marketplace Algorithmic Trading",
  year: "2026",
  role: "Creator, Arsitek Full-Stack & Desainer UI Kuantitatif",
  scopeBadge: "4 Layer Bersih · 7 Model Prisma · 15 API Routes",
  heroImage: "/images/redesign/proj-nexapip-marketplace.jpg",
  repoUrl: "https://github.com/vickyymosafan/nexapip-marketplace",
  repoLabel: "Lihat repositori NexaPip",
  stats: [
    {
      value: "Lifetime",
      label: "Model Bayar Sekali IDR",
      detail: "Tanpa langganan · Update gratis",
    },
    {
      value: "SHA-256",
      label: "Vault Binary .ex5",
      detail: "Disimpan di luar public/ dengan audit header",
    },
    {
      value: "99.9%",
      label: "Metrik Real Tick",
      detail: "PF, DD, Win Rate, Sharpe & Equity SVG",
    },
    {
      value: "Mayar IDR",
      label: "Checkout Lokal",
      detail: "QRIS · E-Wallet · Virtual Account",
    },
  ],
  storyIntro:
    "Trader algorithmic Indonesia yang beli Expert Advisor MetaTrader 5 menghadapi pasar yang rusak: bot tak terverifikasi yang dijual lewat DM Telegram, langganan bulanan yang agresif, bukti drawdown dari Strategy Tester yang tidak ada, dan jaminan nol bahwa file yang diterima benar-benar binary .ex5 hasil compile asli.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "KRISIS KEPERCAYAAN TRADER",
      title: "Mengganti Sewa Bot Lewat Grup Chat dengan Kepemilikan Lifetime yang Terverifikasi",
      body: "NexaPip mendesain ulang perdagangan EA khusus untuk trader Indonesia (lang='id', harga Rupiah). Setiap Expert Advisor yang terdaftar menampilkan telemetri MT5 Strategy Tester yang transparan—Net Profit %, Max Drawdown %, Profit Factor, Win Rate %, Sharpe Ratio, Recovery Factor, Total Trades, equity curve, dan disclosure parameter input—dipadukan dengan kepemilikan Lifetime IDR sekali bayar lewat Mayar (QRIS, E-Wallet, Virtual Account).",
      calloutLabel: "Janji ke Pembeli",
      calloutValue: "Bayar sekali dalam IDR · Akses /library permanen · Update versi & preset .set gratis seumur hidup.",
    },
    {
      index: "02",
      eyebrow: "ARSITEKTUR 4-LAYER BERSIH",
      title: "Aturan domain tanpa framework & inspeksi kriptografis .ex5",
      body: "Dibangun di atas Next.js 16 App Router, React 19, Prisma 7 (@prisma/adapter-pg), dan PostgreSQL, codebase ini memisahkan src/domain, src/application, src/infrastructure, dan src/app secara ketat. Keamanan inti hidup di logika domain murni: inspectEx5Binary menolak .ex4/.mq4 (MT4) dan upload source .mq5/.mqh, memindai kode MQL yang menyamar (#property, OnTick, OnInit), memverifikasi batas 64B–50MB dan magic header MetaEditor 5 (EX5\\0 / MQL5 / MZ), meng-hash dengan SHA-256, lalu menulis file ke ./storage/ex5/ privat yang berada jauh di luar public/.",
      calloutLabel: "Nol Kebocoran Publik",
      calloutValue: "Route streaming ter-autentikasi memverifikasi kepemilikan Order yang sudah dibayar & mencatat DownloadLog sebelum byte dikirim.",
    },
    {
      index: "03",
      eyebrow: "KERAJINAN UI/UX GAYA TRADING-DESK",
      title: "Orvyn Charcoal permanen & Presisi Chartreuse-Lime",
      body: "Didesain seperti terminal kuantitatif institusional—kanvas berlapis Orvyn Charcoal (#090A09), hairline runcing (#1F231F / #2D332C), trigger eksekusi Chartreuse-Lime (#C8F970) yang mudah terlihat, dan angka tabular JetBrains Mono sehingga trader membandingkan Profit Factor, Drawdown, dan digest SHA-256 dengan percaya diri tanpa mikir dua kali.",
      calloutLabel: "Keamanan & Operasional",
      calloutValue: "Sesi HTTP-only · hashing password scrypt · route guard src/proxy.ts · Admin Release Studio.",
    },
  ],
  designSystem: {
    themeLabel: "Estetika Terminal Kuantitatif Orvyn Charcoal",
    philosophy:
      "Sistem visual trading-desk gelap permanen yang disengaja, memprioritaskan presisi angka, telemetri Strategy Tester yang gampang dipindai, dan status eksekusi lime yang tak mungkin terlewat.",
    geometryRule: "Pemisah struktural 1px yang rapi (#1F231F/#2D332C), kartu metrik 12px, tombol CTA pill dengan tinta gelap.",
    densityRule: "Grid telemetri monospace tabular dipadukan dengan copy editorial Indonesia yang lapang.",
    swatches: [
      { name: "Orvyn Charcoal", hex: "#090A09", role: "Kanvas Terminal Utama", onHex: "#F4F6F4" },
      { name: "Vault Surface", hex: "#101210", role: "Permukaan Kartu Produk & Panel", onHex: "#F4F6F4" },
      { name: "Raised Slate", hex: "#161916", role: "Area Metrik Interaktif & Input", onHex: "#F4F6F4" },
      { name: "Hairline Border", hex: "#2D332C", role: "Pemisah Instrumen Presisi", onHex: "#F4F6F4" },
      { name: "Chartreuse Lime", hex: "#C8F970", role: "CTA Eksekusi Utama & Glow Terverifikasi", onHex: "#090A09" },
      { name: "Bright Lime", hex: "#D7FB94", role: "Highlight Hover & Metrik Aktif", onHex: "#090A09" },
      { name: "Deep Lime", hex: "#9ED93F", role: "Garis Equity Curve & Border Badge", onHex: "#090A09" },
      { name: "Terminal Ink", hex: "#F4F6F4", role: "Copy Kontras Tinggi Utama", onHex: "#090A09" },
    ],
    typography: [
      {
        role: "UI Marketplace & Copy",
        family: "Inter",
        usage: "Navigasi Indonesia, deskripsi strategi, review pembeli, langkah checkout",
        sample: "Lisensi Lifetime · Bayar Sekali via Mayar IDR",
      },
      {
        role: "Telemetri & Digest SHA-256",
        family: "JetBrains Mono",
        usage: "Profit Factor, Max DD%, nomor build MT5, hash SHA-256, harga Rupiah",
        sample: "PF 2.48 · DD 8.4% · sha256:9f4b...c71a",
      },
    ],
    uxPrinciples: [
      "Risiko Tampil Sebelum Hype: label Max Drawdown %, Recovery Factor, dan 99.9% Tick Riil muncul persis di samping Net Profit.",
      "Setiap release yang bisa diunduh menampilkan checksum SHA-256 dan nomor build MT5 minimum secara terlihat.",
      "Checkout memakai jalur Indonesia yang familiar (QRIS, E-Wallet, VA) dengan format Rupiah yang jelas, tanpa kejutan konversi USD tersembunyi.",
      "Badge pembelian terverifikasi mencegah review EA palsu dan tetap memungkinkan seller menulis balasan teknis yang transparan.",
    ],
  },
  uiScreens: [
    {
      id: "nexapip-catalog-tester",
      tabLabel: "Katalog /market",
      title: "Katalog /market dan panel equity Real Tick",
      routeBadge: "/market · Tangkapan asli + panel equity",
      summary:
        "Tangkapan asli katalog /market: kartu Expert Advisor dengan harga lifetime Rupiah, label Strategy Tester, filter strategi, lalu panel equity curve sebagai detail pendukungnya.",
      uxHighlights: [
        "Harga, label lifetime, dan metrik Strategy Tester tampil sebelum pembeli membuka detail.",
        "Panel equity memperlihatkan profit factor, drawdown, win rate, dan Sharpe dalam satu pandangan.",
        "Thumbnail di bawah layar utama membuka detail equity tanpa berpindah tab.",
      ],
    },
    {
      id: "nexapip-ex5-vault",
      tabLabel: "Detail & vault .ex5",
      title: "Halaman produk dan validasi biner .ex5",
      routeBadge: "/market/quantgridpro-v6 · Tangkapan asli",
      summary:
        "Tangkapan asli halaman produk QuantGridPro: kartu checkout Mayar Lifetime, tab backtest dan parameter, panduan instalasi MT5, lalu panel validasi biner .ex5.",
      uxHighlights: [
        "Enam tab detail menyatukan ringkasan, backtest, parameter, chart, rilis, dan ulasan.",
        "Panel validasi memperlihatkan pemeriksaan header, batas ukuran, dan SHA-256.",
        "File .ex5 disimpan di vault privat di luar folder public, lalu dialirkan hanya ke pembeli.",
      ],
    },
    {
      id: "nexapip-buyer-library",
      tabLabel: "Studio & koleksi",
      title: "Release Studio dan koleksi pembeli",
      routeBadge: "/admin & /library · Tangkapan asli",
      summary:
        "Dua tangkapan asli dari sisi penjual: dashboard Release Studio dan dropzone unggah .ex5. Di sisi pembeli, rilis baru langsung muncul sebagai pembaruan gratis di koleksi permanen.",
      uxHighlights: [
        "Release Studio merangkum pendapatan lifetime, kecepatan rilis, dan status koleksi.",
        "Dropzone memeriksa ekstensi, ukuran, header, dan checksum sebelum publikasi.",
        "Setiap unduhan tercatat di DownloadLog dan menyertakan file .ex5 plus preset .set resmi.",
      ],
    },
    {
      id: "nexapip-mayar-circuit",
      tabLabel: "Beranda penuh",
      title: "Beranda penuh dan alur checkout Mayar",
      routeBadge: "/ · Tangkapan halaman penuh",
      summary:
        "Tangkapan halaman penuh beranda NexaPip, dari hero maskot dan diagram circuit empat tahap sampai bagian keamanan .ex5, kartu EA pilihan, dan studio pengembang.",
      uxHighlights: [
        "Panel ini bisa digulir untuk membaca seluruh halaman tanpa keluar dari studi kasus.",
        "Alur visual berlanjut dari penjelasan produk ke kepercayaan, katalog, lalu checkout.",
        "Diagram empat tahap memetakan perjalanan dari verifikasi biner sampai akses library.",
      ],
    },
  ],
  workflowTitle: "Alur Marketplace MT5 EA dari Ujung ke Ujung",
  workflowSubtitle:
    "Bagaimana sebuah Expert Advisor bergerak dari upload hasil compile MetaEditor 5, penyimpanan vault SHA-256, dan checkout Mayar IDR, sampai masuk permanen ke library MT5 seorang trader.",
  workflowSteps: [
    {
      step: "01",
      phase: "KURASI & AUDIT",
      title: "Upload Admin & Inspeksi Binary .ex5 di Domain Murni",
      actor: "Admin Marketplace (/admin)",
      userAction:
        "Mengupload Expert Advisor .ex5 hasil compile MT5, konfigurasi preset .set resmi, changelog, build MT5 minimum, dan metrik Strategy Tester 99.9% Real Tick.",
      systemAction:
        "src/domain/ex5.ts menolak .ex4/.mq4/.mq5/.mqh dan token source yang menyamar (#property, OnTick, OnInit), memvalidasi batas 64B–50MB & header EX5\\0/MQL5/MZ, menghitung SHA-256, lalu menulis file ke ./storage/ex5/ privat.",
      guarantee: "Binary yang belum terverifikasi atau bukan MT5 tidak akan pernah masuk katalog atau bocor lewat URL statis public/.",
    },
    {
      step: "02",
      phase: "EVALUASI",
      title: "Inspeksi Telemetri Strategi, Equity Curve & Parameter",
      actor: "Trader / Pembeli (/market & /market/[slug])",
      userAction:
        "Memfilter katalog berdasarkan StrategyCategory (Scalping, Trend, Grid, XAUUSD, dll.), membandingkan Net Profit, Max Drawdown, Profit Factor, Sharpe Ratio, parameter input, dan review pembeli terverifikasi.",
      systemAction:
        "Use-case katalog melakukan query ke Prisma 7 + PostgreSQL dan merender metrik Strategy Tester terstruktur plus riwayat release SHA-256 yang terverifikasi.",
      guarantee: "Telemetri risiko dan historis yang transparan selalu mendahului setiap keputusan pembelian.",
    },
    {
      step: "03",
      phase: "CHECKOUT",
      title: "Pembayaran Lifetime IDR Sekali Bayar via Mayar",
      actor: "Trader & Gateway Mayar (nexapip.myr.id)",
      userAction:
        "Memulai checkout Lifetime IDR di /checkout dan membayar sekali lewat QRIS, E-Wallet, atau Virtual Account Indonesia.",
      systemAction:
        "Use-case checkout membuat Order PENDING di Prisma dengan pricing Lifetime IDR dari domain murni, lalu me-redirect dengan mulus ke link pembayaran Mayar.",
      guarantee: "Nol jebakan tagihan langganan berulang—satu transaksi berarti kepemilikan lisensi permanen.",
    },
    {
      step: "04",
      phase: "ENTITLE",
      title: "Verifikasi Webhook & Buka Kunci Library Permanen",
      actor: "Webhook Mayar & Infrastruktur Order",
      userAction:
        "Menerima konfirmasi seketika dan membuka /library ('Koleksi Saya').",
      systemAction:
        "Memvalidasi callback pembayaran Mayar, memindahkan status Order dari PENDING ke PAID, dan membuka akses ter-autentikasi ke semua binary ProductRelease dan preset .set.",
      guarantee: "Hanya sesi ter-autentikasi dengan record Order PAID yang bisa melewati gerbang download dan review terverifikasi.",
    },
    {
      step: "05",
      phase: "KIRIM & UPDATE",
      title: "Streaming Vault Ter-autentikasi & Update Gratis Seumur Hidup",
      actor: "Pembeli (/library) & Seller (/admin)",
      userAction:
        "Mengunduh binary .ex5 terverifikasi + preset .set kapan saja, memverifikasi hash SHA-256, instal di MetaTrader 5, lalu menulis review Verified Purchase.",
      systemAction:
        "Route download melakukan streaming byte langsung dari ./storage/ex5/ privat sambil mencatat entri audit DownloadLog; release baru yang di-push di /admin muncul otomatis tanpa biaya.",
      guarantee: "Ketersediaan unduh ulang permanen dan update versi terus-menerus tanpa perlu membeli ulang.",
    },
  ],
  moduleGroups: [
    "All",
    "Layer Clean Architecture",
    "Model Data Prisma 7",
    "Modul Keamanan & Pembayaran",
  ],
  modules: [
    {
      code: "L01",
      name: "Domain Layer (src/domain/)",
      group: "Layer Clean Architecture",
      summary: "Aturan bisnis TypeScript murni bebas framework yang mengatur inspeksi binary .ex5 dan pricing Lifetime IDR.",
      capabilities: [
        "inspectEx5Binary: filter ekstensi, batas 64B–50MB, magic bytes EX5\\0/MQL5/MZ, detektor anti-source",
        "Pembuatan checksum SHA-256 kriptografis untuk verifikasi anti-pemalsuan",
        "Kalkulator pricing Lifetime IDR deterministik & kelayakan entitlement",
      ],
    },
    {
      code: "L02",
      name: "Application Use-Case Layer (src/application/)",
      group: "Layer Clean Architecture",
      summary: "Orkestrator bebas framework untuk katalog, checkout, library pembeli, dan alur admin studio.",
      capabilities: [
        "Discovery katalog, filter berdasarkan 7 enum StrategyCategory, dan proyeksi telemetri",
        "Pembuatan order checkout, rekonsiliasi Mayar, dan verifikasi kepemilikan",
        "Penulisan produk admin, penerbitan release, dan moderasi review pembeli",
      ],
    },
    {
      code: "L03",
      name: "Infrastructure Adapters (src/infrastructure/)",
      group: "Layer Clean Architecture",
      summary: "Adapter konkret untuk Prisma 7 + PostgreSQL, vault filesystem ./storage/ex5/ privat, API Mayar, auth scrypt, dan rate limiting.",
      capabilities: [
        "Prisma 7 dengan connection pooling @prisma/adapter-pg ke PostgreSQL",
        "Vault disk privat (./storage/ex5/) terisolasi sepenuhnya dari public/ Next.js",
        "Adapter pembayaran Mayar yang mendukung jalur QRIS, E-Wallet, dan Virtual Account",
      ],
    },
    {
      code: "L04",
      name: "Next.js 16 App Router & 15 REST Handlers (src/app/)",
      group: "Layer Clean Architecture",
      summary: "8 halaman berbahasa Indonesia (/, /market, /market/[slug], /checkout, /library, /admin, /login, /register) yang ditopang 15 API routes tervalidasi Zod.",
      capabilities: [
        "Route guard src/proxy.ts yang melindungi batas /library, /checkout, dan /admin",
        "Handler streaming binary & preset .set ter-autentikasi dengan header Content-Disposition",
        "SSR katalog bebas hydration-mismatch dan alur checkout interaktif di sisi client",
      ],
    },
    {
      code: "DB-01",
      name: "Model Product, ProductRelease & Strategy Telemetry",
      group: "Model Data Prisma 7",
      summary: "Skema ternormalisasi yang menampung bukti Strategy Tester MT5, artefak .ex5 berversi, dan preset .set resmi.",
      capabilities: [
        "Telemetri produk: netProfitPct, maxDrawdownPct, profitFactor, winRatePct, sharpeRatio, recoveryFactor, totalTrades, equityCurve, parameters",
        "ProductRelease: version, storageFilename, sha256, mt5MinBuild, changelog, presetContent",
        "Mendukung rilis versi gratis tanpa batas yang tertaut langsung ke pembeli yang sudah bayar",
      ],
    },
    {
      code: "DB-02",
      name: "Model User, Session, Order, Review & DownloadLog",
      group: "Model Data Prisma 7",
      summary: "Skema lengkap untuk identitas, pemenuhan transaksional, review terverifikasi, dan audit unduh binary.",
      capabilities: [
        "Role User (BUYER / ADMIN) dipasangkan dengan record Session HTTP-only yang dikelola server",
        "Siklus hidup Order (PENDING / PAID / FAILED / REFUNDED) terkait invoice ID Mayar",
        "Review (verifiedPurchase + balasan developer) dan riwayat audit DownloadLog",
      ],
    },
    {
      code: "SEC-01",
      name: "Authentication, Scrypt Hashing & Rate Limiting",
      group: "Modul Keamanan & Pembayaran",
      summary: "Pengerasan akun dan endpoint berlapis yang melindungi library trader dan upload seller.",
      capabilities: [
        "Hashing password scrypt bawaan Node crypto dengan salt + cookie sesi HTTP-only yang aman",
        "Validasi skema Zod di seluruh 15 REST route handlers",
        "Rate limiting request di endpoint auth, checkout, dan download",
      ],
    },
  ],
  architecture: [
    { id: "nx-app", label: "Next.js 16 + src/proxy.ts", sublabel: "8 Halaman · 15 API Routes Zod", layer: "client" },
    { id: "nx-appuc", label: "Domain + Use-Cases", sublabel: "inspectEx5Binary · Lifetime IDR", layer: "orchestration" },
    { id: "nx-pay", label: "Gateway Mayar IDR", sublabel: "QRIS · E-Wallet · Hook VA", layer: "ai" },
    { id: "nx-db", label: "PostgreSQL + ./storage/ex5", sublabel: "Prisma 7 · Vault SHA-256", layer: "data" },
  ],
  invariants: [
    {
      title: "Gerbang Binary Kriptografis Khusus .ex5",
      category: "Keamanan Artefak",
      detail: "Menolak MT4 (.ex4/.mq4), source code (.mq5/.mqh), dan token MQL yang menyamar, sembari memverifikasi magic header dan menyimpan digest SHA-256.",
    },
    {
      title: "Penyimpanan Binary Privat Non-Publik",
      category: "Kontrol Akses",
      detail: "Semua binary hasil compile berada di ./storage/ex5/ di luar public/ dan hanya di-stream setelah memverifikasi sesi aktif dan Order PAID.",
    },
    {
      title: "Arah Dependensi 4-Layer Bersih yang Ketat",
      category: "Kemudahan Perawatan",
      detail: "Pricing domain dan inspeksi binary tidak bergantung sama sekali pada API Next.js atau Prisma, sehingga logika bisnis tetap cepat dan bisa dites secara deterministik.",
    },
    {
      title: "Review Verified-Purchase & Audit Unduhan",
      category: "Kepercayaan Marketplace",
      detail: "Setiap pengambilan binary menambah entri DownloadLog dan review pembeli membawa flag verifiedPurchase yang dipaksa di level database.",
    },
  ],
  techStack: [
    "Next.js 16 App Router",
    "React 19",
    "TypeScript",
    "Prisma 7 (@prisma/adapter-pg)",
    "PostgreSQL",
    "Validasi Zod",
    "Pembayaran Mayar IDR",
    "Node crypto (scrypt + SHA-256)",
    "Tailwind CSS 4",
    "Clean Architecture",
  ],
};
