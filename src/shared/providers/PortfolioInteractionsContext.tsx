"use client";

import { createContext, useContext } from "react";
import type { FeaturedProject } from "@/domain/portfolio";

export interface PortfolioInteractionsValue {
  openCommand: () => void;
  inspectProject: (project: FeaturedProject) => void;
}

export const PortfolioInteractionsContext = createContext<PortfolioInteractionsValue>({
  openCommand: () => {},
  inspectProject: () => {},
});

export function usePortfolioInteractions(): PortfolioInteractionsValue {
  return useContext(PortfolioInteractionsContext);
}
