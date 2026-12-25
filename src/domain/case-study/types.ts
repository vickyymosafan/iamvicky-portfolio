import type { ArchitectureNode } from "@/domain/portfolio";

export type FlagshipCaseStudySlug =
  | "buildflow-erp"
  | "arven-ecommerce"
  | "nexapip-marketplace"
  | "mcp-craftrig"
  | "beyond-rag";

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface StoryChapter {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  calloutLabel: string;
  calloutValue: string;
}

export interface ColorTokenSwatch {
  name: string;
  hex: string;
  role: string;
  onHex: string;
}

export interface TypographyPair {
  role: string;
  family: string;
  usage: string;
  sample: string;
}

export interface DesignSystemSpec {
  themeLabel: string;
  philosophy: string;
  geometryRule: string;
  densityRule: string;
  swatches: ColorTokenSwatch[];
  typography: TypographyPair[];
  uxPrinciples: string[];
}

export type UiScreenId =
  | "buildflow-exec-dashboard"
  | "buildflow-mobile-pwa"
  | "buildflow-procurement-3way"
  | "buildflow-process-erd"
  | "arven-storefront-editorial"
  | "arven-outfit-studio"
  | "arven-lookbook"
  | "arven-admin-ops"
  | "arven-worker-queues"
  | "nexapip-catalog-tester"
  | "nexapip-ex5-vault"
  | "nexapip-buyer-library"
  | "nexapip-mayar-circuit"
  | "craftrig-dag-locks"
  | "craftrig-playwright-qa"
  | "craftrig-blueprint-sqlite"
  | "craftrig-quality-gate"
  | "beyond-rag-chat-ui"
  | "beyond-rag-admin-dashboard"
  | "beyond-rag-asi-pipeline"
  | "beyond-rag-llm-cascade";

/** How a real product capture should be framed in the showcase viewer. */
export type UiScreenImageKind = "desktop" | "mobile" | "diagram" | "long";

export interface UiScreenImage {
  /** Public path to the real screenshot / product artifact. */
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: UiScreenImageKind;
  caption: string;
}

export interface UiScreenShowcase {
  id: UiScreenId;
  tabLabel: string;
  title: string;
  routeBadge: string;
  summary: string;
  uxHighlights: string[];
}

export interface WorkflowStep {
  step: string;
  phase: string;
  title: string;
  actor: string;
  userAction: string;
  systemAction: string;
  guarantee: string;
}

export interface FunctionalModule {
  code: string;
  name: string;
  group: string;
  summary: string;
  capabilities: string[];
}

export interface SystemInvariant {
  title: string;
  category: string;
  detail: string;
}

export interface CaseStudyRecord {
  slug: FlagshipCaseStudySlug;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  scopeBadge: string;
  heroImage: string;
  repoUrl: string;
  repoLabel: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
  stats: CaseStudyMetric[];
  storyIntro: string;
  storyChapters: StoryChapter[];
  designSystem: DesignSystemSpec;
  uiScreens: UiScreenShowcase[];
  workflowTitle: string;
  workflowSubtitle: string;
  workflowSteps: WorkflowStep[];
  moduleGroups: string[];
  modules: FunctionalModule[];
  architecture: ArchitectureNode[];
  invariants: SystemInvariant[];
  techStack: string[];
}
