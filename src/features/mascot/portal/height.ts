import type { Bounds } from "@/features/mascot/engine/types";

/** Heights of the portal: 0 is the top of the window, 1 the bottom. Neither the floor nor the ceiling leads into it. */
const WIDE = { highest: 0.15, lowest: 0.85, minMove: 0.15 };
/** In a narrow window the portal is in the top third. */
const NARROW = { highest: 0.11, lowest: 0.23, minMove: 0.04 };

/** How far off the middle of the portal the mascot still gets in, in screen pixels: a bit over half of its height. */
const TOLERANCE_PX = 65;

/** Random height of the portal, at least `minMove` away from the previous one; `random` is in [0, 1). */
export function pickPortalHeight(random: number, previous: number | null, narrow: boolean): number {
  const { highest, lowest, minMove } = narrow ? NARROW : WIDE;
  const range = lowest - highest;
  if (previous === null) return highest + random * range;

  const move = minMove + random * (range - 2 * minMove);

  return highest + ((previous - highest + move) % range);
}

/** Vertical offset of a mascot in the middle of the portal. */
export function getPortalOffset(height: number, { minY }: Bounds): number {
  return minY * (1 - height);
}

export function fitsPortal(y: number, portalY: number): boolean {
  return Math.abs(y - portalY) <= TOLERANCE_PX;
}
