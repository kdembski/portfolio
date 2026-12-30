import { IDLE, SQUASH, STRETCH } from "@/features/mascot/engine/poses";
import type { SignFrame } from "@/features/mascot/engine/types";

/** Columns of sign.svg: the sign opening like an umbrella, then the steps that trail behind the hand on its way back. */
const SIGN = { shortPost: 0, post: 1, folded: 2, halfOpen: 3, open: 4, leaningFolded: 5, leaningPost: 6 };

/** Arm length with the hand fully out, in sprite pixels. */
export const ARM_LENGTH = 14;

/** Steps where the sign can rest; the ones between are played on the way. */
export const AWAY = 0;
export const HELD = 6;
export const PLANTED = 11;

/** The body crouches and springs up while the arm reaches out and the sign opens: slow start, fast middle, short hold. */
const OPENING_FRAMES: SignFrame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 11, ms: 90 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.shortPost, ms: 45 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.post, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH, lift: 1, sign: SIGN.folded, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH, lift: 2, sign: SIGN.halfOpen, ms: 55 },
  { pose: IDLE, arm: ARM_LENGTH, lift: 3, sign: SIGN.open, ms: 35 },
];

/** Played from last to first, one per opening frame: the hand swings out a little, then snaps back faster and faster. */
const CLOSING_FRAMES: SignFrame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 0, ms: 50 },
  { pose: SQUASH, arm: 0, ms: 40 },
  { pose: SQUASH, arm: 11, sign: SIGN.leaningPost, ms: 30 },
  { pose: STRETCH, arm: ARM_LENGTH, lift: 1, sign: SIGN.leaningFolded, ms: 35 },
  { pose: STRETCH, arm: ARM_LENGTH + 1, lift: 2, sign: SIGN.halfOpen, ms: 70 },
  { pose: IDLE, arm: ARM_LENGTH, lift: 3, sign: SIGN.open, ms: 35 },
];

/** Steps after HELD: the hand pushes the post down into the ground, then the arm pulls back. Played backwards to take the sign. */
const PLANTING_FRAMES: SignFrame[] = [
  { pose: IDLE, arm: ARM_LENGTH, lift: 2, sign: SIGN.open, drop: 1, ms: 45 },
  { pose: SQUASH, arm: ARM_LENGTH, lift: 1, sign: SIGN.open, drop: 2, ms: 45 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.open, drop: 3, ms: 60 },
  { pose: IDLE, arm: 11, sign: SIGN.open, at: ARM_LENGTH, drop: 3, ms: 40 },
  { pose: IDLE, arm: 0, sign: SIGN.open, at: ARM_LENGTH, drop: 3, ms: 20 },
];

export function getSignFrame(step: number, target: number): SignFrame {
  if (step > HELD) return PLANTING_FRAMES[step - HELD - 1];

  return target === AWAY ? CLOSING_FRAMES[step] : OPENING_FRAMES[step];
}
