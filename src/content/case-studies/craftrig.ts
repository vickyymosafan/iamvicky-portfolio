import "server-only";
import type { CaseStudyRecord } from "@/domain/case-study";

export const CRAFTRIG_CASE_STUDY: CaseStudyRecord = {
  slug: "mcp-craftrig",
  index: "04",
  title: "Craftrig MCP Governance Rig",
  shortTitle: "Craftrig MCP",
  subtitle: "vickyymosafan/mcp-craftrig · Autonomous Multi-Agent Rig, Zero-Token QA & File-Sync Protection",
  tagline:
    "An open-source Strict TypeScript MCP SDK v2 server engineered as a deterministic control, state, and verification layer—zero hidden LLMs and zero vector/RRF RAG—orchestrating Blueprint Architect interviews, multi-phase Kahn DAG autopilot, case-insensitive SHA-256 file locks, zero-token Playwright QA, and anti-gaming quality gates across 5 MCP hosts.",
  category: "MCP Server & Agentic Governance",
  year: "2026",
  role: "Creator & Principal Systems Engineer",
  scopeBadge: "40 MCP Tools · 21 Skills · 88/88 Tests",
  heroImage: "/images/redesign/proj-mcp-craftrig.jpg",
  repoUrl: "https://github.com/vickyymosafan/mcp-craftrig",
  repoLabel: "View Craftrig MCP Repository",
  secondaryLink: {
    label: "3D Visual QA MCP",
    href: "https://github.com/vickyymosafan/mcp_threejs-visual-qa",
  },
  stats: [
    {
      value: "40 Tools",
      label: "MCP SDK v2 Surface",
      detail: "6 tool groups · <= 64-char auto-enable",
    },
    {
      value: "88 / 88",
      label: "Tests PASS (npm run check)",
      detail: "Strict TypeScript · Node >= 22.12",
    },
    {
      value: "13 VPs × 2",
      label: "Zero-Token Playwright QA",
      detail: "320px–1920px · Light/Dark + Axe + WebGL",
    },
    {
      value: "<= 2500 tok",
      label: "Compact Task Packets",
      detail: "node:sqlite WAL · 50 MB Diet · Brotli",
    },
  ],
  storyIntro:
    "Writing code quickly with AI is easy; keeping multi-agent workflows deterministic across Google Antigravity, Claude Code, Cursor, VS Code Copilot, and Windsurf—without hidden LLM bloat, file-overwrite collisions, or unverified UI claims—is the real engineering challenge. Craftrig solves this as a pure deterministic control, state, and verification layer.",
  storyChapters: [
    {
      index: "01",
      eyebrow: "HOW CRAFTRIG WORKS UNDER THE HOOD",
      title: "Deterministic Control Layer — Zero Hidden LLMs, Zero Vector/RRF RAG",
      body: "Craftrig does NOT run hidden LLM sessions or vector/RRF RAG pipelines. Instead, it acts as a deterministic control, state, and verification layer using rule/regex skill routing, Kahn's algorithm + reverse topological DP for critical-path scheduling, lean node:sqlite WAL persistence, and Playwright/axe-core/WebGL browser verification—while your MCP host (Antigravity, Claude Code, Cursor, VS Code Copilot, or Windsurf) owns the LLM loop and native subagent spawning.",
      calloutLabel: "Host-Neutral SDK v2",
      calloutValue: "All 40 tools match ^[a-zA-Z0-9_-]{1,50}$ (<= 64 chars with prefix) + 21 portable Agent Skills.",
    },
    {
      index: "02",
      eyebrow: "BLUEPRINT AUTOPILOT & ZERO-CONFLICT FILE I/O",
      title: "Multi-Phase Kahn DAGs, Case-Insensitive Locks & SHA-256 Baselines",
      body: "When no blueprint exists, craftrig_start_blueprint_interview runs WorkspaceRepoScanner to pre-fill framework, router, Tailwind, Three.js, motion, database, auth, dark mode, and existing routes, followed by adaptive questioning and a Blueprint Linter that writes REQ-001..N specs. craftrig_ingest_blueprint compiles ALL phases into a persistent DAG with skipped-skill telemetry. During execution, atomic-file-writer.ts (per-path AsyncMutex + Node 22 flush:true + Windows EPERM/EBUSY retry), case-insensitive file-ownership.ts (blocking NTFS/APFS collisions like Navbar.tsx vs navbar.tsx), and file-fingerprinter.ts (craftrig_check_file_sync) eliminate overwrite races.",
      calloutLabel: "Lean Persistence",
      calloutValue: "Native node:sqlite WAL (512 KB cache cap, idle auto-close to 0 RAM) + <= 2500-token task packets.",
    },
    {
      index: "03",
      eyebrow: "ZERO-TOKEN QA & ANTI-GAMING QUALITY GATE",
      title: "Deterministic Verification First, Targeted 1-Skill Repair & Auto Final Bundle",
      body: "In state: verify, craftrig_autopilot_next runs zero-token deterministic checks first (13-viewport Playwright responsive scans, dual-theme @axe-core/playwright WCAG 2.2 AA, alpha-composited contrast, polarity, WebGL canvas/context-leak audits, ariaSnapshot, and non-destructive E2E scenarios) before spawning any QA subagents. Failures spawn 1 targeted single-skill repair task within CRAFTRIG_MAX_REPAIR_ITERATIONS. In state: done, the anti-gaming gate enforces plan-scoped evidence IDs (accessibility and typography-color reject screenshot-only proof) and auto-emits fileSyncAudit (stale-tab warning: never Overwrite) plus Conventional Commits 1.0.0 (noPush: true).",
      calloutLabel: "Auto Final Output Bundle",
      calloutValue: "Disk SHA-256 fileSyncAudit + Conventional Commits 1.0.0 (noPush) + optional Brotli .json.br archive.",
    },
  ],
  designSystem: {
    themeLabel: "Deterministic Telemetry & Multi-Host Developer Experience (DX)",
    philosophy:
      "Built for both human engineers and MCP host agents: token-budgeted <= 2500-token task packets, deterministic state-machine receipts (verify -> dispatch -> repair -> needs_human -> done), and unmistakable failure & stale-tab diagnostics.",
    geometryRule: "Terminal-crisp telemetry panels, monospace tool/REQ-ID chips, status-coded DAG & Autopilot state cards.",
    densityRule: "Zero-bloat payloads capped to actionable handoffs + disk-backed SHA-256 evidence blobs.",
    swatches: [
      { name: "Obsidian Shell", hex: "#0B0E15", role: "MCP Telemetry Canvas", onHex: "#F5F6F8" },
      { name: "Console Panel", hex: "#151B27", role: "Autopilot State & Audit Surface", onHex: "#F5F6F8" },
      { name: "Amber Gate", hex: "#F5A623", role: "Dispatch Lock & Critical Path", onHex: "#0B0E15" },
      { name: "Glacier Cyan", hex: "#38BDF8", role: "Zero-Token Playwright & WebGL QA", onHex: "#0B0E15" },
      { name: "Verified Pass", hex: "#34D399", role: "Evidence-Backed PASS Checkpoint", onHex: "#0B0E15" },
      { name: "Gate Block", hex: "#F87171", role: "Drift, Lock Collision & A11y Defect", onHex: "#0B0E15" },
      { name: "Muted Steel", hex: "#94A3B8", role: "Secondary Timestamps & Telemetry", onHex: "#0B0E15" },
    ],
    typography: [
      {
        role: "Architecture & Autopilot Headings",
        family: "Space Grotesk",
        usage: "Autopilot states, Clean Architecture layers, capability catalogs",
        sample: "Deterministic Control Layer · 40 Tools · 88/88 PASS",
      },
      {
        role: "MCP Tool Payloads & Sync Audits",
        family: "JetBrains Mono",
        usage: "40 MCP tool names, REQ-IDs, SHA-256 baselines, Conventional Commits",
        sample: "craftrig_autopilot_next -> state: done (fileSyncAudit PASS)",
      },
    ],
    uxPrinciples: [
      "Token-Budgeted Context: craftrig://plans/{planId}/tasks/{taskId}/packet stays <= 2500 tokens with structured handoffs.",
      "Zero-Token QA First: Playwright 13-VP, axe-core, WebGL, and build checks run deterministically before spawning QA subagents.",
      "Stale-Tab Save Protection: Auto fileSyncAudit detects missing, 0-byte, unmerged, or drifted files and warns against IDE Overwrite.",
      "Safe-by-Default Boundaries: Loopback-only browser audits, allowlisted package.json scripts, and noPush: true Conventional Commits.",
    ],
  },
  uiScreens: [
    {
      id: "craftrig-dag-locks",
      tabLabel: "Autopilot & File I/O",
      title: "Multi-Phase Kahn DAG, Autopilot Control Loop & Zero-Conflict File Locks",
      routeBadge: "craftrig_autopilot_next · craftrig_claim_ready_batch",
      summary:
        "Inspect how Craftrig compiles multi-phase blueprints into Kahn critical-path DAGs and advances the Autopilot state machine (verify -> dispatch -> repair -> needs_human -> done) while enforcing case-insensitive file locks, SHA-256 baselines, and AsyncMutex atomic writes across 5 MCP hosts.",
      uxHighlights: [
        "Click any Autopilot state wave to inspect active specialist roles, 1 Tier-1 primarySkill, and case-insensitive ownedPaths locks.",
        "Demonstrates zero hidden LLMs and zero vector/RRF RAG—pure rule/regex routing and Kahn reverse-topological DP.",
        "Highlights atomic-file-writer.ts (Node 22 flush:true + Windows EPERM/EBUSY retry) and pre-edit craftrig_check_file_sync.",
      ],
    },
    {
      id: "craftrig-playwright-qa",
      tabLabel: "Zero-Token 13-VP QA",
      title: "Zero-Token Deterministic Playwright, Dual-Theme Axe & WebGL QA Console",
      routeBadge: "state: verify · localhost_inspect_responsive · localhost_audit_visual_a11y",
      summary:
        "Interactive telemetry console demonstrating Craftrig's state: verify wave—running headless Chrome across 13 viewports (320px–1920px) in light and dark themes for overflow, @axe-core/playwright WCAG 2.2 AA, alpha-composited contrast, polarity, WebGL canvas/context-leak checks, and E2E flows before spawning any QA subagents.",
      uxHighlights: [
        "Switch live between Dark Obsidian & Warm Ivory Light audit snapshots across all 13 viewports.",
        "Surfaces SharedBrowserPool (max 4 contexts), failures-only SHA-256 JPEG dedup, and CDP failure traces.",
        "Shows state: repair spawning 1 targeted 1-skill fix task with failed evidence IDs before human escalation.",
      ],
    },
    {
      id: "craftrig-blueprint-sqlite",
      tabLabel: "Blueprint & 50 MB WAL",
      title: "Blueprint Architect Interview, Deterministic SkillRouter & Lean node:sqlite WAL",
      routeBadge: "craftrig_start_blueprint_interview · craftrig_ingest_blueprint · node:sqlite",
      summary:
        "Combines the adaptive Blueprint Architect pipeline (WorkspaceRepoScanner -> 2–4 Q/round interview -> Contradiction Linter -> REQ-001..N -> rule/regex SkillRouter + EffortScaler) with Craftrig's zero-dependency native node:sqlite WAL memory & 50 MB LRU storage telemetry.",
      uxHighlights: [
        "Maps 70 capability modules, 19 agent roles, 36 design references, and 21 portable Agent Skills onto 1 primarySkill per task.",
        "Tracks skipped-skill telemetry (telemetry.skillsSkipped) and compact <= 2500-token subagent task packets.",
        "Shows 512 KB SQLite page-cache ceiling, bounded WAL, 30s idle auto-close to 0 RAM, and Brotli .json.br archives.",
      ],
    },
    {
      id: "craftrig-quality-gate",
      tabLabel: "Gate, Sync & 5 Layers",
      title: "Clean Architecture 5 Layers, Anti-Gaming Quality Gate & Auto Final Bundle",
      routeBadge: "craftrig_evaluate_quality_gate · fileSyncAudit · noPush: true",
      summary:
        "Architecture and release cockpit displaying Craftrig's 5 Clean Architecture layers (Domain, Application, Infrastructure, Interfaces/Zod v4, Skills & Catalogs), anti-gaming checkpoint rules, live disk SHA-256 fileSyncAudit, and Conventional Commits 1.0.0 (noPush: true).",
      uxHighlights: [
        "Anti-gaming enforcement: accessibility & typography-color checkpoints reject screenshot-only or responsive-only proof.",
        "Auto fileSyncAudit verifies live disk SHA-256 and warns users to close stale IDE tabs with Don't Save / File: Revert File (never Overwrite).",
        "Synthesizes strict Conventional Commits 1.0.0 locally while keeping remote git push 100% human-owned.",
      ],
    },
  ],
  workflowTitle: "End-to-End Architecture & Blueprint Autopilot Flow",
  workflowSubtitle:
    "Exact 6-stage deterministic control loop from the Craftrig README—supporting Full-Project Blueprint Autopilot, Manual DAG Orchestration, and Standalone Localhost Browser QA across 5 MCP hosts.",
  workflowSteps: [
    {
      step: "01",
      phase: "INTAKE & LINT",
      title: "Adaptive Requirements Intake & Blueprint Linter",
      actor: "Blueprint Architect (craftrig_start_blueprint_interview)",
      userAction:
        "Supplies an idea or Markdown spec and answers 2–4 adaptive questions per round (quick / standard / deep) via craftrig_answer_blueprint_questions.",
      systemAction:
        "WorkspaceRepoScanner pre-fills detected framework, router, Tailwind, Three.js, motion, database, auth, dark mode, and routes; Blueprint Linter catches contradictions (e.g. static site + auth) and writes .craftrig/blueprints/<id>.md + .json with REQ-001..N.",
      guarantee: "Every requirement carries a traceable REQ-ID and measurable acceptance criteria before a single task starts.",
    },
    {
      step: "02",
      phase: "DAG & ROUTER",
      title: "Multi-Phase Kahn DAG & Deterministic Skill Routing",
      actor: "TaskPlanner & SkillRouter (craftrig_ingest_blueprint)",
      userAction:
        "Ingests the compiled blueprint so all project phases compile into a persistent execution graph without stopping prematurely after Phase 1.",
      systemAction:
        "Validates acyclicity with Kahn's algorithm + reverse topological DP; deterministic domain/regex SkillRouter & EffortScaler assign executionMode (tool/inline/subagent), modelTier (deep/standard/fast), 1 Tier-1 primarySkill, and log telemetry.skillsSkipped.",
      guarantee: "Zero hidden LLMs and zero vector/RRF RAG—pure deterministic critical-path scheduling with zero wasted skill context.",
    },
    {
      step: "03",
      phase: "DISPATCH & I/O",
      title: "Autopilot Dispatch, Case-Insensitive Locks & Atomic File Writes",
      actor: "Parallel Host Subagents (craftrig_autopilot_next -> state: dispatch)",
      userAction:
        "Host subagents atomically claim a disjoint ready wave via craftrig_claim_ready_batch and read <= 2500-token task packets.",
      systemAction:
        "Acquires case-insensitive file ownership locks (blocking NTFS/APFS collisions) + SHA-256/mtimeMs baselines, verifies craftrig_check_file_sync before edits, serializes disk writes via atomic-file-writer.ts (AsyncMutex + Windows EPERM/EBUSY retry), and records structured handoffs in craftrig_complete_task.",
      guarantee: "Parallel subagents across any OS never overwrite each other's files or clobber external disk edits.",
    },
    {
      step: "04",
      phase: "ZERO-TOKEN QA",
      title: "Zero-Token Deterministic Playwright, Axe & WebGL Verification",
      actor: "SharedBrowserPool (craftrig_autopilot_next -> state: verify)",
      userAction:
        "Autopilot prioritizes deterministic CLI/MCP verification BEFORE spawning any QA subagents on allowlisted loopback dev servers.",
      systemAction:
        "Runs localhost_ensure_dev_server, localhost_inspect_responsive (13 viewports 320px–1920px), localhost_audit_visual_a11y (light/dark + @axe-core/playwright WCAG 2.2 AA + alpha-composited contrast + polarity + WebGL leak guard + ariaSnapshot), and localhost_run_interaction_scenario.",
      guarantee: "Catches layout overflow, contrast failures, WebGL leaks, and E2E defects deterministically at zero LLM QA token cost.",
    },
    {
      step: "05",
      phase: "REPAIR & RESUME",
      title: "Targeted 1-Skill Repair, Human Escalation & Crash Recovery",
      actor: "Autopilot Loop (state: repair / needs_human / craftrig_autopilot_resume)",
      userAction:
        "On QA failure, executes one targeted repair pass or approves phase-gate / budget-exhausted pauses (approvePhaseId).",
      systemAction:
        "state: repair spawns 1 single-skill repair subagent carrying only failed evidence IDs while decrementing CRAFTRIG_MAX_REPAIR_ITERATIONS; craftrig_autopilot_resume automatically reclaims expired agent leases and orphaned file locks after crashes or restarts.",
      guarantee: "Bounded self-healing repair loops with clean human checkpoints and zero permanent lock deadlocks.",
    },
    {
      step: "06",
      phase: "GATE & BUNDLE",
      title: "Anti-Gaming Quality Gate & Auto Final Output Bundle",
      actor: "Release Gate (state: done -> craftrig_evaluate_quality_gate)",
      userAction:
        "Evaluates final REQ-ID traceability and evidence-backed checkpoints, then reviews the generated local commit message.",
      systemAction:
        "Blocks PASS without valid plan-scoped evidence IDs (accessibility & typography-color reject screenshot-only proof); auto-emits fileSyncAudit (disk SHA-256 + stale-tab warning) + Conventional Commits 1.0.0 (noPush: true); optional craftrig_archive_plan Brotli .json.br archival + incremental vacuum.",
      guarantee: "Every passing build ships with live disk SHA-256 verification, stale-tab protection, and local-only Conventional Commits.",
    },
  ],
  moduleGroups: [
    "All",
    "Blueprint & DAG (9 Tools)",
    "Locks, Sync & Storage (14 Tools)",
    "Playwright QA & Gates (17 Tools)",
    "Resources, Prompts & Workflows",
  ],
  modules: [
    {
      code: "CT-01",
      name: "Blueprint Architect & Autopilot (5 Tools)",
      group: "Blueprint & DAG (9 Tools)",
      summary: "Repo-aware adaptive requirements intake, contradiction linting, multi-phase DAG compilation, and crash-resilient autopilot loop.",
      capabilities: [
        "craftrig_start_blueprint_interview (WorkspaceRepoScanner pre-fill) & craftrig_answer_blueprint_questions (Blueprint Linter + REQ-001..N)",
        "craftrig_ingest_blueprint compiles all phases with rule/regex SkillRouter, EffortScaler, and telemetry.skillsSkipped",
        "craftrig_autopilot_next (verify -> dispatch -> repair -> needs_human -> done) & craftrig_autopilot_resume (lease/lock crash recovery)",
      ],
    },
    {
      code: "CT-02",
      name: "Planning & DAG Intelligence (4 Tools)",
      group: "Blueprint & DAG (9 Tools)",
      summary: "Kahn topological scheduler computing reverse-DP critical paths, bottlenecks, lock contention risk, and ready-task impact.",
      capabilities: [
        "craftrig_create_execution_plan generates persistent DAGs with workstreams, roles, skills, modules, and quality checkpoints",
        "craftrig_get_execution_plan reads plan snapshots, tasks, and checkpoint states from lean node:sqlite WAL",
        "craftrig_get_plan_insights (critical path & bottlenecks) & craftrig_get_ready_tasks (auto-reclaims expired leases)",
      ],
    },
    {
      code: "CT-03",
      name: "Concurrency, File Ownership & Conflict Prevention (9 Tools)",
      group: "Locks, Sync & Storage (14 Tools)",
      summary: "Case-insensitive path ownership locking, SHA-256 optimistic concurrency fingerprinting, atomic writes, and workspace diagnostics.",
      capabilities: [
        "craftrig_claim_task, craftrig_claim_ready_batch, craftrig_heartbeat_task, craftrig_acquire_file_locks, craftrig_release_file_locks",
        "craftrig_list_file_locks & craftrig_recover_stale_locks block NTFS/APFS case-variant collisions and reclaim orphaned locks",
        "craftrig_check_file_sync (SHA-256 + mtimeMs drift guard) & craftrig_doctor (one-shot Compare/Overwrite & settings hygiene check)",
      ],
    },
    {
      code: "CT-04",
      name: "Lean Storage & Catalogs (5 Tools)",
      group: "Locks, Sync & Storage (14 Tools)",
      summary: "Zero-dependency Node 22 SQLite WAL maintenance, 50 MB LRU evidence diet, Brotli archival, and 70-module / 21-skill catalogs.",
      capabilities: [
        "craftrig_archive_plan (Brotli .json.br + active purge + audit/commit) & craftrig_storage_maintenance (incremental vacuum + LRU quota)",
        "craftrig_list_modules (70 engineering & governance capability modules) & craftrig_list_skills (21 portable Agent Skills)",
        "craftrig_ensure_dev_server (craftrig_ namespace alias to idempotently start or reuse allowlisted local dev servers)",
      ],
    },
    {
      code: "CT-05",
      name: "Localhost Runtime & Playwright Browser QA (9 Tools)",
      group: "Playwright QA & Gates (17 Tools)",
      summary: "Loopback-hardened SharedBrowserPool (max 4 contexts) delivering zero-token responsive, dual-theme a11y/WebGL, and E2E audits.",
      capabilities: [
        "localhost_start_dev_server, localhost_ensure_dev_server, localhost_get_server_status, localhost_stop_dev_server, localhost_wait_for_ready, localhost_discover_routes",
        "localhost_inspect_responsive across 13 default viewports (320px–1920px) with failures-only SHA-256 JPEG dedup",
        "localhost_audit_visual_a11y (light/dark @axe-core/playwright WCAG 2.2 AA, alpha-composited contrast, polarity, WebGL guard, ariaSnapshot) & localhost_run_interaction_scenario",
      ],
    },
    {
      code: "CT-06",
      name: "Verification, Quality Gates, Repair & Release (8 Tools)",
      group: "Playwright QA & Gates (17 Tools)",
      summary: "Anti-gaming checkpoint enforcement, structured handoffs, repair budget governance, invalidation, and no-push Conventional Commits.",
      capabilities: [
        "craftrig_complete_task (structured handoff + auto final bundle on last task) & craftrig_record_evidence",
        "craftrig_update_quality_checkpoint, craftrig_evaluate_quality_gate (anti-gaming proof), craftrig_prepare_commit_message (noPush: true)",
        "craftrig_increment_repair_iteration, craftrig_invalidate_checkpoints & craftrig_reopen_task (prevents stale PASS reuse)",
      ],
    },
    {
      code: "CT-07",
      name: "7 Resources, 2 Templates, 2 Prompts & 21 Portable Skills",
      group: "Resources, Prompts & Workflows",
      summary: "Read-only MCP context surfaces, token-budgeted packets, built-in autopilot prompts, and cross-host skill sync CLI.",
      capabilities: [
        "7 Resources: architecture, development-principles, modules (70), references (36), design-options, runtime-config, agent-roles (19)",
        "2 Templates: craftrig://plans/{planId}/tasks/{taskId}/packet (<= 2500 tokens) & craftrig://skills/{skillId}; 2 Prompts: craftrig-autopilot & principal-orchestrator-workflow",
        "21 Portable Skills in .agent/skills/ (5 Orchestration, 6 Implementation, 5 Design, 5 QA) synced via npm run skills:sync -- claude|cursor|agents",
      ],
    },
    {
      code: "CT-08",
      name: "3 Operating Workflows & 5 Clean Architecture Layers",
      group: "Resources, Prompts & Workflows",
      summary: "Supports Full-Project Blueprint Autopilot, Manual DAG Orchestration, and Standalone Localhost QA over strict Clean Architecture.",
      capabilities: [
        "3 Workflows: (1) Full-Project Blueprint Autopilot, (2) Single-Request Manual DAG Orchestration, (3) Standalone Localhost Browser QA & Save Loop",
        "Domain (src/domain/) & Application (src/application/): pure DAG/lock/commit rules + AutopilotService, BlueprintArchitectService, SkillRouter",
        "Infrastructure (src/infrastructure/) & Interfaces (src/interfaces/mcp/): SQLite WAL, atomic-file-writer.ts, Playwright pool, Zod v4 (40 tools)",
      ],
    },
  ],
  architecture: [
    { id: "cr-host", label: "5 MCP Hosts", sublabel: "Antigravity · Claude · Cursor · Copilot · Windsurf", layer: "ai" },
    { id: "cr-dag", label: "Deterministic Core", sublabel: "40 Tools · Kahn DP · 21 Skills · No RAG", layer: "orchestration" },
    { id: "cr-qa", label: "Zero-Token QA Pool", sublabel: "13-VP · Light/Dark Axe · WebGL", layer: "client" },
    { id: "cr-db", label: "node:sqlite WAL + Sync", sublabel: "AsyncMutex · SHA-256 · 50 MB · Brotli", layer: "data" },
  ],
  invariants: [
    {
      title: "Deterministic Control Layer (No Hidden LLMs, No Vector/RRF RAG)",
      category: "Core Architecture",
      detail: "Craftrig never spawns hidden LLM calls or RAG pipelines; rule/regex SkillRouter, Kahn reverse-DP scheduling, SQLite WAL, and Playwright/axe/WebGL run deterministically while the MCP host owns the LLM loop.",
    },
    {
      title: "Zero-Conflict File I/O & Stale-Tab Protection",
      category: "Concurrency Safety",
      detail: "Per-path AsyncMutex serialized atomic writes (Node 22 flush:true + Windows EPERM/EBUSY retry), case-insensitive ownership locks, SHA-256 drift baselines, and mandatory fileSyncAudit stale-tab warnings.",
    },
    {
      title: "Anti-Gaming Gate & Mandatory noPush Conventional Commits",
      category: "Verification Governance",
      detail: "PASS requires valid plan-scoped evidence IDs (accessibility and typography-color reject screenshot-only proof), and every final QA/gate/stop output emits fileSyncAudit + Conventional Commits 1.0.0 with noPush: true.",
    },
    {
      title: "MCP SDK v2 Hygiene & <= 50 MB Lean Footprint",
      category: "Resource & Host Safety",
      detail: "All 40 tool names satisfy ^[a-zA-Z0-9_-]{1,50}$ (<= 64 chars with prefix), native node:sqlite auto-closes after 30s idle to 0 RAM, screenshots dedup via SHA-256 on failure only, and plans archive to .json.br.",
    },
  ],
  techStack: [
    "TypeScript (Strict)",
    "MCP SDK v2 (40 Tools)",
    "Node.js >= 22.12",
    "node:sqlite (WAL)",
    "Zod v4",
    "Playwright + Axe + WebGL",
    "Kahn Topological DAG",
    "Brotli (.json.br)",
    "Clean Architecture",
    "88/88 Tests PASS",
  ],
};
