export interface WorkflowVisualAsset {
  src: string;
  width: number;
  height: number;
}

/**
 * Nano Banana 3 diorama artwork generated via Gemini Web for the six
 * AI-assisted workflow stages. Stage 03 (design & motion) is the new
 * asset added with the 2027 workflow revamp.
 */
export const WORKFLOW_VISUALS: Record<string, WorkflowVisualAsset> = {
  spec: { src: "/assets/wf-02-orchestration.webp", width: 1152, height: 864 },
  blueprint: { src: "/assets/wf-01-blueprint.webp", width: 1152, height: 864 },
  design: { src: "/assets/wf-06-design.webp", width: 1152, height: 864 },
  build: { src: "/assets/wf-03-implementation.webp", width: 1152, height: 864 },
  qa: { src: "/assets/wf-04-qa.webp", width: 1152, height: 864 },
  ship: { src: "/assets/wf-05-gate.webp", width: 1152, height: 864 },
};

export const WORKFLOW_CORE_VISUAL: WorkflowVisualAsset = {
  src: "/assets/wf-core.webp",
  width: 1024,
  height: 1024,
};
