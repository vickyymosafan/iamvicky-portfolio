import type {
  UiScreenId,
  UiScreenImage,
  UiScreenShowcase,
} from "@/domain/case-study";

/**
 * Real product captures used by the Visual UI/UX Showcase.
 * Every entry points at an authentic screenshot or blueprint diagram that
 * ships in `public/images/case-studies` — no recreated mockups.
 */
const SHOWCASE_MEDIA: Partial<Record<UiScreenId, UiScreenImage[]>> = {
  "buildflow-exec-dashboard": [
    {
      src: "/images/case-studies/buildflow-dashboard.webp",
      width: 1600,
      height: 900,
      kind: "desktop",
      alt: "Dashboard eksekutif BuildFlow dengan ringkasan proyek, nilai kontrak, utilisasi anggaran, arus kas, dan antrean persetujuan.",
      caption:
        "Dashboard direktur: 12 proyek aktif, nilai kontrak, utilisasi anggaran, arus kas bulanan, dan approval queue dalam satu layar.",
    },
  ],
  "buildflow-mobile-pwa": [
    {
      src: "/images/case-studies/buildflow-mobile-site.webp",
      width: 900,
      height: 1200,
      kind: "mobile",
      alt: "Laporan harian site ops BuildFlow di layar mobile dengan form cuaca, tenaga kerja, progres, dan foto lapangan.",
      caption:
        "Daily Site Report di ponsel: form satu kolom, target sentuh besar, dan antrean sinkronisasi saat sinyal hilang.",
    },
  ],
  "buildflow-process-erd": [
    {
      src: "/images/case-studies/buildflow-process.webp",
      width: 1849,
      height: 1006,
      kind: "diagram",
      alt: "Diagram proses enam tahap siklus konstruksi BuildFlow dari akuisisi sampai closeout.",
      caption:
        "Alur nilai konstruksi enam tahap: akuisisi, perencanaan, pengadaan, eksekusi, kontrol, sampai closeout.",
    },
    {
      src: "/images/case-studies/buildflow-erd.webp",
      width: 1849,
      height: 1144,
      kind: "diagram",
      alt: "Entity relationship diagram BuildFlow yang menghubungkan proyek, BOQ, pengadaan, stok, dan general ledger.",
      caption:
        "ERD konseptual PostgreSQL 16: proyek, BOQ, pengadaan, stok, dan double-entry GL dalam satu peta data.",
    },
  ],
  "arven-storefront-editorial": [
    {
      src: "/images/case-studies/arven-atelier.webp",
      width: 1600,
      height: 640,
      kind: "desktop",
      alt: "Halaman editorial Arven Atelier dengan fotografi busana arkival, tipografi serif, dan harga dalam rupiah.",
      caption:
        "Storefront Arven Atelier: fotografi editorial, tipografi serif, dan harga IDR langsung dari server.",
    },
  ],
  "arven-lookbook": [
    {
      src: "/images/case-studies/arven-lookbook.webp",
      width: 900,
      height: 1200,
      kind: "mobile",
      alt: "Halaman lookbook Arven dengan komposisi busana arkival dan ruang kosong yang lapang.",
      caption:
        "Lookbook arkival: komposisi potret, ruang negatif lapang, dan alur belanja yang tetap ringan tanpa WebGL.",
    },
  ],
  "nexapip-catalog-tester": [
    {
      src: "/images/case-studies/nexapip-market-ui.jpg",
      width: 1440,
      height: 1823,
      kind: "long",
      alt: "Halaman katalog NexaPip Marketplace dengan kartu Expert Advisor, harga rupiah, dan metrik Strategy Tester.",
      caption:
        "Katalog /market NexaPip: harga lifetime dalam rupiah, label Strategy Tester, dan filter strategi di halaman asli.",
    },
    {
      src: "/images/case-studies/nexapip-equity-panel.webp",
      width: 496,
      height: 489,
      kind: "diagram",
      alt: "Panel equity curve dan metrik Strategy Tester NexaPip dengan profit factor, drawdown, dan win rate.",
      caption:
        "Panel equity dan metrik Strategy Tester: profit factor, drawdown, win rate, dan Sharpe dalam satu pandangan.",
    },
  ],
  "nexapip-ex5-vault": [
    {
      src: "/images/case-studies/nexapip-product-detail-ui.jpg",
      width: 1440,
      height: 2460,
      kind: "long",
      alt: "Halaman detail produk NexaPip dengan kartu checkout lifetime, tab detail, dan langkah instalasi MT5.",
      caption:
        "Detail produk QuantGridPro: checkout lifetime, tab backtest dan parameter, serta panduan instalasi MT5.",
    },
    {
      src: "/images/case-studies/nexapip-validation-panel.webp",
      width: 1024,
      height: 572,
      kind: "desktop",
      alt: "Panel validasi biner .ex5 NexaPip yang menampilkan pemeriksaan header dan checksum SHA-256.",
      caption:
        "Validasi biner .ex5: cek header, batas ukuran, dan SHA-256 sebelum file masuk ke vault privat.",
    },
  ],
  "nexapip-buyer-library": [
    {
      src: "/images/case-studies/nexapip-studio-dashboard.webp",
      width: 1024,
      height: 572,
      kind: "desktop",
      alt: "Dashboard studio NexaPip untuk penjual dengan ringkasan pendapatan, rilis, dan koleksi Expert Advisor.",
      caption:
        "Release Studio: pendapatan lifetime, kecepatan rilis, dan status koleksi Expert Advisor penjual.",
    },
    {
      src: "/images/case-studies/nexapip-upload-dropzone.webp",
      width: 1024,
      height: 572,
      kind: "desktop",
      alt: "Dropzone upload .ex5 NexaPip dengan petunjuk format file dan validasi biner.",
      caption:
        "Dropzone rilis .ex5: validasi ekstensi, ukuran, header, dan checksum sebelum publikasi.",
    },
  ],
  "nexapip-mayar-circuit": [
    {
      src: "/images/case-studies/nexapip-home-full.webp",
      width: 1280,
      height: 4583,
      kind: "long",
      alt: "Tangkapan halaman penuh beranda NexaPip Marketplace dari hero sampai bagian studio pengembang.",
      caption:
        "Beranda penuh NexaPip: hero maskot, diagram circuit empat tahap, showcase keamanan .ex5, dan katalog EA.",
    },
  ],
  "craftrig-dag-locks": [
    {
      src: "/images/case-studies/craftrig-dag-studio.webp",
      width: 1920,
      height: 1140,
      kind: "desktop",
      alt: "Studio DAG Craftrig yang menampilkan fase blueprint, task graph, status autopilot, dan file lock.",
      caption:
        "DAG Studio: fase blueprint, task graph, status autopilot, dan kepemilikan file dalam satu peta kerja.",
    },
  ],
  "craftrig-playwright-qa": [
    {
      src: "/images/case-studies/craftrig-playwright-qa.webp",
      width: 1920,
      height: 1140,
      kind: "desktop",
      alt: "Konsol QA Playwright Craftrig dengan hasil audit 13 viewport, tema terang dan gelap, serta temuan aksesibilitas.",
      caption:
        "QA zero-token: 13 viewport, dua tema, axe-core, dan audit WebGL sebelum subagent QA dipanggil.",
    },
  ],
  "craftrig-blueprint-sqlite": [
    {
      src: "/images/case-studies/craftrig-blueprint-sqlite.webp",
      width: 1920,
      height: 1140,
      kind: "desktop",
      alt: "Panel blueprint dan penyimpanan SQLite Craftrig dengan requirement, skill router, dan telemetry WAL.",
      caption:
        "Blueprint Architect dan SQLite WAL: requirement, routing skill, serta telemetry penyimpanan yang ringkas.",
    },
  ],
  "craftrig-quality-gate": [
    {
      src: "/images/case-studies/craftrig-architecture-gate.webp",
      width: 1920,
      height: 1140,
      kind: "diagram",
      alt: "Diagram arsitektur dan quality gate Craftrig dengan lima lapisan clean architecture dan bukti anti-gaming.",
      caption:
        "Quality gate dan lima lapisan arsitektur: bukti per requirement, fileSyncAudit, dan commit lokal tanpa push.",
    },
  ],
  "beyond-rag-chat-ui": [
    {
      src: "/images/case-studies/beyond-rag-chat-ui.webp",
      width: 1920,
      height: 1140,
      kind: "desktop",
      alt: "Antarmuka chat Beyond RAG dengan jawaban akademik, tabel, LaTeX, kutipan halaman, dan jejak penalaran.",
      caption:
        "Chat akademik: jawaban dengan sitasi per halaman, tabel, LaTeX, voice input, dan reasoning trace.",
    },
  ],
  "beyond-rag-admin-dashboard": [
    {
      src: "/images/case-studies/beyond-rag-admin-ui.webp",
      width: 1920,
      height: 1140,
      kind: "desktop",
      alt: "Dashboard admin Beyond RAG untuk unggah PDF dan DOCX, statistik korpus, dan log pembelajaran ASI.",
      caption:
        "Admin ingestion: unggah dokumen, versi korpus, chunk, tabel, gambar R2, dan invalidasi cache.",
    },
  ],
  "beyond-rag-asi-pipeline": [
    {
      src: "/images/case-studies/beyond-rag-asi-pipeline.webp",
      width: 1920,
      height: 1140,
      kind: "diagram",
      alt: "Diagram pipeline 17 modul ASI Beyond RAG dengan quad-fusion retrieval dan lima lapis verifikasi.",
      caption:
        "Pipeline 17 modul ASI: klasifikasi, rewrite, quad-fusion retrieval, multi-hop, dan lima lapis anti-halusinasi.",
    },
  ],
  "beyond-rag-llm-cascade": [
    {
      src: "/images/case-studies/beyond-rag-llm-cascade.webp",
      width: 1920,
      height: 1140,
      kind: "diagram",
      alt: "Diagram cascade empat penyedia LLM Beyond RAG dengan circuit breaker, Durable Object, dan cache KV.",
      caption:
        "Cascade empat LLM: Gemini, Groq, Cohere, dan OpenRouter dengan circuit breaker serta cache KV.",
    },
  ],
};

export type ShowcaseScreen = UiScreenShowcase & {
  images: UiScreenImage[];
};

export function getShowcaseImages(screenId: UiScreenId): UiScreenImage[] {
  return SHOWCASE_MEDIA[screenId] ?? [];
}

/**
 * Keeps only screens backed by real product captures, in the authored order.
 */
export function withShowcaseImages(
  screens: readonly UiScreenShowcase[]
): ShowcaseScreen[] {
  return screens
    .map((screen) => ({
      ...screen,
      images: getShowcaseImages(screen.id),
    }))
    .filter((screen) => screen.images.length > 0);
}

export const ALL_SHOWCASE_MEDIA = SHOWCASE_MEDIA;
