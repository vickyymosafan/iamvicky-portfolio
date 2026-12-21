export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "github" | "profile";
}

export type ArchitectureLayer = "client" | "orchestration" | "data" | "ai";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: ArchitectureLayer;
}

export type FeaturedProjectCategory =
  | "AI & RAG"
  | "MCP & Agentic"
  | "Full-Stack"
  | "Enterprise ERP"
  | "Mobile";

export type ProjectDiscipline =
  | "AI & data"
  | "AI systems"
  | "Full-stack"
  | "Enterprise"
  | "Mobile";

export const FEATURED_CATEGORIES = [
  "All",
  "AI & RAG",
  "MCP & Agentic",
  "Full-Stack",
  "Enterprise ERP",
] as const;

export type FeaturedCategoryFilter = (typeof FEATURED_CATEGORIES)[number];

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: FeaturedProjectCategory;
  discipline?: ProjectDiscipline;
  access?: "public" | "local-exploration";
  year: string;
  image: string;
  summary: string;
  problem: string;
  solution: string;
  engineeringDecisions: string[];
  metrics: ProjectMetric[];
  tech: string[];
  links: ProjectLink[];
  architecture: ArchitectureNode[];
  featuredTag: string;
}

export type ArchiveProjectCategory = "Full-Stack" | "Trading & Data" | "Utilities";

export const ARCHIVE_CATEGORIES = [
  "All",
  "AI & data",
  "Full-stack",
  "Mobile",
  "Fintech",
  "Research",
  "Open source",
] as const;

export type ArchiveCategoryFilter = (typeof ARCHIVE_CATEGORIES)[number];

export interface AdditionalProject {
  name: string;
  fileCode: string;
  category: ArchiveProjectCategory;
  tags: string[];
  image: string;
  focus: string;
  href: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  locationOrMode: string;
  image: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
}

export type ConsoleLineKind = "comment" | "keyval" | "pass" | "metric" | "code";

export interface ConsoleLine {
  kind: ConsoleLineKind;
  label?: string;
  value: string;
  note?: string;
}

export interface AiWorkflowStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  tools: string[];
  command: string;
  terminalTitle: string;
  artifactTitle: string;
  artifactLanguage: string;
  statusLine: string;
  readableFlow: {
    input: string;
    process: string;
    verified: string;
  };
  consoleLines: ConsoleLine[];
  artifactLines: string[];
  outcome: string;
}

export const SKILL_FILTERS = [
  "All",
  "AI & Agents",
  "Frontend",
  "Backend",
  "Database & Cache",
  "Languages",
  "Testing & DevOps",
] as const;

export type SkillFilter = (typeof SKILL_FILTERS)[number];

export interface SkillGroup {
  id: string;
  filterKey: Exclude<SkillFilter, "All">;
  badge: string;
  label: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  highlight: string;
  detail: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
  link?: string;
  linkLabel?: string;
}

export interface PublicationItem {
  id: string;
  index: string;
  title: string;
  publisher: string;
  date: string;
  metricsBadge: string;
  summary: string;
  href: string;
}

export interface HonorAwardItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  registryBadge: string;
  summary: string;
  href: string;
}

export const CERTIFICATION_CATEGORIES = [
  "All",
  "Google Cloud & AI",
  "Full-Stack & Backend",
  "AI & Mobile",
] as const;

export type CertificationFilter = (typeof CERTIFICATION_CATEGORIES)[number];
export type CertificationCategory = Exclude<CertificationFilter, "All">;

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  issued: string;
  credentialId?: string;
  href: string;
}
