# AI-Assisted Development Workflow

Dokumen ini menjelaskan workflow AI-assisted development yang dipakai untuk membangun dan merawat portfolio ini. Isinya sinkron dengan section `#workflow` di landing page (`src/content/workflow.ts`, `src/features/workflow/AiWorkflowSection.tsx`) dan dengan konfigurasi agent global (`~/.config/opencode`).

## Prinsip dasar

1. **Satu orchestrator, banyak subagent.** Agent utama `fullstack` satu-satunya yang memegang MCP, skill, dan browser. Subagent (`explore`, `repo-explorer`, `architect-chat`, `frontend-ui`, `backend-logic`, `agentic-coder`, `general`, `visual-review`, `security-auditor`, `heavy-reviewer`) hanya punya tool baca/tulis/shell dan mengirim request ke parent.
2. **Relay terkendali.** Subagent tidak memanggil MCP. Mereka emit satu blok request - `#RESEARCH_REQUEST`, `#MOTIONCRAFT_REQUEST`, `#VISION_REQUEST`, `#BROWSE_REQUEST`, `#GEMINI_REQUEST` - lalu parent mengeksekusi dan membalas ringkasan fakta (maksimal 20 baris).
3. **Evidence gate.** Klaim "selesai" hanya sah kalau ada output nyata (typecheck, lint, test, build, audit, screenshot). Tanpa bukti statusnya `BELUM DIVERIFIKASI`.
4. **Stop rule.** Error sama gagal dua kali -> berhenti, lapor `STATUS: BLOCKED` + hipotesis + bukti; dilarang retry buta.
5. **Desain milik MotionCraft, bukan subagent.** Halaman publik, hero, dan komponen interaktif baru wajib lewat MotionCraft; dashboard/admin/CRUD/form/tabel ikut pola repo.

## MCP stack

| MCP | Peran |
| --- | --- |
| `browse` | Tangan di Chrome asli: tab, snapshot, klik/fill, emulasi viewport, screenshot, console, network, performance, handoff login. |
| `browse-plus` | Backend 24 tools tanpa browser: loop super-agentic (`memory_ledger`, `task_graph`, `diagnose`, `evidence_gate`, `env_probe`) plus `dom_audit`, `har_summarize`, `png_diff`, `perf_report`, `file_*`, `net_download*`, `site_mirror`, `session_vault`, `downloads_scan`, `slo_report`. |
| `motioncraft` | Keputusan desain/motion: `browse_categories` -> `compose_blueprint` -> `compile_cinematic_spec`/`generate_cinematic_starter` -> `audit_motion_performance`; aset via `generate_asset_nanobanana3` yang dieksekusi di Gemini web. |
| `craftrig` | Orkestrasi engineering + QA lokal: blueprint interview/ingest -> execution plan -> `craftrig_autopilot_next` -> `craftrig_check_file_sync` -> `craftrig_record_evidence` -> `craftrig_complete_task` -> `craftrig_evaluate_quality_gate`. 39 tools, 16 portable skills, 125/125 tests. |
| `context7` | Dokumentasi library untuk Research Gate Tier 1/2. |
| `rea` / `figcraft` | Reverse-engineering artefak lokal dan desain antarmuka (dipakai saat relevan). |

## Command cepat

| Command | Fungsi |
| --- | --- |
| `/asi-plan` | Mode plan: petakan konteks, tulis rencana 3-7 langkah + kriteria bukti, tanpa menyentuh file. |
| `/asi-deep` | Riset Tier 2: Context7 -> Google Mode AI -> Gemini web, output fakta terkunci maksimal 20 baris. |
| `/asi-ui` | Audit UI responsif + motion lewat browse dan browse-plus. |
| `/asi-verify` | Evidence gate: jalankan verifikasi nyata dan laporkan bukti. |
| `/asi-review` | Review akhir diff oleh heavy-reviewer. |

## Enam tahap

### 01 - Riset, Spec, dan Rencana yang Terkunci
- Skill `brainstorming` mengunci intent, `writing-plans` menurunkan spec di `docs/superpowers/specs/` menjadi rencana 3-7 langkah di `docs/superpowers/plans/` dengan kriteria bukti per langkah.
- Research Gate: Tier 0 tanpa riset (bugfix lokal, styling, refactor pola repo), Tier 1 Context7 saja (API/opsi/versi library), Tier 2 Context7 -> Google Mode AI (`authuser=1`) -> Gemini web (`/u/1`).
- Hasil riset diringkas maksimal 20 baris fakta terkunci (klaim + sumber + versi) dan key `pkg@major:topik` dicatat di `seen_research` agar tidak query ulang.
- Artefak: `docs/superpowers/specs/<tanggal>-<slug>-design.md`, `docs/superpowers/plans/<tanggal>-<slug>.md`.

### 02 - Blueprint Craftrig dan DAG Autopilot
- `craftrig_start_blueprint_interview` / `craftrig_ingest_blueprint` memindai repo (WorkspaceRepoScanner) dan mengompilasi REQ-001..N yang dilint.
- `craftrig_create_execution_plan` menyusun DAG jalur kritis Kahn + reverse topological DP; SkillRouter rule/regex menetapkan satu primary skill per task dengan task packet <= 2500 token.
- `craftrig_autopilot_next` menjalankan state `verify -> dispatch -> repair -> waiting -> needs_human -> done`; gelombang paralel dibatasi `CRAFTRIG_MAX_PARALLEL_TASKS`.
- `browse-plus task_graph` menjaga DAG eksekusi dengan auto-replan saat node gagal.
- Artefak: `.craftrig/blueprints/<planId>.md` + `.json`, state plan di `.craftrig/state.sqlite`.

