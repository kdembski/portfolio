import type { Pose } from "@/features/mascot/engine/types";

/** Screen pixels per sprite pixel; all movement stays on this grid. */
export const SPRITE_PX = 3;

/** Poses in mascot.svg, left to right. */
export const IDLE: Pose = { column: 0, faceX: 0, faceY: 0 };
export const SQUASH: Pose = { column: 1, faceX: 0, faceY: 2 };
export const STRETCH: Pose = { column: 2, faceX: 0, faceY: -2 };
export const LOOK_LEFT: Pose = { column: 3, faceX: -1, faceY: 0 };
export const LOOK_RIGHT: Pose = { column: 4, faceX: 1, faceY: 0 };
export const HANG: Pose = { column: 5, faceX: 0, faceY: -2 };
export const FLY: Pose = { column: 6, faceX: 0, faceY: -2 };
export const CALL_LISTEN: Pose = { column: 7, faceX: -2, faceY: 0 };
export const CALL_TALK: Pose = { column: 8, faceX: -2, faceY: 0 };
export const CALL_NOD: Pose = { column: 9, faceX: -2, faceY: 1 };
/** On the way to the ball: stretched up with the legs almost in, then wobbling into shape. */
export const TUCK: Pose = { column: 10, faceX: 0, faceY: -3 };
export const BALL_FLAT: Pose = { column: 11, faceX: 0, faceY: 0 };
export const BALL_TALL: Pose = { column: 12, faceX: 0, faceY: -3 };
export const UNTUCK: Pose = { column: 13, faceX: 0, faceY: -3 };
/** Eyes on the laptop at its side. */
export const WORK: Pose = { column: 14, faceX: -2, faceY: 1 };
