import { IDLE, SQUASH, STRETCH } from "@/features/mascot/engine/poses";
import type { SignFrame } from "@/features/mascot/engine/types";

/** Columns of sign.svg: the post growing, then the sign widening from its edge by 4 sprite pixels per column, then the edge and the post shrinking on the way back. */
export const SIGN = { shortPost: 0, post: 1, edge: 2, narrow: 3, wide: 4, open: 5, shortEdge: 6, lowPost: 7 };

/** Arm length with the hand fully out, in sprite pixels. */
export const ARM_LENGTH = 14;

/** Steps where the sign can rest; the ones between are played on the way. */
export const AWAY = 0;
export const HELD = 8;
export const PLANTED = 13;

/** The body crouches and springs up while the arm reaches out and the sign widens. The post takes two steps to match the closing frames. */
const OPENING_FRAMES: SignFrame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 11, ms: 90 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.shortPost, ms: 45 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.post, ms: 15 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.post, ms: 10 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.edge, ms: 20 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.narrow, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.wide, ms: 55 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.open, ms: 35 },
];

/** Played from last to first, one per opening frame: the sign narrows to its edge, the hand swings out and holds, then snaps back and the body rebounds. */
const CLOSING_FRAMES: SignFrame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: STRETCH, arm: 0, ms: 30 },
  { pose: SQUASH, arm: 0, ms: 50 },
  { pose: SQUASH, arm: ARM_LENGTH - 2, sign: SIGN.lowPost, ms: 16 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.shortEdge, ms: 16 },
  { pose: STRETCH, arm: ARM_LENGTH + 1, sign: SIGN.edge, ms: 65 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.narrow, ms: 20 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.wide, ms: 35 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.open, ms: 25 },
];

/** Steps after HELD: a wind-up, a fast slam into the ground, a rest on the impact, then the arm pulls back. */
const PLANTING_FRAMES: SignFrame[] = [
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.open, drop: -1, ms: 90 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.open, drop: 1, ms: 20 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.open, drop: 3, ms: 110 },
  { pose: IDLE, arm: 11, sign: SIGN.open, at: ARM_LENGTH, drop: 3, ms: 35 },
  { pose: IDLE, arm: 0, sign: SIGN.open, at: ARM_LENGTH, drop: 3, ms: 20 },
];

/** Played from last to first, one per planting frame: the body crouches and strains, then the sign pops out a bit too high. */
const TAKING_FRAMES: SignFrame[] = [
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.open, drop: -1, ms: 75 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.open, drop: 1, ms: 20 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.open, drop: 3, ms: 100 },
  { pose: SQUASH, arm: 11, sign: SIGN.open, at: ARM_LENGTH, drop: 3, ms: 30 },
  { pose: IDLE, arm: 0, sign: SIGN.open, at: ARM_LENGTH, drop: 3, ms: 20 },
];

export function getSignFrame(step: number, target: number): SignFrame {
  if (step > HELD) return (target === PLANTED ? PLANTING_FRAMES : TAKING_FRAMES)[step - HELD - 1];

  return target === AWAY ? CLOSING_FRAMES[step] : OPENING_FRAMES[step];
}
