# Systems in Motion Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the portfolio landing experience around the approved MotionCraft Systems in Motion direction, with Indonesian copy, a new visual system, a modular system object, a responsive project orbit/carousel, and Kora as a truthful mobile case study.

**Architecture:** Keep `src/app/page.tsx` as a composition root and preserve the existing Clean Architecture boundaries. Move new copy and project metadata into typed content modules, expose pure filtering/access helpers from the domain, and keep client-side motion inside focused feature/shared components. Replace the current landing-page presentation progressively so existing project detail routes, external links, and tested domain behavior remain available.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript 5, Tailwind CSS 4, Framer Motion 12, GSAP 3 with `@gsap/react`, Lenis, Vitest, MotionCraft blueprint `studio-dive-portfolio`, MotionCraft preset `emerald-studio-zine`.

## Global Constraints

- **Language:** Primary UI copy is Bahasa Indonesia (`id-ID`), register `konsultatif`, pronoun `tanpa-sapaan`.
- **Positioning:** Product Engineer + AI Systems Engineer.
- **Visual system:** `--canvas: #07110F`, `--surface: #0E1C18`, `--paper: #F1EEE5`, `--ink: #F7F6EF`, `--muted: #AEBDB5`, `--signal-lime: #C8F169`, `--electric-blue: #7DD3FC`, `--signal-coral: #FF8A72`.
- **MotionCraft:** Follow `CINEMATIC_SPEC.md`, `NANOBANANA3_PROMPTS.md`, and `nanobanana3-manifest.json`; do not replace the existing architecture with an unintegrated generic starter.
- **Facts:** Keep strict facts enabled. Kora is local-only and must not receive a fabricated public URL, store listing, user count, or adoption claim.
- **Responsive:** Support 320px through 1440px; desktop orbit may degrade to a horizontal snap carousel on touch and narrow viewports.
- **Motion:** Respect `prefers-reduced-motion`; animate transform, opacity, and clip-path first; pause or disable heavy 3D work offscreen and on coarse pointers.
- **Accessibility:** Preserve visible focus, keyboard navigation, touch equivalents, informative accessible names, dialog focus restoration, and skip navigation.
- **Verification:** Every task runs its focused Vitest test first, then `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` at the final gate.

---

## Task 1: Add the localized portfolio content contract and Kora project

**Files:**
- Modify: `src/domain/portfolio/types.ts`
- Modify: `src/domain/portfolio/selectors.ts`
- Modify: `src/content/projects.ts`
- Modify: `src/content/profile.ts`
- Modify: `src/content/workflow.ts`
- Create: `src/content/home.ts`
- Test: `src/domain/portfolio/selectors.test.ts`
- Test: `src/content/projects.test.ts`

**Interfaces:**
- `FeaturedProject` gains `access: "public" | "local-exploration"` and `discipline: "AI & data" | "AI systems" | "Full-stack" | "Enterprise" | "Mobile"`.
- `ProjectLink` remains unchanged; Kora uses `links: []` and `access: "local-exploration"`.
- Export `HOME_COPY` from `src/content/home.ts` with typed strings for hero, narrative chapters, navigation labels, archive labels, and contact CTA.
- Export `PROJECT_DISCIPLINES` and `filterProjectsByDiscipline(projects, discipline)` from `src/domain/portfolio/selectors.ts`.

- [ ] **Step 1: Write failing domain tests for Kora and discipline filtering**

```ts
it("includes Kora as a local mobile project without public links", () => {
  const kora = FEATURED_PROJECTS.find((project) => project.id === "kora");
  expect(kora).toMatchObject({
    title: "Kora",
    discipline: "Mobile",
    access: "local-exploration",
    links: [],
  });
});

it("filters featured projects by discipline while preserving order", () => {
  expect(filterProjectsByDiscipline(FEATURED_PROJECTS, "Mobile").map((p) => p.id)).toEqual([
    "kora",
  ]);
});
```

- [ ] **Step 2: Run the focused tests and verify they fail**

Run: `npm test -- src/content/projects.test.ts src/domain/portfolio/selectors.test.ts`

Expected: FAIL because the new `discipline`, `access`, Kora record, and selector do not exist yet.

- [ ] **Step 3: Implement the typed content contract**

Add the fields and selector, then add Kora as the first featured project with this factual content:

