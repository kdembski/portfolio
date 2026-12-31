import type { Bounds } from "@/features/mascot/engine/types";

/** Heights of the portal: 0 is the top of the window, 1 the bottom. Neither the floor nor the ceiling leads into it. */
const HIGHEST = 0.15;
const LOWEST = 0.85;
const RANGE = LOWEST - HIGHEST;

/** A moved portal is at least this far from its previous height. */
const MIN_MOVE = 0.15;

/** How far off the middle of the portal the mascot still gets in, in screen pixels: a bit over half of its height. */
const TOLERANCE_PX = 65;

/** Random height of the portal, away from the previous one; `random` is in [0, 1). */
export function pickPortalHeight(random: number, previous: number | null): number {
  if (previous === null) return HIGHEST + random * RANGE;

  const move = MIN_MOVE + random * (RANGE - 2 * MIN_MOVE);

  return HIGHEST + ((previous - HIGHEST + move) % RANGE);
}

/** Vertical offset of a mascot in the middle of the portal. */
export function getPortalOffset(height: number, { minY }: Bounds): number {
  return minY * (1 - height);
}

export function fitsPortal(y: number, portalY: number): boolean {
  return Math.abs(y - portalY) <= TOLERANCE_PX;
}
