import type { Pose } from "@/features/mascot/engine/types";

/** Poses in mascot.svg, left to right. */
export const IDLE: Pose = { column: 0, faceX: 0, faceY: 0 };
export const SQUASH: Pose = { column: 1, faceX: 0, faceY: 2 };
export const STRETCH: Pose = { column: 2, faceX: 0, faceY: -2 };