```ts
{
  id: "kora",
  index: "01",
  title: "Kora",
  subtitle: "Pemutar musik Android dengan audio intelligence lokal",
  category: "Mobile",
  discipline: "Mobile",
  access: "local-exploration",
  year: "2026",
  image: "/images/redesign/proj-kora.jpg",
  featuredTag: "Kotlin · Compose · Rust Core",
  summary: "Aplikasi musik Android native yang memadukan playback, library offline, DSP audio, dan fitur eksplorasi musik dalam satu pengalaman.",
  problem: "Pengalaman pemutar musik sering memisahkan discovery, playback, library lokal, dan kontrol audio ke banyak alur yang tidak saling terhubung.",
  solution: "Membangun aplikasi Android berbasis Kotlin dan Jetpack Compose dengan Media3 ExoPlayer, Rust Core melalui UniFFI, serta modul playback, discovery, library, DSP, dan integrasi Android.",
  engineeringDecisions: [
    "Menggunakan Media3 ExoPlayer untuk playback audio/video, queue, chapters, dan Picture-in-Picture.",
    "Memisahkan logika inti Rust melalui UniFFI untuk mendukung komponen pemrosesan yang dapat diuji.",
    "Menyatukan Smart DJ lokal, AutoEQ, DSP, offline library, lirik, widget, dan Quick Settings tile dalam struktur modul yang terpisah.",
  ],
  metrics: [
    { label: "Platform", value: "Android", detail: "Native Kotlin + Compose" },
    { label: "Playback", value: "Media3", detail: "Audio dan video" },
    { label: "Core", value: "Rust", detail: "Terhubung melalui UniFFI" },
  ],
  tech: ["Kotlin", "Jetpack Compose", "Media3 ExoPlayer", "Rust", "UniFFI"],
  links: [],
  architecture: [],
}
```

Add Indonesian `HOME_COPY` for the approved hero, four narrative chapters, section labels, archive filters (`Semua`, `AI & data`, `Full-stack`, `Mobile`, `Fintech`, `Research`, `Open source`), and closing CTA. Translate workflow stage titles and user-facing navigation labels while preserving product and library names.

- [ ] **Step 4: Run focused tests and typecheck**

Run: `npm test -- src/content/projects.test.ts src/domain/portfolio/selectors.test.ts && npm run typecheck`

Expected: PASS.

- [ ] **Step 5: Commit the content contract**

```bash
git add src/domain/portfolio src/content/projects.ts src/content/profile.ts src/content/workflow.ts src/content/home.ts
git commit -m "feat: add Indonesian portfolio content and Kora project"
```

