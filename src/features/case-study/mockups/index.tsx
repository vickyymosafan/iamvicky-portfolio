"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import type { MockupScreenId } from "@/domain/case-study";
import {
  ArvenAdminOpsScreen,
  ArvenOutfitStudioScreen,
  ArvenStorefrontEditorialScreen,
  ArvenWorkerQueuesScreen,
} from "./arven";
import {
  BeyondRagAdminDashboardScreen,
  BeyondRagAsiPipelineScreen,
  BeyondRagChatUiScreen,
  BeyondRagLlmCascadeScreen,
} from "./beyond-rag";
import {
  BuildFlowExecDashboardScreen,
  BuildFlowMobilePwaScreen,
  BuildFlowProcessErdScreen,
  BuildFlowProcurement3WayScreen,
} from "./buildflow";
import {
  CraftrigBlueprintSqliteScreen,
  CraftrigDagLocksScreen,
  CraftrigPlaywrightQaScreen,
  CraftrigQualityGateScreen,
} from "./craftrig";
import {
  NexaPipBuyerLibraryScreen,
  NexaPipCatalogTesterScreen,
  NexaPipEx5VaultScreen,
  NexaPipMayarCircuitScreen,
} from "./nexapip";

export function ProjectVisualMockups({ screenId }: { screenId: MockupScreenId }) {
  switch (screenId) {
    case "buildflow-exec-dashboard":
      return <BuildFlowExecDashboardScreen />;
    case "buildflow-mobile-pwa":
      return <BuildFlowMobilePwaScreen />;
    case "buildflow-procurement-3way":
      return <BuildFlowProcurement3WayScreen />;
    case "buildflow-process-erd":
      return <BuildFlowProcessErdScreen />;
    case "arven-storefront-editorial":
      return <ArvenStorefrontEditorialScreen />;
    case "arven-outfit-studio":
      return <ArvenOutfitStudioScreen />;
    case "arven-admin-ops":
      return <ArvenAdminOpsScreen />;
    case "arven-worker-queues":
      return <ArvenWorkerQueuesScreen />;
    case "nexapip-catalog-tester":
      return <NexaPipCatalogTesterScreen />;
    case "nexapip-ex5-vault":
      return <NexaPipEx5VaultScreen />;
    case "nexapip-buyer-library":
      return <NexaPipBuyerLibraryScreen />;
    case "nexapip-mayar-circuit":
      return <NexaPipMayarCircuitScreen />;
    case "craftrig-dag-locks":
      return <CraftrigDagLocksScreen />;
    case "craftrig-playwright-qa":
      return <CraftrigPlaywrightQaScreen />;
    case "craftrig-blueprint-sqlite":
      return <CraftrigBlueprintSqliteScreen />;
    case "craftrig-quality-gate":
      return <CraftrigQualityGateScreen />;
    case "beyond-rag-chat-ui":
      return <BeyondRagChatUiScreen />;
    case "beyond-rag-admin-dashboard":
      return <BeyondRagAdminDashboardScreen />;
    case "beyond-rag-asi-pipeline":
      return <BeyondRagAsiPipelineScreen />;
    case "beyond-rag-llm-cascade":
      return <BeyondRagLlmCascadeScreen />;
    default:
      return (
        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface p-6 font-mono text-xs text-muted">
          <AlertTriangle className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Pratinjau visual tidak tersedia.</span>
        </div>
      );
  }
}
