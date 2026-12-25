import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const BEYOND_RAG_CASE_STUDY: CaseStudyRecord = {
  slug: "beyond-rag",
  index: "05",
  title: "Beyond RAG: Agentic Search Platform",
  shortTitle: "Beyond RAG",
  subtitle: "BE + FE_Beyond-RAG-Artificial-Super-Intelligence · Edge ASI Engine 17 Modul & Chat PWA Virtualized",
  tagline:
    "Platform Agentic RAG yang jalan di edge lewat Cloudflare Workers + Hono + Neon pgvector, mencapai akurasi evaluasi 100/100 dengan Quad-Fusion D-RRF, verifikasi anti-hallucination 5 lapis, failover otomatis antar 4 LLM, plus chat & admin PWA Next.js berbasis TanStack Virtual yang mulus di 60fps.",
  category: "AI Agentic & Platform Pencarian Edge",
  year: "2026",
  role: "Pembuat, Arsitek AI Edge & Insinyur Full-Stack",
  scopeBadge: "17 Modul ASI · Eval 100/100 · Cascade 4 LLM",
  heroImage: "/images/redesign/proj-beyond-rag.jpg",
  repoUrl: "https://github.com/vickyymosafan/BE_Beyond-RAG-Artificial-Super-Intelligence",
  repoLabel: "Repo backend (ASI Edge)",
  secondaryLink: {
    label: "Repo Frontend (Next.js UI)",
    href: "https://github.com/vickyymosafan/FE_Beyond-RAG-Artificial-Super-Intelligence",
  },
  stats: [
    {
      value: "100/100",
      label: "Benchmark Evaluasi",
      detail: "Akurasi 100% (evaluation_results_100.json)",
    },
    {
      value: "17 Modul",
      label: "Pipeline Edge ASI",
      detail: "Quad-Fusion D-RRF, Multi-Hop & Self-Critic",
    },
    {
      value: "4-LLM",
      label: "Cascade Failover",
      detail: "Gemini -> Groq -> Cohere -> OpenRouter",
    },
    {
      value: "350 Pengguna",
      label: "$0/mo Free-Tier",
      detail: "2 SQLite Durable Objects + KV L1/L2 Cache",
    },
  ],
  storyIntro:
    "Masalahnya sederhana: chatbot RAG satu-lewatan biasa langsung jebol begitu mahasiswa mengajukan pertanyaan majemuk yang membentang di 144 halaman, 40 tabel, dan 133 gambar dari buku panduan TA, KP, dan kurikulum. Jadinya mereka mengarang aturan yang ngasal, atau crash total pas satu provider LLM kena limit harian.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "LEWATI RAG SATU-LEWATAN",
      title: "Penalaran Agentic 17 Modul & Pencegahan Hallucination 5 Lapis",
      body: "Alih-alih melempar query mentah user langsung ke satu pencarian vektor, backend Beyond RAG di Cloudflare Workers + Hono menjalankan pipeline ASI 17 modul di src/asi/: klasifikasi query, rewriting, dekomposisi sub-pertanyaan kondisional, Dynamic Score-Aware Quad-Fusion D-RRF yang menggabungkan Neon pgvector (768-dim) dengan full-text search tsvector bahasa Indonesia, multi-hop retrieval, reranking, kompresi konteks, pengecekan grounding Jaccard, plus loop korektif Self-Critic yang otomatis mencoba ulang setiap kali grounding turun di bawah 0.80.",
      calloutLabel: "Benchmark Terverifikasi",
      calloutValue: "100 / 100 query lolos (0 gagal, accuracyRate 1.00) di evaluation_results_100.json.",
    },
    {
      index: "02",
      eyebrow: "RESILIENSI EDGE BIAYA NOL",
      title: "Circuit Breaker 4-LLM, Durable Objects & KV Cache yang Memperbaiki Diri",
      body: "Arsitekturnya dirancang untuk melayani 350 mahasiswa bersamaan dengan anggaran $0/bulan di free-tier. Dua Cloudflare Durable Objects berbasis SQLite (RateLimiterDO dan ProviderRateLimiterDO) mengatur konkurensi per-user dan kuota RPD provider dengan circuit breaker 5 kegagalan/menit yang kaskade melewati Gemini 2.5/2.0 Flash, Groq, Cohere Command-A, dan OpenRouter. KV cache L1 exact + L2 semantic bikin jawaban ulang tampil di bawah 500ms, sementara Edge License Guard (origin binding + owner secret) memblokir clone tanpa izin.",
      calloutLabel: "Korpus Multimodal",
      calloutValue: "unpdf + mammoth.js menyerap chunk teks PDF/DOCX, tabel Markdown & caption gambar R2.",
    },
    {
      index: "03",
      eyebrow: "UI/UX KONVERSASIONAL AKADEMIK",
      title: "Chat PWA Virtualized 60fps, Sitasi Inline & Konsol Ingestion Admin",
      body: "Frontend pendampingnya memakai Next.js + React + Shadcn UI dengan palet science-terminal OKLCH cyan-teal gelap, dipadukan TanStack Virtual supaya percakapan panjang tetap 60fps, react-markdown + tabel GFM + rendering math LaTeX, sitasi tingkat halaman yang bisa diklik ([Panduan TA SI 2026, Hal 34]), voice speech recognition, onboarding tour driver.js, PWA yang bisa diinstall offline, /admin/dashboard terautentikasi untuk kelola PDF/DOCX, plus Mock Engine Mode bawaan supaya reviewer bisa uji alur UI lokal tanpa API key.",
      calloutLabel: "OpenAPI + Mock Mode",
      calloutValue: "Typed client di-generate dari openapi.yaml + mode streaming sintetis untuk dev.",
    },
  ],
  designSystem: {
    themeLabel: "Sistem Science Terminal OKLCH Deep Teal-Obsidian",
    philosophy:
      "Interface riset akademik yang mengutamakan kejelasan: fokus glassmorphic yang seimbang dengan transparansi sitasi yang padat, setiap klaim faktual terlihat jelas terhubung ke dokumen sumber dan nomor halamannya.",
    geometryRule: "Radius terminal yang presisi (kartu 2px-12px), hairline cyan yang tajam, dan badge verifikasi kontras tinggi.",
    densityRule: "Sidebar history yang bisa dilipat + kolom baca virtualized 60fps + konsol korpus admin bertipe tabel yang bersih.",
    swatches: [
      { name: "Kanvas Deep Teal", hex: "#061014", role: "Permukaan Utama Science-Terminal Gelap", onHex: "#E2F8FA" },
      { name: "Panel Kaca", hex: "#0D1D25", role: "Kartu Jawaban AI & Permukaan Sidebar", onHex: "#E2F8FA" },
      { name: "Cyan Elektrik", hex: "#22D3EE", role: "CTA Utama, Sitasi Aktif & Fokus", onHex: "#061014" },
      { name: "Emerald Grounded", hex: "#34D399", role: "Self-Critic PASS & Bukti Grounded", onHex: "#061014" },
      { name: "Amber Multi-Hop", hex: "#F5A623", role: "Sub-Pertanyaan, LaTeX & Telemetri RPD", onHex: "#061014" },
      { name: "Tinta Cyan Es", hex: "#E2F8FA", role: "Teks Baca Utama Kontras Tinggi", onHex: "#061014" },
      { name: "Slate Redup", hex: "#94A3B8", role: "Reasoning Trace & Label Sekunder", onHex: "#061014" },
    ],
    typography: [
      {
        role: "Pembacaan Konversasional & UI",
        family: "Inter / Plus Jakarta Sans",
        usage: "Jawaban akademik, tabel Markdown, form korpus admin, navigasi",
        sample: "Bobot Tugas Akhir 6 SKS · [Panduan TA SI 2026, Hal 34]",
      },
      {
        role: "Reasoning Trace & Telemetri",
        family: "Source Code Pro / JetBrains Mono",
        usage: "Log pipeline ASI, chip sitasi, persamaan LaTeX, counter confidence & RPD",
        sample: "Quad-Fusion D-RRF: 0.91 · Self-Critic: 0.94 PASS",
      },
    ],
    uxPrinciples: [
      "Setiap jawaban menampilkan chip inline [Dokumen, Halaman X] plus status confidence dan grounding, jadi mahasiswa bisa cek fakta langsung.",
      "TanStack Virtual menjaga scroll tetap terkunci di 60fps, bahkan untuk thread riset TA panjang multi-turn.",
      "Input suara dan PWA yang bisa diinstall mendukung mahasiswa mobile-first yang mengecek aturan kampus di jalan.",
      "Mock Engine Mode memungkinkan pengujian frontend secara lokal penuh tanpa ribet API key saat review teknis.",
    ],
  },
  uiScreens: [
    {
      id: "beyond-rag-chat-ui",
      tabLabel: "Chat UI Agentic",
      title: "Chat Akademik Virtualized 60fps dengan Sitasi, Tabel & LaTeX",
      routeBadge: "/ · Next.js + TanStack Virtual + Shadcn UI",
      summary:
        "Tangkapan ini memperlihatkan UI riset konversasional dengan tabel Markdown, persamaan LaTeX, chip sitasi tingkat halaman, input suara, dan reasoning trace ASI.",
      uxHighlights: [
        "Me-render tabel GFM Markdown terstruktur & formula LaTeX inline tanpa jank layout.",
        "Kartu reasoning trace menampilkan kelas query, skor D-RRF, grounding Jaccard, dan provider LLM yang menang.",
        "Mendukung input suara speech-to-text, onboarding tour, dan instalasi PWA.",
      ],
    },
    {
      id: "beyond-rag-admin-dashboard",
      tabLabel: "Admin & Ingestion",
      title: "/admin/dashboard Terlindungi JWT & Pipeline PDF/DOCX Multimodal",
      routeBadge: "/admin/dashboard · unpdf + mammoth.js + Neon",
      summary:
        "Menampilkan konsol admin untuk upload buku panduan PDF/DOCX berversi, inspeksi chunk dan tabel hasil ekstraksi plus gambar R2, melihat log pembelajaran ASI, dan menginvalidasi entri KV cache basi secara otomatis.",
      uxHighlights: [
        "Melacak versi dokumen, jumlah halaman, jumlah chunk, tabel terekstrak, dan referensi gambar R2.",
        "Soft-delete chunk yang sudah tergantikan (is_active = false) dan membersihkan key KV cache terdampak otomatis.",
        "Dilindungi login admin JWT HMAC-SHA256 dan Edge License Guard.",
      ],
    },
    {
      id: "beyond-rag-asi-pipeline",
      tabLabel: "Alur ASI 17 Modul",
      title: "Quad-Fusion D-RRF, Multi-Hop Retrieval & Guard Hallucination 5 Lapis",
      routeBadge: "src/asi/* · Cloudflare Workers + Hono 4.7",
      summary:
        "Diagram ini memetakan seluruh 17 modul ASI backend dan lima lapis pencegahan hallucination, termasuk threshold retrieval (>= 0.82 menjawab, < 0.55 abstain) serta regenerasi Self-Critic.",
      uxHighlights: [
        "Menggabungkan dense search Neon pgvector 768-dim dengan lexical search tsvector bahasa Indonesia lewat D-RRF.",
        "Menerapkan 5 barier hallucination independen, dari aturan prompt ketat sampai verifikasi Jaccard.",
        "Diverifikasi dengan 100 query evaluasi akademik bahasa Indonesia asli, hasilnya 100/100 PASS.",
      ],
    },
    {
      id: "beyond-rag-llm-cascade",
      tabLabel: "Failover 4-LLM & DO",
      title: "Router LLM Circuit-Breaker, SQLite Durable Objects & KV Cache",
      routeBadge: "wrangler.jsonc · RateLimiterDO + ProviderRateLimiterDO",
      summary:
        "Diagram resiliensi yang memperlihatkan failover otomatis empat provider (Gemini -> Groq -> Cohere -> OpenRouter), kontrol konkurensi Durable Object untuk 350 pengguna, dan pacing anggaran RPD $0/bulan.",
      uxHighlights: [
        "Alur ini menunjukkan bagaimana circuit-breaker berpindah provider saat kuota atau error melewati batas.",
        "Membongkar preprocessing (rewrite, critic, corrective) ke Groq (14.4K RPD) untuk melindungi kuota Gemini.",
        "KV cache L1 exact + L2 semantic yang memperbaiki diri mencapai cache hit rate >80% di bawah 500ms.",
      ],
    },
  ],
  workflowTitle: "Alur Pencarian & Verifikasi Agentic ASI End-to-End",
  workflowSubtitle:
    "Bagaimana pertanyaan natural-language seorang mahasiswa berjalan dari PWA Next.js virtualized melewati 17 modul ASI Cloudflare Workers, Neon pgvector, 5 pengecekan hallucination, dan failover 4-LLM.",
  workflowSteps: [
    {
      step: "01",
      phase: "INGEST",
      title: "Parsing PDF/DOCX Multimodal, Hierarchy Chunking & Indexing",
      actor: "Admin Akademik (/admin/dashboard)",
      userAction:
        "Login via JWT HMAC-SHA256 lalu mengupload buku panduan akademik baru atau versi terbaru (PDF atau DOCX).",
      systemAction:
        "unpdf & mammoth.js mengekstrak hierarki teks (bab -> sub-bab -> paragraf), tabel Markdown/JSON ke extracted_tables, dan gambar ke R2 extracted_images; generate embedding 768-dim di Neon pgvector + tsvector FTS bahasa Indonesia, lalu memicu cache-invalidation.ts.",
      guarantee: "Versi dokumen lama ter-soft-delete rapi (is_active = false) dan entri KV cache basi langsung dibersihkan.",
    },
    {
      step: "02",
      phase: "EDGE GUARD",
      title: "Origin License Binding, Rate Limiting Durable Object & Probe Cache",
      actor: "Cloudflare Worker + SQLite Durable Objects",
      userAction:
        "Mahasiswa mengirim pertanyaan akademik yang diketik atau ditranskrip dari suara lewat PWA Next.js.",
      systemAction:
        "Edge License Guard memverifikasi Origin/Secret yang sah; RateLimiterDO menegakkan konkurensi adil untuk 350 pengguna; cache.ts memeriksa KV cache L1 exact dan L2 semantic sebelum satu token LLM pun dibelanjakan.",
      guarantee: "Clone tanpa izin dapat 403 Forbidden; >80% query berulang kembali dalam <500ms tanpa biaya token.",
    },
    {
      step: "03",
      phase: "CLASSIFY & EXPAND",
      title: "Klasifikasi Query, Rewriting & Sub-Pertanyaan Multi-Hop",
      actor: "ASI Pre-Processor (classifier.ts, rewriter.ts, sub-question.ts)",
      userAction:
        "Menunggu dengan nyaman sambil melihat feedback tahap berpikir secara live di viewport chat.",
      systemAction:
        "Classifier berbasis rule mendeteksi intent teks, tabel, gambar, atau kompleks; Groq me-rewrite query jadi varian semantik dan secara kondisional memecah pertanyaan multi-bagian jadi sub-query yang tertarget.",
      guarantee: "Membongkar preprocessing ke Groq (14,400 RPD) menjaga budget Gemini 1,500 RPD tetap tersisa untuk sintesis akhir.",
    },
    {
      step: "04",
      phase: "QUAD-FUSION",
      title: "Dynamic Score-Aware Quad-Fusion D-RRF & Multi-Hop Retrieval",
      actor: "Retrieval Engine (retrieval.ts, multi-hop.ts, rerank.ts, compressor.ts)",
      userAction:
        "Menerima akurasi lintas-dokumen di panduan TA, KP, KKN, dan Kurikulum secara otomatis.",
      systemAction:
        "Query Neon pgvector cosine similarity + tsvector BM25 bahasa Indonesia + extracted_tables + extracted_images, menggabungkan peringkat lewat score-aware D-RRF, menjalankan hop lanjutan bila perlu, lalu mengompres konteks.",
      guarantee: "Retrieval gate menolak match lemah (< 0.55 abstain; >= 0.82 langsung sintesis grounded).",
    },
    {
      step: "05",
      phase: "SELF-CRITIC",
      title: "Grounding Anti-Hallucination 5 Lapis & Regenerasi Korektif",
      actor: "Verification Loop (grounding.ts, critic.ts, corrective.ts, self-improver.ts)",
      userAction:
        "Menerima klaim yang strictly grounded dengan tag sitasi persis [Dokumen, Halaman X].",
      systemAction:
        "Provider router generate jawaban via Gemini 2.5 Flash (fallback ke Groq -> Cohere -> OpenRouter saat circuit break); Grounding Validator (Jaccard + exact phrase check) dan Groq Self-Critic menilai faithfulness dan memicu maksimal 2 retry korektif jika skor < 0.80.",
      guarantee: "Akurasi evaluasi 100/100 tanpa satu pun aturan yang diarang-arang atau referensi halaman tanpa sitasi.",
    },
    {
      step: "06",
      phase: "STREAM & LEARN",
      title: "Rendering Virtualized 60fps, KV Caching Dinamis & Log Feedback",
      actor: "Next.js PWA + KV Cache (feedback.ts)",
      userAction:
        "Membaca tabel Markdown, formula LaTeX, dan mengklik chip sitasi inline untuk melihat halaman sumber; opsional mengirim feedback.",
      systemAction:
        "TanStack Virtual me-render riwayat pesan di 60fps; jawaban terverifikasi ber-confidence tinggi ditulis ke KV cache yang memperbaiki diri dengan TTL hit-scaled dan mencatat telemetri ke tabel pembelajaran ASI.",
      guarantee: "UX mahasiswa yang cepat dan tangguh, dengan efisiensi cache hit yang membaik secara organik seiring waktu.",
    },
  ],
  moduleGroups: [
    "All",
    "Edge ASI Engine 17 Modul",
    "Ingestion Multimodal & DB",
    "PWA Frontend & Keamanan Edge",
  ],
  modules: [
    {
      code: "ASI-01",
      name: "Query Intelligence (classifier, router, rewriter, sub-question)",
      group: "Edge ASI Engine 17 Modul",
      summary: "Deteksi intent, rewriting query semantik, dan dekomposisi multi-hop kondisional.",
      capabilities: [
        "Classifier berbasis rule mendeteksi bentuk query teks, tabel, gambar, dan majemuk tanpa biaya ($0)",
        "Query rewriter bertenaga Groq memperluas akronim akademik (TA, KP, KKN, SKS, IPK)",
        "Sub-question engine memecah regulasi multi-bagian jadi query atomik yang siap di-retrieval",
      ],
    },
    {
      code: "ASI-02",
      name: "Quad-Fusion Retrieval, Multi-Hop, Rerank & Compression",
      group: "Edge ASI Engine 17 Modul",
      summary: "Retrieval hybrid score-aware yang menggabungkan semantik vektor, FTS bahasa Indonesia, tabel, dan metadata gambar.",
      capabilities: [
        "Dynamic Score-Aware Quad-Fusion D-RRF yang memfusikan Neon pgvector (768-dim) + tsvector('indonesian')",
        "Loop multi-hop mengikuti referensi silang antara bab skripsi dan tabel lampiran",
        "Reranker & context compressor membuang noise supaya konteks LLM tetap tajam dan hemat token",
      ],
    },
    {
      code: "ASI-03",
      name: "Anti-Hallucination 5 Lapis, Self-Critic & Self-Improver",
      group: "Edge ASI Engine 17 Modul",
      summary: "Verifikasi faithfulness loop tertutup yang mencegah klaim akademik tanpa dukungan.",
      capabilities: [
        "Grounding validator menggabungkan similaritas Jaccard + exact phrase matching terhadap chunk yang di-retrieval",
        "Groq Self-Critic memberi skor faithfulness (0-1) dan memicu retry corrective.ts saat < 0.80",
        "Modul self-improver, swarm, dan feedback paralel melacak telemetri kualitas di seluruh eval 100-query",
      ],
    },
    {
      code: "ASI-04",
      name: "Cascade Circuit-Breaker 4-LLM & KV Cache yang Memperbaiki Diri",
      group: "Edge ASI Engine 17 Modul",
      summary: "Routing multi-provider tanpa downtime yang dipadukan caching Cloudflare KV L1/L2 hit-scaled.",
      capabilities: [
        "Rantai failover otomatis: Gemini 2.5/2.0 Flash -> Groq -> Cohere Command-A -> OpenRouter free",
        "Circuit breaker terbuka setelah 5 kegagalan provider dalam 1 menit via ProviderRateLimiterDO",
        "Cache L1 exact + L2 semantic dengan TTL dinamis dan invalidasi instan saat dokumen diperbarui",
      ],
    },
    {
      code: "ING-01",
      name: "Pipeline Ingestion Multimodal (unpdf, mammoth, AcademicChunker)",
      group: "Ingestion Multimodal & DB",
      summary: "Parsing dan indexing hierarkis otomatis untuk buku panduan akademik PDF dan DOCX.",
      capabilities: [
        "Mengekstrak 144+ halaman, 40 tabel Markdown/JSON (extracted_tables), dan 133 gambar R2 (extracted_images)",
        "Chunking parent-child sadar hierarki yang menjaga konteks Bab -> Sub-bab -> Pasal",
        "Skema Neon Serverless PostgreSQL ternormalisasi dengan document_versions dan flag soft-delete",
      ],
    },
    {
      code: "FE-01",
      name: "Next.js Virtualized Chat PWA, Konsol Admin & Mock Mode",
      group: "PWA Frontend & Keamanan Edge",
      summary: "UI riset konversasional 60fps, kelola korpus admin, dan mode dev tanpa API key untuk recruiter.",
      capabilities: [
        "Virtualisasi pesan TanStack Virtual, react-markdown + tabel GFM + math LaTeX + input suara",
        "Dashboard admin (/admin/dashboard) dengan auth JWT, kartu statistik, dialog upload, & log pembelajaran ASI",
        "Typed client hasil generate OpenAPI (openapi.yaml), PWA sw.js, tour driver.js, & Mock Engine Mode",
      ],
    },
    {
      code: "SEC-01",
      name: "Edge License Guard & Rate Limiter SQLite Durable Object",
      group: "PWA Frontend & Keamanan Edge",
      summary: "Pengerasan edge tingkat produksi yang menjaga route API, kuota, dan kekayaan intelektual.",
      capabilities: [
        "Origin/Domain Binding + Owner Secret Token mengembalikan 403 Forbidden untuk clone tanpa izin",
        "RateLimiterDO & ProviderRateLimiterDO (Durable Objects berbasis SQLite) membatasi penyalahgunaan di 350 pengguna",
        "Security header ketat, sanitasi input, dan monitor kuota RPD (rpd-tracker.ts)",
      ],
    },
  ],
  architecture: [
    { id: "br-fe", label: "Next.js PWA + Admin", sublabel: "TanStack Virtual · LaTeX · Voice", layer: "client" },
    { id: "br-edge", label: "Cloudflare Workers + Hono", sublabel: "17 Modul ASI · 2 SQLite DO", layer: "orchestration" },
    { id: "br-llm", label: "Circuit Cascade 4-LLM", sublabel: "Gemini · Groq · Cohere · OpenRouter", layer: "ai" },
    { id: "br-db", label: "Neon pgvector + KV + R2", sublabel: "768-dim + FTS ID · Eval 100/100", layer: "data" },
  ],
  invariants: [
    {
      title: "Anti-Hallucination 5 Lapis & Penegakan Sitasi",
      category: "AI Grounding",
      detail: "Menggabungkan prompt abstain yang ketat, threshold retrieval >= 0.82 / < 0.55, sitasi wajib [Dokumen, Hal X], pengecekan grounding Jaccard, dan regenerasi korektif saat skor < 0.80.",
    },
    {
      title: "Failover Otomatis Circuit-Breaker 4 Provider",
      category: "Ketersediaan Tinggi",
      detail: "Trip setelah 5 error/menit via ProviderRateLimiterDO lalu kaskade mulus melewati Gemini, Groq, Cohere Command-A, dan OpenRouter dalam batas anggaran free-tier $0/bulan.",
    },
    {
      title: "Edge License Guard & Rate Limiting Durable Object",
      category: "Keamanan Edge",
      detail: "Origin/Domain binding dan verifikasi Owner Secret melindungi endpoint Cloudflare Worker sementara SQLite Durable Objects menjamin konkurensi adil untuk 350 pengguna.",
    },
    {
      title: "Korpus Berversi & Invalidasi KV Cache Otomatis",
      category: "Konsistensi Data",
      detail: "Upload ulang dokumen melakukan soft-delete pada chunk yang tergantikan (is_active = false) dan langsung menginvalidasi entri KV cache terdampak, jadi aturan akademik yang kedaluwarsa tidak pernah tersaji.",
    },
  ],
  techStack: [
    "Cloudflare Workers",
    "Hono 4.7 + Zod",
    "SQLite Durable Objects",
    "Cloudflare KV + R2",
    "Neon Serverless PostgreSQL",
    "pgvector (768-dim) + ID FTS",
    "Next.js + React + Shadcn UI",
    "TanStack Virtual",
    "Gemini · Groq · Cohere · OpenRouter",
    "unpdf + mammoth.js",
  ],
};
