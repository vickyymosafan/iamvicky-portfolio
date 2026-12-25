import type { ArchitectureLayer, ArchitectureNode } from "@/domain/portfolio";
import { ArrowRight, Cpu, Database, Layers, Monitor } from "lucide-react";

const LAYER_META: Record<
  ArchitectureLayer,
  {
    label: string;
    Icon: typeof Monitor;
  }
> = {
  client: { label: "UI", Icon: Monitor },
  orchestration: { label: "API", Icon: Layers },
  ai: { label: "AI", Icon: Cpu },
  data: { label: "DATA", Icon: Database },
};

interface ProjectArchitectureDiagramProps {
  nodes: ArchitectureNode[];
}

/**
 * Numbered system-flow card shared by the case-study dialog and the full
 * case-study page. Layer badges use the portfolio palette (sky, lime, coral,
 * ivory) and long labels wrap instead of truncating.
 */
export function ProjectArchitectureDiagram({
  nodes,
}: ProjectArchitectureDiagramProps) {
  return (
    <div className="sys-flow" role="group" aria-label="Alur sistem">
      <div className="sys-flow-head" aria-hidden="true">
        <span className="sys-flow-title">Alur sistem</span>
        <span className="sys-flow-count">{nodes.length} tahap</span>
      </div>

      <ol className="sys-flow-list">
        {nodes.map((node, idx) => {
          const layer = LAYER_META[node.layer];
          const Icon = layer.Icon;
          return (
            <li key={node.id} className="sys-flow-node" data-layer={node.layer}>
              <span className="sys-flow-badge" aria-hidden="true">
                <Icon />
              </span>
              <span className="sys-flow-copy">
                <span className="sys-flow-index">
                  {String(idx + 1).padStart(2, "0")} · {layer.label}
                </span>
                <span className="sys-flow-label">{node.label}</span>
                <span className="sys-flow-sub">{node.sublabel}</span>
              </span>
              {idx < nodes.length - 1 ? (
                <ArrowRight className="sys-flow-arrow" aria-hidden="true" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
