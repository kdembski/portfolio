export interface Pose {
  /** Column of mascot.svg. */
  column: number;
  /** How far the face sits from its idle place, in sprite pixels. */
  faceX: number;
  faceY: number;
}

export interface SignFrame {
  pose: Pose;
  /** Arm length in sprite pixels, measured from inside the body; the first 9 stay hidden behind it. */
  arm: number;
  /** Column of sign.svg. No sign: the hand is empty. */
  sign?: number;
  ms: number;
}

/** What to draw right now. */
export interface View {
  pose: Pose;
  arm: number;
  /** `at` is the distance from the body, in sprite pixels like the arm. */
  sign: { column: number; at: number } | null;
}