## Task 2: Replace the page design tokens, typography, and metadata

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/shared/ui/BrandLogo.tsx`
- Test: `src/app/layout.test.tsx`

**Interfaces:**
- Expose the new CSS tokens through `:root` and Tailwind-compatible utility aliases already used by the application.
- `BrandLogo` keeps its existing props and renders the new emerald/lime/blue mark without amber/cyan presentation.
- `layout.tsx` sets `lang="id"`, Indonesian metadata, and the new display/body/mono font variables.

- [ ] **Step 1: Write the failing metadata/token tests**

```ts
it("uses Indonesian document metadata and the Systems in Motion title", () => {
  expect(metadata.title).toContain("Vicky Mosafan");
  expect(metadata.description).toContain("produk digital");
  expect(document.documentElement.lang).toBe("id");
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/app/layout.test.ts`

Expected: FAIL because the current layout exposes `lang="en"` and English metadata.

- [ ] **Step 3: Replace the token layer and metadata**

Set the approved color tokens, surface/radius/spacing variables, focus ring, paper section utilities, and responsive type tokens in `globals.css`. Remove landing-page reliance on the amber/cyan primary tokens. Update `layout.tsx` to Indonesian metadata and font variables that map display, body, and mono roles. Update `BrandLogo` palette values to forest, ivory, lime, and electric blue while retaining its accessible API.

- [ ] **Step 4: Run typecheck, lint, and the focused test**

Run: `npm test -- src/app/layout.test.ts && npm run typecheck && npm run lint`

Expected: PASS with no new lint errors.

- [ ] **Step 5: Commit the design system foundation**

```bash
git add src/app/globals.css src/app/layout.tsx src/shared/ui/BrandLogo.tsx src/app/layout.test.ts
git commit -m "feat: establish systems in motion design tokens"
```

## Task 3: Rebuild the floating Indonesian navigation and command palette

**Files:**
- Modify: `src/features/navigation/Navbar.tsx`
- Modify: `src/features/navigation/CommandPalette.tsx`
- Modify: `src/features/navigation/index.ts`
- Modify: `src/app/PortfolioInteractions.tsx`
- Test: `src/features/navigation/navigation.test.tsx`

**Interfaces:**
- Export `SYSTEMS_NAV_ITEMS` as `{ id: "hero" | "projects" | "workflow" | "about" | "contact"; label: string; index: string }[]`.
- Keep `Navbar` using `useScrollSpy`, `useSmoothScroll`, and `PortfolioInteractionsContext`.
- `CommandPalette` keeps `open`, `onClose`, and `onSelectProject` props while changing visible labels and keywords to Bahasa Indonesia.

- [ ] **Step 1: Write failing navigation behavior tests**

```tsx
it("renders Indonesian navigation labels and the primary work action", () => {
  render(<Navbar />);
  expect(screen.getByRole("link", { name: "Karya" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Cara kerja" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Tentang" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Kontak" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Jelajahi karya/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/features/navigation/navigation.test.tsx`

Expected: FAIL because the current navigation uses English labels and the old story rail model.

- [ ] **Step 3: Implement the new nav and palette**

Replace the visible navigation with a floating pill dock using `HOME_COPY.navigation`, a lime active pill, a compact brand lockup, `Jelajahi karya`, `Unduh CV`, and a mobile drawer. Keep `Ctrl+K` support. Translate command groups and actions to `Bagian portofolio`, `Studi kasus`, `Aksi cepat`, `Salin email`, `Buka CV`, and `Hubungi`. Remove English labels such as `Home`, `About`, `Let's Talk`, `Open`, and `Close` from these surfaces.

- [ ] **Step 4: Test keyboard and mobile drawer paths**

Add tests for `Escape` closing the drawer, `aria-expanded` changing, and `Ctrl+K` opening the command palette. Run: `npm test -- src/features/navigation/navigation.test.tsx`.

Expected: PASS.

- [ ] **Step 5: Commit navigation**

```bash
git add src/features/navigation src/app/PortfolioInteractions.tsx
git commit -m "feat: rebuild Indonesian floating navigation"
```

## Task 4: Build the Systems in Motion hero object and narrative stage

**Files:**
- Create: `src/shared/motion/SystemObject.tsx`
- Create: `src/shared/motion/system-object.ts`
- Modify: `src/features/hero/HeroSection.tsx`
- Modify: `src/features/story/PinnedNarrativeStory.tsx`
- Test: `src/shared/motion/system-object.test.ts`

**Interfaces:**
- `SystemObject` props: `{ activeChapter: number; interactive?: boolean; className?: string }`.
- `getSystemObjectMode({ reducedMotion, coarsePointer, viewportWidth }): "full" | "static"` returns `"static"` for reduced motion, coarse pointers, or viewport widths below 768px.
- `SystemObject` renders an accessible text summary and marks decorative SVG/3D layers `aria-hidden`.

- [ ] **Step 1: Write the failing pure mode tests**

```ts
it("uses the static mode for reduced motion and mobile input", () => {
  expect(getSystemObjectMode({ reducedMotion: true, coarsePointer: false, viewportWidth: 1440 })).toBe("static");
  expect(getSystemObjectMode({ reducedMotion: false, coarsePointer: true, viewportWidth: 1024 })).toBe("static");
  expect(getSystemObjectMode({ reducedMotion: false, coarsePointer: false, viewportWidth: 390 })).toBe("static");
});

it("uses the full mode for desktop fine-pointer motion", () => {
  expect(getSystemObjectMode({ reducedMotion: false, coarsePointer: false, viewportWidth: 1440 })).toBe("full");
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/shared/motion/system-object.test.ts`

Expected: FAIL because the mode helper does not exist.

- [ ] **Step 3: Implement the system object**

Create a CSS/SVG-based modular object with orbit rings, nodes, data paths, and a verification pulse. Use Framer Motion for pointer-safe transform/opacity response and the existing reduced-motion hook. Use an `IntersectionObserver` or existing viewport hook to stop pointer/idle updates while offscreen. The full mode may animate a desktop object; static mode must render the same structure with no cursor-only dependency. Add the approved accessible summary: `Objek sistem modular yang menggambarkan alur produk, data, dan verifikasi.`

Rebuild the hero around the approved Indonesian copy, proof metrics, two CTAs, and a split layout. Replace the old hero-specific scene controls with `SystemObject`. Rewrite the pinned story into the four approved chapters and pass `activeChapter` to the object. Keep the GSAP `matchMedia` reduced-motion guard for the desktop pinned choreography.

- [ ] **Step 4: Run motion-focused tests and static checks**

Run: `npm test -- src/shared/motion/system-object.test.ts && npm run typecheck && npm run lint`

Expected: PASS.

- [ ] **Step 5: Commit hero and narrative**

```bash
git add src/shared/motion src/features/hero/HeroSection.tsx src/features/story/PinnedNarrativeStory.tsx
git commit -m "feat: add systems in motion hero and narrative"
```

## Task 5: Replace work presentation with project orbit, mobile carousel, and archive

**Files:**
- Create: `src/features/work/ProjectOrbit.tsx`
- Create: `src/features/work/ProjectArchive.tsx`
- Modify: `src/features/work/WorkSection.tsx`
- Modify: `src/features/work/ScrambleArchiveDirectory.tsx` or remove it from composition after parity verification
- Test: `src/features/work/work.test.tsx`

**Interfaces:**
- `ProjectOrbit` props: `{ projects: readonly FeaturedProject[]; onInspectProject: (project: FeaturedProject) => void }`.
- `ProjectArchive` props: `{ projects: readonly AdditionalProject[] }`.
- Desktop `ProjectOrbit` exposes buttons with accessible names `Buka studi kasus Kora`, etc.; mobile exposes the same buttons inside a horizontal snap track.

- [ ] **Step 1: Write failing work tests**

```tsx
it("renders Kora first and exposes the local exploration status", () => {
  render(<ProjectOrbit projects={FEATURED_PROJECTS.slice(0, 2)} onInspectProject={vi.fn()} />);
  expect(screen.getByText("Kora")).toBeInTheDocument();
  expect(screen.getByText("Eksplorasi lokal")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Buka studi kasus Kora/i })).toBeInTheDocument();
});

it("opens a project from touch-friendly controls without hover", async () => {
  const onInspectProject = vi.fn();
  render(<ProjectOrbit projects={FEATURED_PROJECTS.slice(0, 1)} onInspectProject={onInspectProject} />);
  await userEvent.click(screen.getByRole("button", { name: /Buka studi kasus Kora/i }));
  expect(onInspectProject).toHaveBeenCalledWith(expect.objectContaining({ id: "kora" }));
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/features/work/work.test.tsx`

Expected: FAIL because `ProjectOrbit` and the Kora presentation do not exist.

- [ ] **Step 3: Implement the orbit and archive**

Create a desktop pinned orbital field using CSS 3D transforms and Framer Motion/GSAP only where timeline control is needed. Cards must include title, discipline, year, one-line summary, featured tag, and access state. Use `window.matchMedia("(pointer: coarse)")` plus viewport width to select a horizontal snap carousel and avoid desktop orbit calculations on mobile. Add keyboard previous/next controls and a visible focus ring.

Create the archive with the Indonesian filters from `HOME_COPY`, a reset state, and this empty result message: `Belum ada proyek di filter ini. Tampilkan semua karya.` with a `Tampilkan semua` action. Keep external links from `ADDITIONAL_PROJECTS` intact. Replace the current English archive actions such as `Open`, `Show All`, and `View Project` with Indonesian labels.

- [ ] **Step 4: Run work tests and typecheck**

Run: `npm test -- src/features/work/work.test.tsx && npm run typecheck && npm run lint`

Expected: PASS.

- [ ] **Step 5: Commit work presentation**

```bash
git add src/features/work src/domain/portfolio src/content/projects.ts
git commit -m "feat: add responsive project orbit and archive"
```

## Task 6: Reframe workflow, experience, credentials, contact, and footer in Indonesian

**Files:**
- Modify: `src/features/workflow/AiWorkflowSection.tsx`
- Modify: `src/features/experience/ExperienceSection.tsx`
- Modify: `src/features/stack-credentials/StackAndCredentialsSection.tsx`
- Modify: `src/features/contact/ContactFooter.tsx`
- Test: `src/features/portfolio-copy.test.tsx`

**Interfaces:**
- Existing component props remain unchanged so `src/app/page.tsx` remains a thin composition root.
- All section headings, button labels, status labels, and empty/error messages are sourced from `HOME_COPY` or typed content.

- [ ] **Step 1: Write failing copy tests**

```tsx
it("renders the workflow as Indonesian product delivery stages", () => {
  render(<AiWorkflowSection />);
  expect(screen.getByText("Blueprint dan kebutuhan")).toBeInTheDocument();
  expect(screen.getByText("Quality gate dan rilis")).toBeInTheDocument();
  expect(screen.queryByText("Blueprint Architect Interview & Linter")).not.toBeInTheDocument();
});

it("renders the contact CTA in Indonesian", () => {
  render(<ContactFooter />);
  expect(screen.getByText("Ada masalah yang perlu dibangun?")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Mulai percakapan/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/features/portfolio-copy.test.tsx`

Expected: FAIL because the current sections expose English presentation copy.

- [ ] **Step 3: Rewrite the presentation**

Keep all verified data and links, but present the workflow as `Blueprint dan kebutuhan`, `Orkestrasi task`, `Implementasi modular`, `QA deterministik`, and `Quality gate dan rilis`. Use an ivory editorial reset section for the workflow and a darker system panel for technical artifacts. Reframe experience and credentials around shipped products, research, and evidence. Rebuild the contact/footer as the closing magnetic stage with `Mulai percakapan`, `Lihat GitHub`, and `Unduh CV`.

- [ ] **Step 4: Run copy tests, typecheck, and lint**

Run: `npm test -- src/features/portfolio-copy.test.tsx && npm run typecheck && npm run lint`

Expected: PASS.

- [ ] **Step 5: Commit supporting sections**

```bash
git add src/features/workflow src/features/experience src/features/stack-credentials src/features/contact src/features/portfolio-copy.test.tsx
git commit -m "feat: localize workflow and closing portfolio sections"
```

## Task 7: Restyle the case-study dialog and preserve truthful Kora access state

**Files:**
- Modify: `src/features/case-study/ProjectCaseStudyDialog.tsx`
- Modify: `src/features/case-study/ProjectArchitectureDiagram.tsx`
- Modify: `src/domain/case-study/types.ts` only if the existing dialog requires a typed access-state extension
- Test: `src/features/case-study/ProjectCaseStudyDialog.test.tsx`

**Interfaces:**
- `ProjectCaseStudyDialog` keeps `{ project: FeaturedProject | null; onClose: () => void }`.
- Public projects keep their existing detail-page and external-link behavior.
- A project with `access: "local-exploration"` renders a non-link status block and never renders a link with an empty or invented `href`.

- [ ] **Step 1: Write failing dialog tests**

```tsx
it("shows Kora as local exploration without external-link controls", () => {
  render(<ProjectCaseStudyDialog project={KORA_PROJECT} onClose={vi.fn()} />);
  expect(screen.getByText("Eksplorasi lokal")).toBeInTheDocument();
  expect(screen.getByText("Source code tersedia saat diminta")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /Live|GitHub|Demo|Play Store/i })).not.toBeInTheDocument();
});

it("keeps the public case-study route for BuildFlow", () => {
  render(<ProjectCaseStudyDialog project={BUILDFLOW_PROJECT} onClose={vi.fn()} />);
  expect(screen.getByRole("link", { name: /Buka studi kasus lengkap/i })).toHaveAttribute(
    "href",
    "/projects/buildflow-erp"
  );
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/features/case-study/ProjectCaseStudyDialog.test.tsx`

Expected: FAIL because the dialog currently uses English labels and has no local-only status branch.

- [ ] **Step 3: Implement the new dialog presentation**

Use the new forest/ivory/lime system, translate `CASE STUDY`, `Engineering Challenge`, `Architecture & Delivery`, `Verified Engineering Decisions & Outcomes`, `Technologies Used`, and `Close`. Add a Kora access block with `Eksplorasi lokal` and `Source code tersedia saat diminta`. Keep native dialog focus management, Escape handling, scroll pause/resume, architecture details, public detail routes, and verified project links.

- [ ] **Step 4: Run dialog tests and accessibility checks**

Run: `npm test -- src/features/case-study/ProjectCaseStudyDialog.test.tsx && npm run typecheck && npm run lint`

Expected: PASS, with Kora rendering no external link.

- [ ] **Step 5: Commit case-study presentation**

```bash
git add src/features/case-study src/domain/case-study
git commit -m "feat: redesign case study dialog and local project state"
```

## Task 8: Recompose the landing page and remove obsolete presentation paths

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/shared/ui/backdrops/index.tsx`
- Modify: `src/shared/motion/scroll-progress-bar.tsx`
- Delete or stop importing: old landing-only rail/backdrop components that are no longer reachable after visual parity review
- Test: `src/app/page.test.tsx`

**Interfaces:**
- `Home` composes `Navbar`, redesigned `HeroSection`, `PinnedNarrativeStory`, `WorkSection`, workflow, experience, credentials, and contact in the approved order.
- The page keeps `id="main-content"` and all scroll targets used by navigation and command palette.

- [ ] **Step 1: Write the failing page composition test**

```tsx
it("composes the Systems in Motion section order", () => {
  render(<Home />);
  const main = screen.getByRole("main");
  expect(main).toHaveTextContent("Saya membangun produk digital yang tahan diuji.");
  expect(main).toHaveTextContent("Dari ide menjadi sistem");
  expect(main).toHaveTextContent("Produk yang saya kirim");
  expect(main).toHaveTextContent("Ada masalah yang perlu dibangun?");
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/app/page.test.tsx`

Expected: FAIL because the current composition contains the old English section structure and backdrop treatment.

- [ ] **Step 3: Recompose the page**

Remove the old story rail from the landing composition, use the new system backdrop/object surfaces, and order the sections as navigation, hero, narrative, selected work/orbit, workflow, archive, experience/credentials, about, and contact. Keep `PortfolioInteractions` at the client boundary. Ensure the page still renders all existing project route links and `#archive`, `#workflow`, `#experience`, `#stack`, and `#contact` targets.

- [ ] **Step 4: Run the full automated suite**

Run: `npm run typecheck && npm run lint && npm test && npm run build`

Expected: all commands PASS. If a legacy test encodes an intentionally replaced presentation label, update that test to assert the approved Indonesian behavior while preserving the underlying domain guarantee.

- [ ] **Step 5: Commit the landing composition**

```bash
git add src/app src/shared/ui/backdrops src/shared/motion
git commit -m "feat: compose systems in motion landing experience"
```

## Task 9: Run MotionCraft audits and browser verification

**Files:**
- Modify: source files only when an audit identifies a concrete issue
- Update: `.motioncraft/progress.json`

**Interfaces:**
- MotionCraft audit inputs are the absolute project directory `D:\Project\transparent-portfolio` and locale `id-ID`.
- Browser verification covers widths 320, 390, 768, 1024, 1440, and 1920.

- [ ] **Step 1: Run the Indonesian copy audit**

Call MotionCraft `audit_ui_copy` with:

```json
{
  "projectDir": "D:\\Project\\transparent-portfolio",
  "locale": "id-ID",
  "register": "konsultatif",
  "strictFacts": true
}
```

Expected: no unsupported social-proof claims and no untranslated primary UI labels. Fix every actionable finding before proceeding.

- [ ] **Step 2: Run the motion performance audit**

Call MotionCraft `audit_motion_performance` with:

```json
{ "projectDir": "D:\\Project\\transparent-portfolio" }
```

Expected: no unguarded heavy animation, missing reduced-motion guard, missing offscreen pause, uncapped 3D DPR, or CLS-prone media findings. Fix concrete findings in source and rerun the audit.

- [ ] **Step 3: Run responsive verification**

Call MotionCraft `verify_browser_matrix` with project directory and widths `[320, 390, 768, 1024, 1440, 1920]`. Open the application in the browser and inspect hero, navigation drawer, project orbit/carousel, Kora dialog, workflow, archive empty state, contact, and public project routes.

Expected: no horizontal overflow, no unreadable card at 320px, no keyboard/focus trap failure, no console error, and no missing Kora status.

- [ ] **Step 4: Run final repository verification**

Run: `npm run typecheck && npm run lint && npm test && npm run build && git diff --check`

Expected: all commands PASS and the diff has no whitespace errors.

- [ ] **Step 5: Update the MotionCraft checkpoint and commit the verified redesign**

Call MotionCraft `checkpoint_project` with stage `verification`, status `done`, and note containing the audit results. Then run:

```bash
git add .
git commit -m "feat: complete systems in motion portfolio redesign"
```

## Spec coverage review

- Visual identity, tokens, typography, shapes, navbar, UX order, and Indonesian copy: Tasks 2, 3, and 8.
- MotionCraft archetype and 60fps contract: Tasks 4, 5, 8, and 9.
- 3D/system object and reduced-motion fallback: Task 4.
- Project orbit, mobile carousel, archive filters, and empty state: Task 5.
- Kora mobile project and no-public-link constraint: Tasks 1 and 7.
- Workflow, experience, credentials, about, contact, and footer: Task 6.
- Existing routes and external links: Tasks 7 and 8.
- Accessibility, testing, performance, localization, and browser verification: Tasks 3–9.

Plan complete and saved to `docs/superpowers/plans/2026-12-21-systems-in-motion-redesign.md`.
