/** The way between the portals, out of sight. */
export interface Warp {
  /** Height of the portal the mascot fell into; it comes out at the same one. */
  height: number;
  /** Time until it jumps out; 0 once it is out. */
  leftMs: number;
}

const WARP_MS = 900;

/** The way out opens this long before the mascot jumps out. */
const EXIT_OPEN_MS = 500;

export function startWarp(height: number): Warp {
  return { height, leftMs: WARP_MS };
}

export function warpOn(warp: Warp, elapsedMs: number): Warp {
  return { ...warp, leftMs: Math.max(0, warp.leftMs - elapsedMs) };
}

export function isExitOpen({ leftMs }: Warp): boolean {
  return leftMs <= EXIT_OPEN_MS;
}
