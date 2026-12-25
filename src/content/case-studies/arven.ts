import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const ARVEN_CASE_STUDY: CaseStudyRecord = {
  slug: "arven-ecommerce",
  index: "02",
  title: "Arven Luxury E-Commerce",
  shortTitle: "Arven E-Commerce",
  subtitle: "Melampaui Tren, Melampaui Zaman — Storefront D2C Luxury Kontemporer, 3D Studio & Admin Ops",
  tagline:
    "Monolit modular berisi 4 app untuk fashion luxury yang menyatukan storytelling editorial warm ivory, 3D Outfit Studio & Virtual Showroom yang commerce-first, atomic inventory lock bebas deadlock, sampai checkout Midtrans yang idempoten.",
  category: "Platform D2C Commerce Luxury",
  year: "2026",
  role: "Arsitek Full-Stack & Insinyur Sistem Brand",
  scopeBadge: "4 Apps · 7 Packages · 17 Modul API",
  heroImage: "/images/redesign/proj-arven-ecommerce.jpg",
  repoUrl: "https://github.com/vickyymosafan/arven-ecommerce",
  repoLabel: "Lihat repositori Arven",
  stats: [
    {
      value: "4 Apps",
      label: "Unit Deployable",
      detail: "Storefront · Admin · API · Worker",
    },
    {
      value: "17 Modules",
      label: "Inti NestJS 12",
      detail: "5 state machine lifecycle yang terisolasi",
    },
    {
      value: "8 Queues",
      label: "Async BullMQ 6",
      detail: "Pembayaran, inventori, aset 3D & ops",
    },
    {
      value: "0 Oversell",
      label: "Atomic Stock Lock",
      detail: "Transaksi DB dengan variant_id terurut",
    },
  ],
  storyIntro:
    "Drop fashion luxury selalu memunculkan ketegangan teknis yang tajam: pembeli menuntut ketenangan editorial sekelas galeri plus styling 3D yang interaktif, tapi piece arsip yang terbatas memicu ledakan checkout bersamaan di mana satu race condition saja bisa berujung oversell yang memalukan atau duplikasi capture Midtrans.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "PARADOKS COMMERCE-FIRST",
      title: "Visual Luxury Kelas Editorial Tanpa Mengorbankan Keandalan Konversi",
      body: "Banyak situs fashion 3D mengurung pembeli di balik preloader WebGL berat yang sering gagal di browser mobile. ARVEN membalik asumsi itu dengan invariant Commerce-First yang ketat: setiap halaman produk, lookbook editorial, cart, dan checkout Midtrans jalan kencang penuh tanpa WebGL sama sekali, sementara React Three Fiber 9 menghidupkan pengalaman 3D Showroom dan Outfit Studio yang lazy-load dengan fallback poster instan.",
      calloutLabel: "Aturan Commerce-First",
      calloutValue: "100% keandalan dari browsing sampai checkout tanpa WebGL; 3D menyusun sebagai peningkatan progresif.",
    },
    {
      index: "02",
      eyebrow: "MODULAR MONOLITH 4-APP",
      title: "Satu kontrak untuk storefront, admin, API & worker",
      body: "Strukturnya diatur lewat Turborepo dalam 4 aplikasi deployable (apps/storefront, apps/admin, apps/api berbasis NestJS 12 ESM + Express 5, apps/worker berbasis BullMQ 6) dan 7 workspace package (@arven/database, @arven/contracts, @arven/validators, @arven/ui, @arven/three-engine, @arven/config, @arven/observability). PostgreSQL 18 lewat Prisma 7 (@prisma/adapter-pg) dan Redis 8 mengorkestrasi 17 modul domain serta 8 job queue yang terisolasi.",
      calloutLabel: "Ketat Transaksional",
      calloutValue: "Harga IDR otoritatif dari server · Idempotency-Key · 5 state machine terpisah.",
    },
    {
      index: "03",
      eyebrow: "KONTRAK DESAIN DUAL-SURFACE",
      title: "Storefront ivory yang hangat, console operasional charcoal",
      body: "Storefront pelanggan bernapas dalam Warm Ivory (#F8F7F3) dan Archival Cream (#E9E4DA) yang dipadukan headline Cormorant Garamond serta bingkai foto arsitektural tajam 0px. Di seberangnya, apps/admin berubah jadi konsol Charcoal (#17191B) dan Graphite (#35383A) berkontras tinggi yang dijaga Argon2id + TOTP MFA, supaya merchandiser dan tim ops bisa memproses order, pergerakan stok, return, dan aset 3D dengan bersih.",
      calloutLabel: "Identitas Brand",
      calloutValue: "Galeri editorial terang untuk pembeli · Console gelap presisi untuk operasional.",
    },
  ],
  designSystem: {
    themeLabel: "Kontrak Dual-Surface Editorial Ivory & Charcoal Ops",
    philosophy:
      "Minimalisme luxury yang timeless, terinspirasi atelier fashion arsip: ruang negatif yang lega, crop foto tajam 0px, dan sinyal operasional cobalt/sage/ochre/terracotta yang tertahan.",
    geometryRule: "Sudut arsitektural yang tajam: frame editorial & tabel 0px, input 2px, tombol 4px, dialog 8px.",
    densityRule: "Grid magazine yang lapang di Storefront vs. tabel operasional berkontras tinggi di Admin Charcoal gelap.",
    swatches: [
      { name: "Editorial Ivory", hex: "#F8F7F3", role: "Kanvas utama Storefront", onHex: "#17191B" },
      { name: "Archival Cream", hex: "#E9E4DA", role: "Panel lookbook & kartu halus", onHex: "#17191B" },
      { name: "Charcoal Ink", hex: "#17191B", role: "Tinta Storefront & kanvas Admin", onHex: "#F8F7F3" },
      { name: "Graphite Panel", hex: "#35383A", role: "Permukaan elevated Admin", onHex: "#F8F7F3" },
      { name: "Atelier Cobalt", hex: "#1F4E79", role: "Aksi utama & aksen fokus", onHex: "#FFFFFF" },
      { name: "Sage Available", hex: "#416B59", role: "Status tersedia & terkonfirmasi", onHex: "#FFFFFF" },
      { name: "Ochre Reserve", hex: "#875B12", role: "Stok menipis & hold reservasi", onHex: "#FFFFFF" },
      { name: "Terracotta Sold", hex: "#9C3D3D", role: "Sold out & eskalasi return", onHex: "#FFFFFF" },
    ],
    typography: [
      {
        role: "Display Editorial",
        family: "Cormorant Garamond",
        usage: "Headline koleksi, esai lookbook, judul produk",
        sample: "ARCHIVAL SS26 · BEYOND TIME",
      },
      {
        role: "Commerce UI & Admin",
        family: "Plus Jakarta Sans",
        usage: "Navigasi, filter, form checkout, tabel admin",
        sample: "Harga IDR terverifikasi server · Pengiriman express",
      },
      {
        role: "SKU & Buku Besar Order",
        family: "IBM Plex Mono",
        usage: "SKU varian, ID order, idempotency key, signature webhook",
        sample: "ARV-SS26-COAT-M · IDR 4.850.000",
      },
    ],
    uxPrinciples: [
      "Jangan pernah memblokir gambar produk di balik spinner WebGL, aset 3D hidupkan lazily di atas poster editorial yang tajam.",
      "Harga dan ketersediaan stok selalu diambil dari snapshot server yang otoritatif saat checkout dimulai.",
      "Transisi state di Admin adalah aksi terjaga yang eksplisit, bukan override dropdown status mentah tanpa cek.",
      "Semua timestamp disimpan dalam UTC secara internal lalu diformat rapi ke Asia/Jakarta (WIB) dan Rupiah (IDR).",
    ],
  },
  uiScreens: [
    {
      id: "arven-storefront-editorial",
      tabLabel: "Storefront editorial",
      title: "Storefront atelier: lookbook arsip dan detail varian",
      routeBadge: "/collections/atelier · Tangkapan asli",
      summary:
        "Halaman koleksi asli Arven dengan fotografi arsip, tipografi serif Cormorant Garamond, harga IDR dari server, dan status stok per ukuran. Semua tetap bisa dibuka tanpa WebGL.",
      uxHighlights: [
        "Bingkai editorial 0px membuat siluet dan tekstur kain jadi pusat perhatian.",
        "Pil ukuran menampilkan stok nyata: tersedia, ditahan, atau habis.",
        "Katalog, lookbook, cart, dan checkout tetap jalan penuh tanpa menunggu render 3D.",
      ],
    },
    {
      id: "arven-lookbook",
      tabLabel: "Lookbook arsip",
      title: "Lookbook potret dengan ritme editorial yang lapang",
      routeBadge: "/lookbook/archival-ss26 · Tangkapan asli",
      summary:
        "Halaman lookbook asli Arven memperlihatkan komposisi potret, ruang negatif yang lega, dan tipografi besar khas arsip fashion. Foto editorial jadi bintangnya, bukan preloader 3D.",
      uxHighlights: [
        "Ritme potret dan ruang kosong menjaga fokus pada potongan dan material.",
        "Alur dari lookbook ke detail produk tetap pendek dan jelas.",
        "Aset 3D dimuat terpisah, jadi halaman ini tetap ringan di ponsel.",
      ],
    },
  ],
  workflowTitle: "Siklus belanja dan checkout luxury dari ujung ke ujung",
  workflowSubtitle:
    "Bagaimana ARVEN menemani pembeli dari penemuan editorial dan styling 3D, melewati reservasi atomik bebas deadlock, sampai penyelesaian Midtrans yang terverifikasi.",
  workflowSteps: [
    {
      step: "01",
      phase: "DISCOVER",
      title: "Koleksi Editorial, Lookbook & Browsing Kategori",
      actor: "Shopper",
      userAction:
        "Menjelajahi koleksi musiman (/collections/[slug]), cerita lookbook arsip (/lookbook/[slug]), dan garment terfilter (/shop/[category]) dalam tata letak editorial Warm Ivory.",
      systemAction:
        "Menyajikan halaman katalog Next.js 16 yang teroptimasi statis, terhidrasi dengan jumlah stok live dan harga IDR dari NestJS 12.",
      guarantee: "First Contentful Paint yang cepat dan browsing penuh bahkan di perangkat tanpa dukungan WebGL.",
    },
    {
      step: "02",
      phase: "STYLE",
      title: "3D Showroom Interaktif & Mannequin Outfit Studio",
      actor: "Shopper",
      userAction:
        "Membuka /showroom atau /outfit-studio untuk mengamati garment dalam 3D, memadukan slot Outerwear/Top/Bottom/Footwear, dan menyimpan ensambel pilihan ke /account/outfits.",
      systemAction:
        "@arven/three-engine men-streaming model GLB berstatus AssetStatus yang disetujui dari MinIO/R2 dengan fallback poster 2D otomatis kalau konteks GPU tidak tersedia.",
      guarantee: "Pipeline aset 3D tidak pernah memblokir atau merusak pengalaman cart inti.",
    },
    {
      step: "03",
      phase: "PRICE & LOCK",
      title: "Cart Otoritatif Server & Reservasi Stok Atomik Terurut",
      actor: "Checkout Engine (apps/api)",
      userAction:
        "Shopper mengirim detail pengiriman, kode kupon opsional, dan header Idempotency-Key di /checkout untuk memulai pembayaran.",
      systemAction:
        "Menghitung ulang harga setiap SKU, pajak, ongkir, dan diskon kupon murni di server; mengambil row lock yang diurutkan per variant_id lalu menulis record RESERVATION ke inventory_movements.",
      guarantee: "Atomic locking bebas deadlock membuat oversell saat drop bersamaan mustahil terjadi secara matematis.",
    },
    {
      step: "04",
      phase: "SETTLE",
      title: "Verifikasi Pembayaran Midtrans & Deduplikasi Webhook",
      actor: "Midtrans Gateway & Payment Worker",
      userAction:
        "Shopper menyelesaikan pembayaran IDR lewat Snap (Virtual Account, QRIS, Kartu, atau E-Wallet).",
      systemAction:
        "Memverifikasi signature webhook Midtrans SHA-512, mengecek ulang status transaksi otoritatif lewat API Midtrans getStatus, mencatat baris payment_events yang terdeduplikasi, lalu mentransisi PaymentStatus -> PAID & RESERVATION -> SALE.",
      guarantee: "Webhook duplikat atau palsu tidak bisa menagih ganda, mengurangi stok dua kali, atau memalsukan order terbayar.",
    },
    {
      step: "05",
      phase: "FULFILL",
      title: "Fulfillment Admin, Pelacakan Pengiriman & Return Terjaga",
      actor: "Admin Operasional (TOTP MFA)",
      userAction:
        "Tim ops mengemas pengiriman di apps/admin (/orders), mendaftarkan resi kurir, dan memproses permintaan return pelanggan dari /account/returns.",
      systemAction:
        "Menggeser ShipmentStatus & OrderStatus lewat transisi state machine yang tervalidasi; return yang disetujui menambah baris ledger RETURN_TO_STOCK dan mengantrikan notifikasi pelanggan.",
      guarantee: "Setiap mutasi admin tercatat di audit_logs lengkap dengan identitas aktor, role, dan diff transisi penuh.",
    },
  ],
  moduleGroups: [
    "All",
    "Storefront & Pengalaman 3D",
    "Commerce, Inventori & Pembayaran",
    "Admin ops, RBAC & worker",
  ],
  modules: [
    {
      code: "ST-01",
      name: "Storefront Editorial, Lookbook & Journal",
      group: "Storefront & Pengalaman 3D",
      summary: "Storefront luxury Next.js 16 + React 19 yang mencakup koleksi, lookbook, halaman detail produk, dan journal editorial.",
      capabilities: [
        "Route khusus untuk /shop, /products/[slug], /collections/[slug], /lookbook/[slug], /journal/[slug]",
        "Indikator stok varian yang digerakkan server dan gambar arsip responsif",
        "Pusat akun pelanggan untuk order, outfit tersimpan, return, dan manajemen sesi aktif",
      ],
    },
    {
      code: "ST-02",
      name: "Virtual 3D Showroom & Outfit Studio (@arven/three-engine)",
      group: "Storefront & Pengalaman 3D",
      summary: "Showroom React Three Fiber 9 lazy-load dan engine styling mannequin rig dengan fallback Commerce-First yang terverifikasi.",
      capabilities: [
        "Mannequin rig berbasis slot yang memadukan garment Outerwear, Top, Bottom, dan Footwear",
        "Tata kelola AssetStatus memastikan hanya model GLB yang lolos QA yang dirender live",
        "Degradasi anggun ke poster editorial pilihan di GPU mobile yang terbatas",
      ],
    },
    {
      code: "CM-01",
      name: "Katalog, Koleksi, Harga & Promosi",
      group: "Commerce, Inventori & Pembayaran",
      summary: "Katalog fashion terstruktur dengan matriks varian, koleksi musiman pilihan, dan aturan kupon yang divalidasi server.",
      capabilities: [
        "Varian garment multi-atribut (size, colorway, edisi arsip) dengan SKU unik",
        "Engine harga otoritatif server yang mencegah manipulasi cart dari sisi klien",
        "Kupon promo berbatas waktu dengan batas pemakaian dan pengawas minimum belanja IDR",
      ],
    },
    {
      code: "CM-02",
      name: "Inventori Atomik 4-Layer & Ledger Pergerakan Stok",
      group: "Commerce, Inventori & Pembayaran",
      summary: "Engine reservasi stok varian bebas deadlock yang ditopang ledger append-only inventory_movements.",
      capabilities: [
        "Locking variant_id terurut menghilangkan deadlock database saat checkout bersamaan",
        "Tipe movement yang immutable: RECEIPT, RESERVATION, RELEASE, SALE, ADJUSTMENT, RETURN_TO_STOCK",
        "Worker kedaluwarsa BullMQ otomatis mengembalikan reservasi yang ditinggalkan ke stok",
      ],
    },
    {
      code: "CM-03",
      name: "Checkout 4-Layer, Order & Pembayaran Midtrans",
      group: "Commerce, Inventori & Pembayaran",
      summary: "Orkestrasi checkout idempoten dengan verifikasi kriptografis Midtrans dan state machine Order/Payment yang terpisah.",
      capabilities: [
        "Pemberlakuan Idempotency-Key wajib di semua request inisiasi checkout",
        "Validasi signature Midtrans + verifikasi getStatus aktif + dedup payment_events",
        "Machine OrderStatus dan PaymentStatus yang independen mencegah lompatan state ilegal",
      ],
    },
    {
      code: "CM-04",
      name: "Pengiriman, Return & Ulasan Terverifikasi",
      group: "Commerce, Inventori & Pembayaran",
      summary: "Lifecycle pasca-beli menyeluruh yang mencakup tarif pengiriman Indonesia, return RMA, dan ulasan pelanggan terverifikasi.",
      capabilities: [
        "State machine ShipmentStatus dan ReturnStatus khusus dengan riwayat audit",
        "Workflow inspeksi return yang secara opsional mengembalikan inventori lewat RETURN_TO_STOCK",
        "Intake dan pelacakan return mandiri pelanggan lewat /account/returns",
      ],
    },
    {
      code: "OP-01",
      name: "Console Admin Charcoal Gelap, RBAC & TOTP MFA",
      group: "Admin ops, RBAC & worker",
      summary: "Portal operasional Next.js 16 khusus (apps/admin) yang melindungi katalog, CMS, pengalaman 3D, order, dan kesehatan runtime.",
      capabilities: [
        "Hashing kredensial Argon2id dengan TOTP MFA wajib (/mfa/setup & /mfa/verify)",
        "Role RBAC granular (/users, /roles) dan inspector /audit-logs yang immutable",
        "Dashboard runtime operasional (/ops/runtime) plus manajer CMS & showroom 3D",
      ],
    },
    {
      code: "OP-02",
      name: "Armada Worker Async BullMQ 6 dengan 8 Queue",
      group: "Admin ops, RBAC & worker",
      summary: "Processor apps/worker NestJS 12 + Redis 8 khusus yang mengisolasi job transaksional prioritas tinggi dari pipeline media.",
      capabilities: [
        "8 queue terisolasi: payment, inventory, order, shipping, notification, media, 3d-assets, analytics",
        "Exponential retry backoff dan visibilitas dead-letter untuk triase ops",
        "Memisahkan email, optimasi GLB, dan analytics dari latensi API checkout",
      ],
    },
  ],
  architecture: [
    { id: "ar-web", label: "Storefront + Admin", sublabel: "Next.js 16 · React 19 · R3F 9", layer: "client" },
    { id: "ar-api", label: "NestJS 12 ESM API", sublabel: "17 Modules · 5 State Machines", layer: "orchestration" },
    { id: "ar-wrk", label: "BullMQ 6 Worker Fleet", sublabel: "8 Redis 8 Queues + Midtrans", layer: "ai" },
    { id: "ar-db", label: "PostgreSQL 18 + S3", sublabel: "Prisma 7 · Atomic Stock Ledger", layer: "data" },
  ],
  invariants: [
    {
      title: "Reservasi Stok Atomik Bebas Deadlock",
      category: "Keamanan Konkurensi",
      detail: "Checkout multi-item mengunci baris varian dalam urutan variant_id naik yang deterministik dan menambah baris RESERVATION sebelum pembayaran.",
    },
    {
      title: "5 State Machine Independen",
      category: "Integritas Domain",
      detail: "OrderStatus, PaymentStatus, ShipmentStatus, ReturnStatus, dan AssetStatus hanya bergerak lewat transition guard yang tervalidasi, bukan patch mentah.",
    },
    {
      title: "Penyelesaian Midtrans Idempoten",
      category: "Keamanan Pembayaran",
      detail: "Menggabungkan Idempotency-Key klien, verifikasi SHA-512 webhook, konfirmasi live Midtrans getStatus, dan deduplikasi payment_events.",
    },
    {
      title: "Progressive Enhancement 3D Commerce-First",
      category: "Resiliensi UX",
      detail: "Penemuan katalog penuh, cart, dan checkout jalan tanpa dependensi WebGL sama sekali; 3D Showroom dan Outfit Studio terdegradasi anggun ke poster.",
    },
  ],
  techStack: [
    "Next.js 16 + React 19",
    "React Three Fiber 9",
    "NestJS 12 ESM + Express 5",
    "PostgreSQL 18",
    "Prisma 7 (PrismaPg)",
    "Redis 8 + BullMQ 6",
    "Midtrans Gateway",
    "MinIO / R2 S3",
    "Argon2id + TOTP MFA",
    "Turborepo",
  ],
};
