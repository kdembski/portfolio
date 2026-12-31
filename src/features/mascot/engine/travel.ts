import { SPRITE_PX } from "@/features/mascot/engine/poses";
import type { Bounds, Point } from "@/features/mascot/engine/types";

/** Top of the hop on the way home, in screen pixels; short ways get a quarter of their length. */
const MAX_HOP_PX = 60;

/** Snaps towards 0, so a clamped point stays inside its bounds. Adding 0 turns -0 into 0. */
function snap(value: number) {
  return Math.trunc(value / SPRITE_PX) * SPRITE_PX + 0;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function moveWithin({ x, y }: Point, { minX, maxX, minY, maxY }: Bounds): Point {
  return { x: snap(clamp(x, minX, maxX)), y: snap(clamp(y, minY, maxY)) };
}

/** Point on the arc from the release point to the corner; progress goes from 0 to 1. */
export function getPointHomeward(from: Point, progress: number): Point {
  const eased = progress * progress * (3 - 2 * progress);
  const hop = Math.min(MAX_HOP_PX, Math.hypot(from.x, from.y) / 4);

  return {
    x: snap(from.x * (1 - eased)),
    y: snap(from.y * (1 - eased) - 4 * hop * eased * (1 - eased)),
  };
}

/** How far a leap carries the mascot past the straight way: up at first, and sideways away from the edge. */
const LEAP_UP_PX = 40;
const LEAP_ASIDE_PX = 90;

/** Point on the leap out of the right edge to the corner: quickly sideways, then down faster and faster. */
export function getPointOfLeap(from: Point, progress: number): Point {
  const bulge = 4 * progress * (1 - progress);

  return {
    x: snap(from.x * (1 - progress) ** 3 - LEAP_ASIDE_PX * bulge),
    y: snap(from.y * (1 - progress ** 2) - LEAP_UP_PX * bulge),
  };
}
