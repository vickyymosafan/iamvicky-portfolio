import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const CRAFTRIG_CASE_STUDY: CaseStudyRecord = {
  slug: "mcp-craftrig",
  index: "04",
  title: "Craftrig MCP Governance Rig",
  shortTitle: "Craftrig MCP",
  subtitle: "vickyymosafan/mcp-craftrig · Rig multi-agent otonom, QA zero-token & proteksi sinkronisasi file",
  tagline:
    "Server open-source TypeScript Strict berbasis MCP SDK v2 yang dirancang sebagai lapisan kontrol, state, dan verifikasi deterministik - tanpa LLM tersembunyi dan tanpa vector/RRF RAG - mengorkestrasi wawancara Blueprint Architect, autopilot DAG Kahn multi-fase, file lock SHA-256 case-insensitive, QA Playwright zero-token, dan quality gate anti-gaming di 6 MCP host, sambil menyerahkan keputusan desain dan copy ke motioncraft-mcp lewat packet DELEGATE_MCP.",
  category: "Server MCP & Tata Kelola Agentic",
  year: "2026",
  role: "Pembuat & Insinyur Sistem Utama",
  scopeBadge: "39 MCP Tools · 16 Skills · 125/125 Tests",
  heroImage: "/images/redesign/proj-mcp-craftrig.webp",
  repoUrl: "https://github.com/vickyymosafan/mcp-craftrig",
  repoLabel: "Lihat repositori Craftrig MCP",
  secondaryLink: {
    label: "3D Visual QA MCP",
    href: "https://github.com/vickyymosafan/mcp_threejs-visual-qa",
  },
  stats: [
    {
      value: "39 Tools",
      label: "Permukaan MCP SDK v2",
      detail: "6 grup tool · nama <= 50 karakter",
    },
    {
      value: "125 / 125",
      label: "Tes PASS (npm run check)",
      detail: "Strict TypeScript · Node >= 22.12",
    },
    {
      value: "13 VPs × 2",
      label: "QA Playwright Zero-Token",
      detail: "320px–1920px · Light/Dark + Axe + WebGL",
    },
    {
      value: "<= 2500 tok",
      label: "Task Packet Adaptif",
      detail: "fast 900 · standard 1500 · deep 2400",
    },
  ],
  storyIntro:
    "Nge-code cepat pakai AI itu gampang; yang susah adalah menjaga workflow multi-agent tetap deterministik di OpenCode, Claude Code, Cursor, VS Code Copilot, Antigravity, dan Windsurf - tanpa LLM tersembunyi yang membengkak, tanpa bentrok overwrite file, dan tanpa klaim UI yang belum diverifikasi. Craftrig menjawabnya sebagai lapisan kontrol, state, dan verifikasi yang murni deterministik, sementara MotionCraft pegang keputusan desain.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "CARA KERJA CRAFTRIG DI BALIK LAYAR",
      title: "Lapisan Kontrol Deterministik — Tanpa LLM Tersembunyi, Tanpa Vector/RRF RAG",
      body: "Craftrig TIDAK menjalankan sesi LLM tersembunyi atau pipeline vector/RRF RAG. Ia bertindak sebagai lapisan kontrol, state, dan verifikasi yang deterministik: routing skill berbasis rule/regex, penjadwalan critical-path dengan algoritma Kahn + reverse topological DP, persistensi hemat lewat node:sqlite WAL, serta verifikasi browser via Playwright/axe-core/WebGL - sementara MCP host (OpenCode, Claude Code, Cursor, VS Code Copilot, Antigravity, atau Windsurf) yang memegang loop LLM dan spawning subagent native.",
      calloutLabel: "SDK v2 Host-Netral",
      calloutValue: "Semua 39 nama tool cocok dengan ^[a-zA-Z0-9_-]{1,50}$ + 16 Agent Skills portabel; desain dan copy didelegasikan ke motioncraft-mcp.",
    },
    {
      index: "02",
      eyebrow: "AUTOPILOT BLUEPRINT & FILE I/O TANPA KONFLIK",
      title: "DAG Kahn Multi-Fase, Lock Case-Insensitive & Baseline SHA-256",
      body: "Kalau blueprint belum ada, craftrig_start_blueprint_interview menjalankan WorkspaceRepoScanner untuk pre-fill framework, router, Tailwind, Three.js, motion, database, auth, dark mode, dan route yang sudah ada, lalu lanjut pertanyaan adaptif plus Blueprint Linter yang menulis spesifikasi REQ-001..N. craftrig_ingest_blueprint mengompilasi SEMUA fase menjadi DAG persisten lengkap dengan telemetri skill yang di-skip. Saat eksekusi, atomic-file-writer.ts (AsyncMutex per-path + Node 22 flush:true + retry Windows EPERM/EBUSY), file-ownership.ts yang case-insensitive (memblokir kolisi NTFS/APFS seperti Navbar.tsx vs navbar.tsx), dan file-fingerprinter.ts (craftrig_check_file_sync) menghabisi race condition overwrite.",
      calloutLabel: "Persistensi Hemat",
      calloutValue: "node:sqlite WAL native (cache cap 512 KB, idle 30 detik auto-close jadi 0 RAM) + task packet adaptif per modelTier (<= 2500 token).",
    },
    {
      index: "03",
      eyebrow: "QA ZERO-TOKEN & QUALITY GATE ANTI-GAMING",
      title: "Verifikasi Deterministik Dulu, Perbaikan 1-Skill Terarah & Final Bundle Otomatis",
      body: "Di state: verify, craftrig_autopilot_next menjalankan pengecekan deterministic zero-token lebih dulu (scan responsive Playwright 13 viewport, @axe-core/playwright WCAG 2.2 AA dual-theme, contrast alpha-composited, polarity, audit WebGL canvas/context-leak, ariaSnapshot, dan skenario E2E non-destruktif) sebelum spawn subagent QA mana pun. Kegagalan memicu 1 task perbaikan single-skill yang terarah dalam batas CRAFTRIG_MAX_REPAIR_ITERATIONS. Di state: done, gate anti-gaming mewajibkan evidence ID plan-scoped (checkpoint accessibility dan typography-color menolak bukti screenshot saja) dan otomatis men-generate fileSyncAudit (warning stale-tab: jangan pernah Overwrite) plus Conventional Commits 1.0.0 (noPush: true).",
      calloutLabel: "Bundle Output Final Otomatis",
      calloutValue: "fileSyncAudit SHA-256 dari disk + Conventional Commits 1.0.0 (noPush) + arsip Brotli .json.br opsional.",
    },
  ],
  designSystem: {
    themeLabel: "Telemetri Deterministik & Multi-Host Developer Experience (DX)",
    philosophy:
      "Dirancang untuk engineer manusia sekaligus agent MCP host: task packet adaptif per modelTier (fast 900, standard 1500, deep 2400; hard cap 2500 token), receipt state-machine yang deterministik (verify -> dispatch -> repair -> waiting -> needs_human -> done), dan diagnostik kegagalan serta stale-tab yang tidak mungkin salah baca.",
    geometryRule: "Panel telemetri tajam ala terminal, chip tool/REQ-ID monospace, kartu status DAG & Autopilot berkode warna.",
    densityRule: "Payload tanpa bloat, dibatasi ke handoff yang benar-benar actionable + blob evidence SHA-256 di disk.",
    swatches: [
      { name: "Obsidian Shell", hex: "#0B0E15", role: "Kanvas Telemetri MCP", onHex: "#F5F6F8" },
      { name: "Console Panel", hex: "#151B27", role: "Permukaan State Autopilot & Audit", onHex: "#F5F6F8" },
      { name: "Amber Gate", hex: "#F5A623", role: "Lock Dispatch & Critical Path", onHex: "#0B0E15" },
      { name: "Glacier Cyan", hex: "#38BDF8", role: "QA Playwright & WebGL Zero-Token", onHex: "#0B0E15" },
      { name: "Verified Pass", hex: "#34D399", role: "Checkpoint PASS Berbasis Evidence", onHex: "#0B0E15" },
      { name: "Gate Block", hex: "#F87171", role: "Drift, Kolisi Lock & Defek A11y", onHex: "#0B0E15" },
      { name: "Muted Steel", hex: "#94A3B8", role: "Timestamp Sekunder & Telemetri", onHex: "#0B0E15" },
    ],
    typography: [
      {
        role: "Heading Arsitektur & Autopilot",
        family: "Space Grotesk",
        usage: "State autopilot, layer Clean Architecture, katalog kapabilitas",
        sample: "Lapisan Kontrol Deterministik · 39 Tools · 125/125 PASS",
      },
      {
        role: "Payload Tool MCP & Audit Sinkronisasi",
        family: "JetBrains Mono",
        usage: "39 nama tool MCP, REQ-ID, baseline SHA-256, Conventional Commits",
        sample: "craftrig_autopilot_next -> state: done (fileSyncAudit PASS)",
      },
    ],
    uxPrinciples: [
      "Konteks Ber-Budget Token: craftrig://plans/{planId}/tasks/{taskId}/packet dibatasi per modelTier (fast 900, standard 1500, deep 2400; hard cap 2500) dengan handoff terstruktur.",
      "QA Zero-Token Dulu: Playwright 13-VP, axe-core, WebGL, dan pengecekan build berjalan deterministik sebelum spawn subagent QA.",
      "Proteksi Save Stale-Tab: fileSyncAudit otomatis mendeteksi file yang hilang, 0 byte, belum merge, atau drift, lalu memperingatkan jangan Overwrite di IDE.",
      "Aman secara Default: audit browser loopback-only, script package.json yang di-allowlist, dan Conventional Commits noPush: true.",
    ],
  },
  uiScreens: [
    {
      id: "craftrig-dag-locks",
      tabLabel: "Autopilot & File I/O",
      title: "DAG Kahn Multi-Fase, Loop Kontrol Autopilot & File Lock Tanpa Konflik",
      routeBadge: "craftrig_autopilot_next · craftrig_claim_ready_batch",
      summary:
        "Lihat bagaimana Craftrig mengompilasi blueprint multi-fase menjadi DAG critical-path Kahn dan memajukan state machine Autopilot (verify -> dispatch -> repair -> waiting -> needs_human -> done) sambil menegakkan file lock case-insensitive, baseline SHA-256, dan tulisan atomik AsyncMutex di 6 MCP host.",
      uxHighlights: [
        "Gambar ini memperlihatkan gelombang state Autopilot, role specialist yang aktif, primarySkill Tier-1, dan lock ownedPaths yang case-insensitive.",
        "Membuktikan tidak ada LLM tersembunyi dan tidak ada vector/RRF RAG—murni routing rule/regex dan reverse topological DP Kahn.",
        "Menyorot atomic-file-writer.ts (Node 22 flush:true + retry Windows EPERM/EBUSY) dan craftrig_check_file_sync sebelum edit.",
      ],
    },
    {
      id: "craftrig-playwright-qa",
      tabLabel: "QA Zero-Token 13-VP",
      title: "Konsol QA Deterministik Zero-Token: Playwright, Axe Dual-Theme & WebGL",
      routeBadge: "state: verify · localhost_inspect_responsive · localhost_audit_visual_a11y",
      summary:
        "Konsol telemetri interaktif yang mendemonstrasikan gelombang state: verify milik Craftrig—menjalankan headless Chrome di 13 viewport (320px–1920px) dalam tema light dan dark untuk cek overflow, @axe-core/playwright WCAG 2.2 AA, contrast alpha-composited, polarity, audit WebGL canvas/context-leak, dan alur E2E sebelum spawn subagent QA mana pun.",
      uxHighlights: [
        "Perbandingan snapshot audit tema Dark Obsidian dan Warm Ivory Light di semua 13 viewport.",
        "Menampilkan SharedBrowserPool (maks 4 contexts), dedup SHA-256 JPEG khusus kegagalan, dan trace kegagalan CDP.",
        "Memperlihatkan state: repair yang spawn 1 task perbaikan 1-skill terarah beserta evidence ID yang gagal sebelum eskalasi manusia.",
      ],
    },
    {
      id: "craftrig-blueprint-sqlite",
      tabLabel: "Blueprint & WAL 50 MB",
      title: "Interview Blueprint Architect, SkillRouter Deterministik & node:sqlite WAL Hemat",
      routeBadge: "craftrig_start_blueprint_interview · craftrig_ingest_blueprint · node:sqlite",
      summary:
        "Menggabungkan pipeline adaptif Blueprint Architect (WorkspaceRepoScanner -> 2–4 pertanyaan/ronde -> Contradiction Linter -> REQ-001..N -> SkillRouter rule/regex + EffortScaler) dengan telemetri memori node:sqlite WAL native tanpa dependensi dan penyimpanan LRU 50 MB milik Craftrig.",
      uxHighlights: [
        "Memetakan 70 modul kapabilitas, 19 agent role, 10 engineering reference, dan 16 Agent Skills portabel ke 1 primarySkill per task.",
        "Melacak telemetri skill yang di-skip (telemetry.skillsSkipped) dan task packet subagent ringkas <= 2500 token.",
        "Menampilkan ceiling page-cache SQLite 512 KB, WAL terbatas, idle 30 detik auto-close ke 0 RAM, dan arsip Brotli .json.br.",
      ],
    },
    {
      id: "craftrig-quality-gate",
      tabLabel: "Gate, Sync & 5 Layer",
      title: "Clean Architecture 5 Layer, Quality Gate Anti-Gaming & Final Bundle Otomatis",
      routeBadge: "craftrig_evaluate_quality_gate · fileSyncAudit · noPush: true",
      summary:
        "Cockpit arsitektur dan rilis yang menampilkan 5 layer Clean Architecture Craftrig (Domain, Application, Infrastructure, Interfaces/Zod v4, Skills & Catalogs), aturan checkpoint anti-gaming, fileSyncAudit SHA-256 disk live, dan Conventional Commits 1.0.0 (noPush: true).",
      uxHighlights: [
        "Penegakan anti-gaming: checkpoint accessibility & typography-color menolak bukti yang hanya screenshot atau responsif saja.",
        "fileSyncAudit otomatis memverifikasi SHA-256 disk live dan mengingatkan untuk menutup tab IDE basi lewat Don't Save / File: Revert File (jangan pernah Overwrite).",
        "Menyusun Conventional Commits 1.0.0 strict secara lokal sambil menjaga git push tetap 100% milik manusia.",
      ],
    },
  ],
  workflowTitle: "Alur Autopilot Blueprint & Arsitektur End-to-End",
  workflowSubtitle:
    "6 tahap loop kontrol deterministik persis dari README Craftrig - mendukung Full-Project Blueprint Autopilot, Orkestrasi DAG Manual lewat prompt principal-orchestrator-workflow, dan Standalone Localhost Browser QA di 6 MCP host.",
  workflowSteps: [
    {
      step: "01",
      phase: "INTAKE & LINT",
      title: "Intake Kebutuhan Adaptif & Blueprint Linter",
      actor: "Blueprint Architect (craftrig_start_blueprint_interview)",
      userAction:
        "Memberikan ide atau spesifikasi Markdown dan menjawab 2–4 pertanyaan adaptif per ronde (quick / standard / deep) lewat craftrig_answer_blueprint_questions.",
      systemAction:
        "WorkspaceRepoScanner pre-fill framework, router, Tailwind, Three.js, motion, database, auth, dark mode, dan route yang terdeteksi; Blueprint Linter menangkap kontradiksi (mis. static site + auth) dan menulis .craftrig/blueprints/<id>.md + .json dengan REQ-001..N.",
      guarantee: "Setiap kebutuhan punya REQ-ID yang bisa dilacak dan acceptance criteria terukur sebelum satu task pun dimulai.",
    },
    {
      step: "02",
      phase: "DAG & ROUTER",
      title: "DAG Kahn Multi-Fase & Routing Skill Deterministik",
      actor: "TaskPlanner & SkillRouter (craftrig_ingest_blueprint)",
      userAction:
        "Meng-ingest blueprint yang sudah dikompilasi sehingga semua fase proyek masuk ke graf eksekusi persisten tanpa berhenti prematur setelah Fase 1.",
      systemAction:
        "Memvalidasi asiklisitas dengan algoritma Kahn + reverse topological DP; SkillRouter domain/regex yang deterministik beserta EffortScaler menetapkan executionMode (tool/inline/subagent), modelTier (deep/standard/fast), 1 primarySkill Tier-1, dan mencatat telemetry.skillsSkipped.",
      guarantee: "Tanpa LLM tersembunyi dan tanpa vector/RRF RAG—penjadwalan critical-path murni deterministik dengan konteks skill yang tidak terbuang.",
    },
    {
      step: "03",
      phase: "DISPATCH & I/O",
      title: "Dispatch Autopilot, Lock Case-Insensitive & Penulisan File Atomik",
      actor: "Subagent Host Paralel (craftrig_autopilot_next -> state: dispatch)",
      userAction:
        "Subagent host meng-claim gelombang ready yang disjoint secara atomik lewat craftrig_claim_ready_batch dan membaca task packet adaptif sesuai modelTier task.",
      systemAction:
        "Mengambil lock kepemilikan file case-insensitive (memblokir kolisi NTFS/APFS) + baseline SHA-256/mtimeMs, memverifikasi craftrig_check_file_sync sebelum edit, menserialisasi tulisan disk via atomic-file-writer.ts (AsyncMutex + retry Windows EPERM/EBUSY), dan mencatat handoff terstruktur di craftrig_complete_task.",
      guarantee: "Subagent paralel di OS mana pun tidak pernah saling menimpa file atau menghapus edit disk eksternal.",
    },
    {
      step: "04",
      phase: "ZERO-TOKEN QA",
      title: "Verifikasi Deterministik Zero-Token: Playwright, Axe & WebGL",
      actor: "SharedBrowserPool (craftrig_autopilot_next -> state: verify)",
      userAction:
        "Autopilot memprioritaskan verifikasi CLI/MCP deterministik SEBELUM spawn subagent QA mana pun di dev server loopback yang di-allowlist.",
      systemAction:
        "Menjalankan localhost_ensure_dev_server, localhost_inspect_responsive (13 viewport 320px–1920px), localhost_audit_visual_a11y (light/dark + @axe-core/playwright WCAG 2.2 AA + contrast alpha-composited + polarity + WebGL leak guard + ariaSnapshot), dan localhost_run_interaction_scenario.",
      guarantee: "Menangkap overflow layout, kegagalan contrast, kebocoran WebGL, dan defek E2E secara deterministik tanpa biaya token QA LLM.",
    },
    {
      step: "05",
      phase: "REPAIR & RESUME",
      title: "Perbaikan 1-Skill Terarah, Eskalasi Manusia & Pemulihan Crash",
      actor: "Loop Autopilot (state: repair / needs_human / craftrig_autopilot_resume)",
      userAction:
        "Saat QA gagal, menjalankan satu pass perbaikan terarah atau menyetujui jeda phase-gate / budget habis (approvePhaseId).",
      systemAction:
        "state: repair spawn 1 subagent perbaikan single-skill yang hanya membawa evidence ID gagal sambil mengurangi CRAFTRIG_MAX_REPAIR_ITERATIONS; craftrig_autopilot_resume otomatis mengambil kembali lease agent yang kedaluwarsa dan file lock yang yatim setelah crash atau restart.",
      guarantee: "Loop perbaikan self-healing yang terbatas, checkpoint manusia yang bersih, dan nol deadlock lock permanen.",
    },
    {
      step: "06",
      phase: "GATE & BUNDLE",
      title: "Quality Gate Anti-Gaming & Bundle Output Final Otomatis",
      actor: "Release Gate (state: done -> craftrig_evaluate_quality_gate)",
      userAction:
        "Mengevaluasi traceability REQ-ID final dan checkpoint berbasis evidence, lalu me-review commit message lokal yang dihasilkan.",
      systemAction:
        "Memblokir PASS tanpa evidence ID plan-scoped yang valid (accessibility & typography-color menolak bukti screenshot saja); otomatis men-generate fileSyncAudit (SHA-256 disk + warning stale-tab) + Conventional Commits 1.0.0 (noPush: true); arsip Brotli .json.br opsional via craftrig_archive_plan + incremental vacuum.",
      guarantee: "Setiap build yang lolos dilengkapi verifikasi SHA-256 disk live, proteksi stale-tab, dan Conventional Commits lokal saja.",
    },
  ],
  moduleGroups: [
    "All",
    "Blueprint & DAG (9 Tool)",
    "Lock, Sinkronisasi & Penyimpanan (14 Tool)",
    "QA Playwright & Quality Gate (17 Tool)",
    "Resource, Prompt & Workflow",
  ],
  modules: [
    {
      code: "CT-01",
      name: "Blueprint Architect & Autopilot (5 Tool)",
      group: "Blueprint & DAG (9 Tool)",
      summary: "Intake kebutuhan adaptif yang sadar-repo, linting kontradiksi, kompilasi DAG multi-fase, dan loop autopilot yang tahan crash.",
      capabilities: [
        "craftrig_start_blueprint_interview (pre-fill WorkspaceRepoScanner) & craftrig_answer_blueprint_questions (Blueprint Linter + REQ-001..N)",
        "craftrig_ingest_blueprint mengompilasi semua fase dengan SkillRouter rule/regex, EffortScaler, dan telemetry.skillsSkipped",
        "craftrig_autopilot_next (verify -> dispatch -> repair -> waiting -> needs_human -> done) & craftrig_autopilot_resume (pemulihan crash lease/lock)",
      ],
    },
    {
      code: "CT-02",
      name: "Planning & Kecerdasan DAG (4 Tool)",
      group: "Blueprint & DAG (9 Tool)",
      summary: "Penjadwal topologis Kahn yang menghitung critical-path reverse-DP, bottleneck, risiko kontensi lock, dan dampak task yang ready.",
      capabilities: [
        "craftrig_create_execution_plan men-generate DAG persisten dengan workstream, role, skill, modul, dan quality checkpoint",
        "craftrig_get_execution_plan membaca snapshot plan, task, dan state checkpoint dari node:sqlite WAL yang hemat",
        "craftrig_get_plan_insights (critical path & bottleneck) & craftrig_get_ready_tasks (auto-reclaim lease kedaluwarsa)",
      ],
    },
    {
      code: "CT-03",
      name: "Konsistensi, Kepemilikan File & Pencegahan Konflik (9 Tool)",
      group: "Lock, Sinkronisasi & Penyimpanan (14 Tool)",
      summary: "Lock kepemilikan path case-insensitive, fingerprinting konkurensi optimistis SHA-256, penulisan atomik, dan diagnostik workspace.",
      capabilities: [
        "craftrig_claim_task, craftrig_claim_ready_batch, craftrig_heartbeat_task, craftrig_acquire_file_locks, craftrig_release_file_locks",
        "craftrig_list_file_locks & craftrig_recover_stale_locks memblokir kolisi varian case NTFS/APFS dan mengambil kembali lock yatim",
        "craftrig_check_file_sync (drift guard SHA-256 + mtimeMs) & craftrig_doctor (sekali jalan: cek Compare/Overwrite & kebersihan settings)",
      ],
    },
    {
      code: "CT-04",
      name: "Penyimpanan Hemat & Katalog (4 Tool)",
      group: "Lock, Sinkronisasi & Penyimpanan (14 Tool)",
      summary: "Perawatan SQLite WAL Node 22 tanpa dependensi, diet evidence LRU 50 MB, arsip Brotli, dan katalog 70 modul / 16 skill.",
      capabilities: [
        "craftrig_archive_plan (Brotli .json.br + purge aktif + audit/commit) & craftrig_storage_maintenance (incremental vacuum + kuota LRU)",
        "craftrig_list_modules (70 modul kapabilitas engineering & governance) & craftrig_list_skills (16 Agent Skills portabel)",
        "Runtime dev server lokal ada di namespace localhost_ (bukan craftrig_) dan tetap di-allowlist ke script dev/start/preview",
      ],
    },
    {
      code: "CT-05",
      name: "Runtime Localhost & QA Browser Playwright (9 Tool)",
      group: "QA Playwright & Quality Gate (17 Tool)",
      summary: "SharedBrowserPool yang di-hardening loopback (maks 4 contexts) untuk audit responsive, a11y/WebGL dual-theme, dan E2E zero-token.",
      capabilities: [
        "localhost_start_dev_server, localhost_ensure_dev_server, localhost_get_server_status, localhost_stop_dev_server, localhost_wait_for_ready, localhost_discover_routes",
        "localhost_inspect_responsive di 13 viewport default (320px–1920px) dengan dedup SHA-256 JPEG khusus kegagalan",
        "localhost_audit_visual_a11y (light/dark @axe-core/playwright WCAG 2.2 AA, contrast alpha-composited, polarity, WebGL guard, ariaSnapshot) & localhost_run_interaction_scenario",
      ],
    },
    {
      code: "CT-06",
      name: "Verifikasi, Quality Gate, Perbaikan & Rilis (8 Tool)",
      group: "QA Playwright & Quality Gate (17 Tool)",
      summary: "Penegakan checkpoint anti-gaming, handoff terstruktur, tata kelola budget perbaikan, invalidasi, dan Conventional Commits no-push.",
      capabilities: [
        "craftrig_complete_task (handoff terstruktur + final bundle otomatis di task terakhir) & craftrig_record_evidence",
        "craftrig_update_quality_checkpoint, craftrig_evaluate_quality_gate (bukti anti-gaming), craftrig_prepare_commit_message (noPush: true)",
        "craftrig_increment_repair_iteration, craftrig_invalidate_checkpoints & craftrig_reopen_task (mencegah pemakaian ulang PASS basi)",
      ],
    },
    {
      code: "CT-07",
      name: "9 Resource, 2 Template, 2 Prompt & 16 Portable Skills",
      group: "Resource, Prompt & Workflow",
      summary: "Permukaan konteks MCP read-only, packet ber-budget token, prompt autopilot bawaan, dan CLI sinkronisasi skill lintas host.",
      capabilities: [
        "9 Resource read-only: architecture, development-principles, modules (70), references (10), slop-evidence-rules, engineering-patterns, contract-schemas, runtime-config, agent-roles (19)",
        "2 Template: craftrig://plans/{planId}/tasks/{taskId}/packet (adaptif per modelTier, hard cap 2500 token) & craftrig://skills/{skillId}; 2 Prompt: craftrig-autopilot & principal-orchestrator-workflow",
        "16 Portable Skills di .agent/skills/ (Orchestration, Implementation, QA) disinkronkan via npm run skills:sync -- claude|cursor|agents",
      ],
    },
    {
      code: "CT-08",
      name: "Workflow Operasional & Clean Architecture Berlapis",
      group: "Resource, Prompt & Workflow",
      summary: "Mendukung Full-Project Blueprint Autopilot, orkestrasi DAG single-request, dan Standalone Localhost QA di atas Clean Architecture yang strict.",
      capabilities: [
        "3 jalur pakai: (1) Full-Project Blueprint Autopilot lewat prompt craftrig-autopilot, (2) Orkestrasi DAG Manual Single-Request lewat prompt principal-orchestrator-workflow, (3) Standalone Localhost Browser QA & Save Loop lewat 9 tool localhost_",
        "Domain (src/domain/) & Application (src/application/): aturan murni DAG/lock/commit + AutopilotService, BlueprintArchitectService, SkillRouter",
        "Infrastructure (src/infrastructure/) & Interfaces (src/interfaces/mcp/): SQLite WAL, atomic-file-writer.ts, pool Playwright, Zod v4 (39 tool)",
      ],
    },
  ],
  architecture: [
    { id: "cr-host", label: "6 MCP Hosts", sublabel: "OpenCode · Claude · Cursor · Copilot · Antigravity · Windsurf", layer: "ai" },
    { id: "cr-dag", label: "Core Deterministik", sublabel: "39 Tools · Kahn DP · 16 Skills · Tanpa RAG", layer: "orchestration" },
    { id: "cr-qa", label: "Pool QA Zero-Token", sublabel: "13-VP · Axe Light/Dark · WebGL", layer: "client" },
    { id: "cr-db", label: "node:sqlite WAL + Sync", sublabel: "AsyncMutex · SHA-256 · 50 MB · Brotli", layer: "data" },
  ],
  invariants: [
    {
      title: "Lapisan Kontrol Deterministik (Tanpa LLM Tersembunyi, Tanpa Vector/RRF RAG)",
      category: "Arsitektur Inti",
      detail: "Craftrig tidak pernah memanggil LLM tersembunyi atau pipeline RAG; SkillRouter rule/regex, penjadwalan reverse-DP Kahn, SQLite WAL, dan Playwright/axe/WebGL berjalan deterministik sementara MCP host memegang loop LLM.",
    },
    {
      title: "File I/O Tanpa Konflik & Proteksi Stale-Tab",
      category: "Keamanan Konkurensi",
      detail: "Tulisan atomik yang diserialisasi AsyncMutex per-path (Node 22 flush:true + retry Windows EPERM/EBUSY), lock kepemilikan case-insensitive, baseline drift SHA-256, dan warning stale-tab fileSyncAudit yang wajib.",
    },
    {
      title: "Gate Anti-Gaming & Kewajiban Conventional Commits noPush",
      category: "Tata Kelola Verifikasi",
      detail: "PASS menuntut evidence ID plan-scoped yang valid (accessibility dan typography-color menolak bukti screenshot saja), dan setiap output final QA/gate/stop men-generate fileSyncAudit + Conventional Commits 1.0.0 dengan noPush: true.",
    },
    {
      title: "Kebersihan MCP SDK v2 & Jejak Ringkas <= 50 MB",
      category: "Keamanan Resource & Host",
      detail: "Semua 39 nama tool memenuhi ^[a-zA-Z0-9_-]{1,50}$, node:sqlite native auto-close setelah idle 30 detik ke 0 RAM, screenshot di-dedup via SHA-256 hanya saat gagal, dan plan diarsipkan ke .json.br.",
    },
  ],
  techStack: [
    "TypeScript (Strict)",
    "MCP SDK v2 (39 Tools)",
    "Node.js >= 22.12",
    "node:sqlite (WAL)",
    "Zod v4",
    "Playwright + Axe + WebGL",
    "Kahn Topological DAG",
    "Brotli (.json.br)",
    "Clean Architecture",
    "125/125 Tests PASS",
  ],
};