### 03 - Keputusan Desain dan Motion lewat MotionCraft
- `browse_categories` -> `compose_blueprint` menghasilkan arketipe, preset (`emerald-studio-zine`), token OKLCH, aturan motion 60fps.
- `compile_cinematic_spec` menghasilkan `CINEMATIC_SPEC.md` 12 bagian untuk presisi piksel; `generate_cinematic_starter` / `fetch_blocks` menyiapkan scaffold.
- Aset gambar: `generate_asset_nanobanana3` menyiapkan prompt, eksekusi di Gemini web (akun Plus `/u/1`), hasil disimpan ke `public/assets/` sebagai WebP <= 500KB.
- `audit_motion_performance` + `audit_ui_copy` menutup loop; checkpoint disimpan di `.motioncraft/progress.json`.

### 04 - Gelombang Subagent Paralel dengan Relay Terkendali
- Routing subagent: `explore` (cari file/simbol cepat), `repo-explorer` (peta repo/refactor besar), `architect-chat` (desain & trade-off), `frontend-ui` (UI/styling/a11y), `backend-logic` (API/DB/logika), `agentic-coder` (implementasi multi-file/CLI), `general` (tooling/script/config), `visual-review` (analisa gambar), `security-auditor` (audit keamanan), `heavy-reviewer` (review akhir diff).
- Brief subagent <= 20 baris: Objective, Target files, Constraints, Extracted facts, `seen_research`.
- Request MCP dari subagent di-relay parent; hasil dikembalikan sebagai fakta teknis ringkas.
- File bersama: `craftrig_check_file_sync` memeriksa drift SHA-256 + mtime sebelum edit; penulisan atomik diserialisasi.
- Artefak: `.superpowers/sdd/<plan>/task-N-brief.md`, `task-N-report.md`, `review-<rev>.diff`.
- `/asi-review` menjalankan `heavy-reviewer` untuk review akhir diff.

### 05 - Chrome Agent, Loop browse-plus, dan QA Zero-Token
- `browse`: buka tab agent, snapshot `interactive:true,depth:3`, emulate viewport 360/390/414/768/820/1024/1280/1440/1920, screenshot, console, network, performance. Setelah mutasi UI, ambil `snapshot({delta:true})`.
- `browse-plus` loop super-agentic: `memory_ledger recall` (fix per host+tool) -> `task_graph create` -> loop `next` -> eksekusi -> `update` (wajib evidence) -> `evidence_gate` -> `memory_ledger record`.
- Pemeriksaan: `dom_audit` (WCAG 2.2, SEO), `har_summarize`, `png_diff`, `perf_report`, `env_probe` (port relay 19988), `slo_report`.
- Unduhan selalu backend (`net_download*`), bukan klik tombol di UI.
- Craftrig tetap menjalankan QA Playwright zero-token (13 viewport 320-1920, tema terang/gelap, @axe-core/playwright WCAG 2.2 AA, kontras alpha-composited, guard WebGL, E2E) sebelum subagent QA.
- Screenshot dinilai subagent `visual-review`; temuan dilaporkan dengan severity + selector + fix.

### 06 - Quality Gate, Bukti Terverifikasi, dan Rilis
- Skill `verification-before-completion` mewajibkan output nyata sebelum klaim selesai: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`.
- `craftrig_record_evidence` + `craftrig_evaluate_quality_gate` mengunci keterlacakan REQ-ID dan bukti plan-scoped (anti-gaming: checkpoint accessibility/typography-color menolak screenshot saja).
- `fileSyncAudit` memverifikasi SHA-256 disk live dan memperingatkan tab IDE basi (pilih Don't Save / File: Revert File, jangan Overwrite).
- `craftrig_complete_task` menyusun Conventional Commits 1.0.0 dengan `noPush: true`; push dan deploy Vercel tetap dijalankan manusia.
- Laporan akhir <= 8 baris: perubahan, file, verifikasi, risiko.

## Bukti yang disimpan di repo

| Lokasi | Isi |
| --- | --- |
| `docs/superpowers/specs/`, `docs/superpowers/plans/` | Spec dan rencana per fitur. |
| `.superpowers/sdd/<plan>/` | Brief, report, dan diff review per task subagent. |
| `.craftrig/blueprints/`, `.craftrig/checklists/` | Blueprint dan checklist quality gate. |
| `.craftrig/evidence/` | Bukti QA (responsive, a11y, interaction, perf, final bundle). |
| `.motioncraft/progress.json` | Checkpoint desain/motion dan audit. |
| `CINEMATIC_SPEC.md`, `NANOBANANA3_PROMPTS.md`, `nanobanana3-manifest.json` | Kontrak visual dan prompt aset. |

## Verifikasi lokal

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Untuk audit UI: jalankan dev server lalu `/asi-ui http://localhost:3000` (butuh MCP `browse` + `browse-plus` di sesi orchestrator).
