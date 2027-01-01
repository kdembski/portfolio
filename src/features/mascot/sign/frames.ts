import { IDLE, SQUASH, STRETCH } from "@/features/mascot/engine/poses";
import type { SignFrame } from "@/features/mascot/engine/types";

/** Columns of sign.svg: the sign opening like an umbrella, then the steps that trail behind the hand on its way back, then the sign almost open. */
export const SIGN = { shortPost: 0, post: 1, folded: 2, halfOpen: 3, open: 4, leaningFolded: 5, leaningPost: 6, almostOpen: 7 };

/** Arm length with the hand fully out, in sprite pixels. */
export const ARM_LENGTH = 14;

/** Steps where the sign can rest; the ones between are played on the way. */
export const AWAY = 0;
export const HELD = 7;
export const PLANTED = 12;

/** The body crouches and springs up while the arm reaches out and the sign opens: slow start, fast middle, short hold. */
const OPENING_FRAMES: SignFrame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 11, ms: 90 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.shortPost, ms: 45 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.post, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.folded, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.halfOpen, ms: 55 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.almostOpen, ms: 30 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.open, ms: 35 },
];

/** Played from last to first, one per opening frame: the hand swings out a little, then snaps back faster and faster. */
const CLOSING_FRAMES: SignFrame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 0, ms: 50 },
  { pose: SQUASH, arm: 0, ms: 40 },
  { pose: SQUASH, arm: 11, sign: SIGN.leaningPost, ms: 20 },
  { pose: STRETCH, arm: ARM_LENGTH - 2, sign: SIGN.leaningFolded, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH + 1, sign: SIGN.halfOpen, ms: 90 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.almostOpen, ms: 30 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.open, ms: 35 },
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
