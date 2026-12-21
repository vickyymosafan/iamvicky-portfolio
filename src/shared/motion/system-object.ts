export type SystemObjectMode = "full" | "static";

export interface SystemObjectEnvironment {
  reducedMotion: boolean;
  coarsePointer: boolean;
  viewportWidth: number;
}

export function getSystemObjectMode({
  reducedMotion,
  coarsePointer,
  viewportWidth,
}: SystemObjectEnvironment): SystemObjectMode {
  if (reducedMotion || coarsePointer || viewportWidth < 768) return "static";
  return "full";
}
