import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const NEXAPIP_CASE_STUDY: CaseStudyRecord = {
  slug: "nexapip-marketplace",
  index: "03",
  title: "NexaPip Marketplace",
  shortTitle: "NexaPip Marketplace",
  subtitle: "Toko Expert Advisor MetaTrader 5 (.ex5) buat trader Indonesia · Bayar sekali dalam IDR, akses selamanya, vault binary pakai SHA-256",
  tagline:
    "Marketplace 4 layer yang rapi, dibangun pakai Next.js 16 + Prisma 7 + PostgreSQL. Gantiin sewa bot lewat chat yang opak jadi transparan: metrik 99.9% Real Tick dari Strategy Tester, checkout Lifetime IDR via Mayar, dan vault .ex5 privat yang dicek secara kriptografis.",
  category: "Fintech & Marketplace Algorithmic Trading",
  year: "2026",
  role: "Creator, Arsitek Full-Stack & Desainer UI Kuantitatif",
  scopeBadge: "4 Layer Bersih · 7 Model Prisma · 15 API Routes",
  heroImage: "/images/redesign/proj-nexapip-marketplace.jpg",
  repoUrl: "https://github.com/vickyymosafan/nexapip-marketplace",
  repoLabel: "Intip repo NexaPip",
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
    "Trader algorithmic di Indonesia yang mau beli Expert Advisor MetaTrader 5 masih berhadapan sama pasar yang berantakan: bot yang nggak pernah diverifikasi dan dijual lewat DM Telegram, langganan bulanan yang maksa, bukti drawdown Strategy Tester yang nggak pernah ada, dan nggak ada jaminan kalau file yang diterima beneran binary .ex5 hasil compile asli.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "KRISIS KEPERCAYAAN TRADER",
      title: "Ganti Sewa Bot Lewat Grup Chat dengan Kepemilikan Lifetime yang Bisa Dicek",
      body: "NexaPip bikin ulang cara jual-beli EA khusus buat trader Indonesia (lang='id', harga Rupiah). Tiap Expert Advisor yang masuk katalog nampilin telemetri MT5 Strategy Tester secara terbuka—Net Profit %, Max Drawdown %, Profit Factor, Win Rate %, Sharpe Ratio, Recovery Factor, Total Trades, equity curve, plus disclosure parameter input—dipasangkan dengan kepemilikan Lifetime IDR sekali bayar lewat Mayar (QRIS, E-Wallet, Virtual Account).",
      calloutLabel: "Janji ke Pembeli",
      calloutValue: "Bayar sekali dalam IDR · /library kebuka permanen · update versi & preset .set gratis terus.",
    },
    {
      index: "02",
      eyebrow: "ARSITEKTUR 4-LAYER BERSIH",
      title: "Aturan domain tanpa framework & inspeksi kriptografis .ex5",
      body: "Dibangun di atas Next.js 16 App Router, React 19, Prisma 7 (@prisma/adapter-pg), dan PostgreSQL, codebase ini memisahkan src/domain, src/application, src/infrastructure, dan src/app secara ketat. Keamanan intinya hidup di logika domain murni: inspectEx5Binary nolak .ex4/.mq4 (MT4) dan upload source .mq5/.mqh, mindai kode MQL yang nyamar (#property, OnTick, OnInit), ngecek batas 64B–50MB dan magic header MetaEditor 5 (EX5\\0 / MQL5 / MZ), ngitung hash SHA-256, lalu nulis file ke ./storage/ex5/ privat yang jauh di luar public/.",
      calloutLabel: "Nol Kebocoran Publik",
      calloutValue: "Route streaming ter-autentikasi ngecek dulu Order yang udah dibayar & nyatet DownloadLog sebelum satu byte pun dikirim.",
    },
    {
      index: "03",
      eyebrow: "KERAJINAN UI/UX GAYA TRADING-DESK",
      title: "Orvyn Charcoal permanen & presisi Chartreuse-Lime",
      body: "Dibikin kayak terminal kuantitatif institusional—kanvas berlapis Orvyn Charcoal (#090A09), hairline runcing (#1F231F / #2D332C), trigger eksekusi Chartreuse-Lime (#C8F970) yang gampang keliatan, dan angka tabular JetBrains Mono, jadi trader bisa bandingin Profit Factor, Drawdown, dan digest SHA-256 dengan tenang tanpa mikir dua kali.",
      calloutLabel: "Keamanan & Operasional",
      calloutValue: "Sesi HTTP-only · hashing password scrypt · route guard src/proxy.ts · Admin Release Studio.",
    },
  ],
  designSystem: {
    themeLabel: "Nuansa Terminal Kuantitatif Orvyn Charcoal",
    philosophy:
      "Sistem visual trading-desk gelap yang konsisten: angka presisi dulu, telemetri Strategy Tester yang gampang dipindai, dan status eksekusi lime yang susah kelewat.",
    geometryRule: "Garis pemisah struktural 1px yang rapi (#1F231F/#2D332C), kartu metrik 12px, tombol CTA pill dengan tinta gelap.",
    densityRule: "Grid telemetri monospace tabular ditemani copy editorial Indonesia yang lapang.",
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
      "Risiko Tampil Sebelum Hype: label Max Drawdown %, Recovery Factor, dan 99.9% Tick Riil nongol persis di sebelah Net Profit.",
      "Tiap release yang bisa diunduh nampilin checksum SHA-256 dan nomor build MT5 minimum secara terlihat.",
      "Checkout pakai jalur Indonesia yang familiar (QRIS, E-Wallet, VA) dengan format Rupiah yang jelas, tanpa kejutan konversi USD tersembunyi.",
      "Badge pembelian terverifikasi nahan review EA palsu, tapi seller tetap bisa nulis balasan teknis yang transparan.",
    ],
  },
  uiScreens: [
    {
      id: "nexapip-catalog-tester",
      tabLabel: "Katalog /market",
      title: "Katalog /market dan panel equity Real Tick",
      routeBadge: "/market · Tangkapan asli + panel equity",
      summary:
        "Tangkapan asli katalog /market: kartu Expert Advisor dengan harga lifetime Rupiah, label Strategy Tester, filter strategi, lalu panel equity curve yang jadi detail pendukungnya.",
      uxHighlights: [
        "Harga, label lifetime, dan metrik Strategy Tester udah keliatan sebelum pembeli buka detail.",
        "Panel equity nunjukin profit factor, drawdown, win rate, dan Sharpe dalam satu pandangan.",
        "Thumbnail di bawah layar utama buka detail equity tanpa pindah tab.",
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
        "Enam tab detail nyatuin ringkasan, backtest, parameter, chart, rilis, dan ulasan.",
        "Panel validasi nunjukin hasil cek header, batas ukuran, dan SHA-256.",
        "File .ex5 disimpan di vault privat di luar folder public, lalu dialirin cuma ke pembeli.",
      ],
    },
    {
      id: "nexapip-buyer-library",
      tabLabel: "Studio & koleksi",
      title: "Release Studio dan koleksi pembeli",
      routeBadge: "/admin & /library · Tangkapan asli",
      summary:
        "Dua tangkapan asli dari sisi penjual: dashboard Release Studio dan dropzone unggah .ex5. Di sisi pembeli, rilis baru langsung nongol sebagai pembaruan gratis di koleksi permanen.",
      uxHighlights: [
        "Release Studio ngerangkum pendapatan lifetime, kecepatan rilis, dan status koleksi.",
        "Dropzone ngecek ekstensi, ukuran, header, dan checksum sebelum publikasi.",
        "Tiap unduhan kecatat di DownloadLog dan bawa file .ex5 plus preset .set resmi.",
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
        "Panel ini bisa digulir buat baca seluruh halaman tanpa keluar dari studi kasus.",
        "Alur visualnya nyambung dari penjelasan produk ke kepercayaan, katalog, lalu checkout.",
        "Diagram empat tahap memetakan perjalanan dari verifikasi biner sampai akses library.",
      ],
    },
  ],
  workflowTitle: "Alur Marketplace MT5 EA dari Ujung ke Ujung",
  workflowSubtitle:
    "Gimana sebuah Expert Advisor jalan dari upload hasil compile MetaEditor 5, disimpan di vault SHA-256, dibayar lewat checkout Mayar IDR, sampai akhirnya mendarat permanen di library MT5 seorang trader.",
  workflowSteps: [
    {
      step: "01",
      phase: "KURASI & AUDIT",
      title: "Upload Admin & Inspeksi Binary .ex5 di Domain Murni",
      actor: "Admin Marketplace (/admin)",
      userAction:
        "Ngunggah Expert Advisor .ex5 hasil compile MT5, nyiapin preset .set resmi, changelog, build MT5 minimum, dan metrik Strategy Tester 99.9% Real Tick.",
      systemAction:
        "src/domain/ex5.ts nolak .ex4/.mq4/.mq5/.mqh dan token source yang nyamar (#property, OnTick, OnInit), ngecek batas 64B–50MB & header EX5\\0/MQL5/MZ, ngitung SHA-256, lalu nulis file ke ./storage/ex5/ privat.",
      guarantee: "Binary yang belum terverifikasi atau bukan MT5 nggak akan pernah masuk katalog atau bocor lewat URL statis public/.",
    },
    {
      step: "02",
      phase: "EVALUASI",
      title: "Inspeksi Telemetri Strategi, Equity Curve & Parameter",
      actor: "Trader / Pembeli (/market & /market/[slug])",
      userAction:
        "Nyaring katalog berdasarkan StrategyCategory (Scalping, Trend, Grid, XAUUSD, dll.), bandingin Net Profit, Max Drawdown, Profit Factor, Sharpe Ratio, parameter input, dan review pembeli terverifikasi.",
      systemAction:
        "Use-case katalog nembak query ke Prisma 7 + PostgreSQL dan nampilin metrik Strategy Tester terstruktur plus riwayat release SHA-256 yang udah terverifikasi.",
      guarantee: "Telemetri risiko dan histori yang transparan selalu muncul duluan sebelum orang mutusin beli.",
    },
    {
      step: "03",
      phase: "CHECKOUT",
      title: "Pembayaran Lifetime IDR Sekali Bayar via Mayar",
      actor: "Trader & Gateway Mayar (nexapip.myr.id)",
      userAction:
        "Mulai checkout Lifetime IDR di /checkout dan bayar sekali lewat QRIS, E-Wallet, atau Virtual Account Indonesia.",
      systemAction:
        "Use-case checkout bikin Order PENDING di Prisma pakai pricing Lifetime IDR dari domain murni, lalu redirect mulus ke link pembayaran Mayar.",
      guarantee: "Nol jebakan tagihan langganan berulang—satu transaksi berarti lisensi jadi milik lo permanen.",
    },
    {
      step: "04",
      phase: "ENTITLE",
      title: "Verifikasi Webhook & Buka Kunci Library Permanen",
      actor: "Webhook Mayar & Infrastruktur Order",
      userAction:
        "Terima konfirmasi seketika dan langsung buka /library ('Koleksi Saya').",
      systemAction:
        "Validasi callback pembayaran Mayar, geser status Order dari PENDING ke PAID, dan buka akses ter-autentikasi ke semua binary ProductRelease dan preset .set.",
      guarantee: "Cuma sesi ter-autentikasi dengan record Order PAID yang bisa lewat gerbang download dan review terverifikasi.",
    },
    {
      step: "05",
      phase: "KIRIM & UPDATE",
      title: "Streaming Vault Ter-autentikasi & Update Gratis Seumur Hidup",
      actor: "Pembeli (/library) & Seller (/admin)",
      userAction:
        "Unduh binary .ex5 terverifikasi + preset .set kapan aja, cek hash SHA-256, instal di MetaTrader 5, lalu tulis review Verified Purchase.",
      systemAction:
        "Route download nge-stream byte langsung dari ./storage/ex5/ privat sambil nyatet entri audit DownloadLog; release baru yang di-push di /admin nongol otomatis tanpa biaya.",
      guarantee: "Bisa unduh ulang permanen dan dapet update versi terus-terusan tanpa perlu beli lagi.",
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
      summary: "Aturan bisnis TypeScript murni yang bebas framework, ngurus inspeksi binary .ex5 dan pricing Lifetime IDR.",
      capabilities: [
        "inspectEx5Binary: filter ekstensi, batas 64B–50MB, magic bytes EX5\\0/MQL5/MZ, detektor anti-source",
        "Bikin checksum SHA-256 kriptografis buat verifikasi anti-pemalsuan",
        "Kalkulator pricing Lifetime IDR deterministik & pengecekan entitlement",
      ],
    },
    {
      code: "L02",
      name: "Application Use-Case Layer (src/application/)",
      group: "Layer Clean Architecture",
      summary: "Orkestrator bebas framework buat katalog, checkout, library pembeli, dan alur admin studio.",
      capabilities: [
        "Discovery katalog, filter berdasarkan 7 enum StrategyCategory, dan proyeksi telemetri",
        "Bikin order checkout, rekonsiliasi Mayar, dan pengecekan kepemilikan",
        "Nulis produk admin, nerbitin release, dan moderasi review pembeli",
      ],
    },
    {
      code: "L03",
      name: "Infrastructure Adapters (src/infrastructure/)",
      group: "Layer Clean Architecture",
      summary: "Adapter konkret buat Prisma 7 + PostgreSQL, vault filesystem ./storage/ex5/ privat, API Mayar, auth scrypt, dan rate limiting.",
      capabilities: [
        "Prisma 7 dengan connection pooling @prisma/adapter-pg ke PostgreSQL",
        "Vault disk privat (./storage/ex5/) yang kepisah total dari public/ Next.js",
        "Adapter pembayaran Mayar yang dukung jalur QRIS, E-Wallet, dan Virtual Account",
      ],
    },
    {
      code: "L04",
      name: "Next.js 16 App Router & 15 REST Handlers (src/app/)",
      group: "Layer Clean Architecture",
      summary: "8 halaman berbahasa Indonesia (/, /market, /market/[slug], /checkout, /library, /admin, /login, /register) yang ditopang 15 API routes tervalidasi Zod.",
      capabilities: [
        "Route guard src/proxy.ts yang jagain batas /library, /checkout, dan /admin",
        "Handler streaming binary & preset .set ter-autentikasi dengan header Content-Disposition",
        "SSR katalog bebas hydration-mismatch dan alur checkout interaktif di sisi client",
      ],
    },
    {
      code: "DB-01",
      name: "Model Product, ProductRelease & Strategy Telemetry",
      group: "Model Data Prisma 7",
      summary: "Skema ternormalisasi yang nampung bukti Strategy Tester MT5, artefak .ex5 berversi, dan preset .set resmi.",
      capabilities: [
        "Telemetri produk: netProfitPct, maxDrawdownPct, profitFactor, winRatePct, sharpeRatio, recoveryFactor, totalTrades, equityCurve, parameters",
        "ProductRelease: version, storageFilename, sha256, mt5MinBuild, changelog, presetContent",
        "Dukung rilis versi gratis tanpa batas yang nyambung langsung ke pembeli yang udah bayar",
      ],
    },
    {
      code: "DB-02",
      name: "Model User, Session, Order, Review & DownloadLog",
      group: "Model Data Prisma 7",
      summary: "Skema lengkap buat identitas, pemenuhan transaksional, review terverifikasi, dan audit unduh binary.",
      capabilities: [
        "Role User (BUYER / ADMIN) dipasangkan dengan record Session HTTP-only yang diurus server",
        "Siklus hidup Order (PENDING / PAID / FAILED / REFUNDED) yang nyambung ke invoice ID Mayar",
        "Review (verifiedPurchase + balasan developer) dan riwayat audit DownloadLog",
      ],
    },
    {
      code: "SEC-01",
      name: "Authentication, Scrypt Hashing & Rate Limiting",
      group: "Modul Keamanan & Pembayaran",
      summary: "Pengerasan akun dan endpoint berlapis yang jagain library trader dan upload seller.",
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
    { id: "nx-pay", label: "Gateway Mayar IDR", sublabel: "QRIS · E-Wallet · Virtual Account", layer: "ai" },
    { id: "nx-db", label: "PostgreSQL + ./storage/ex5", sublabel: "Prisma 7 · Vault SHA-256", layer: "data" },
  ],
  invariants: [
    {
      title: "Gerbang Binary Kriptografis Khusus .ex5",
      category: "Keamanan Artefak",
      detail: "Nolak MT4 (.ex4/.mq4), source code (.mq5/.mqh), dan token MQL yang nyamar, sambil ngecek magic header dan nyimpen digest SHA-256.",
    },
    {
      title: "Penyimpanan Binary Privat Non-Publik",
      category: "Kontrol Akses",
      detail: "Semua binary hasil compile ada di ./storage/ex5/ di luar public/ dan cuma di-stream setelah sesi aktif dan Order PAID dicek.",
    },
    {
      title: "Arah Dependensi 4-Layer Bersih yang Ketat",
      category: "Kemudahan Perawatan",
      detail: "Pricing domain dan inspeksi binary nggak bergantung sama sekali ke API Next.js atau Prisma, jadi logika bisnisnya tetep cepat dan gampang dites secara deterministik.",
    },
    {
      title: "Review Verified-Purchase & Audit Unduhan",
      category: "Kepercayaan Marketplace",
      detail: "Tiap pengambilan binary nambah entri DownloadLog, dan review pembeli bawa flag verifiedPurchase yang dipaksa di level database.",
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
