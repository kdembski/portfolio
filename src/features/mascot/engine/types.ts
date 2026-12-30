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
  /** Distance of the sign from the body when the hand does not hold it, in sprite pixels. */
  at?: number;
  /** How deep the sign sits below its held place, in sprite pixels. */
  drop?: number;
  ms: number;
}

export interface BodyFrame {
  pose: Pose;
  ms: number;
}

export type Trigger =
  /** A routine, picked at random when nothing else runs. */
  | { type: "idle"; weight: number; cooldownMs: number }
  | { type: "event"; name: string };

export interface Behavior {
  name: string;
  /** The higher one wins; an equal one does not interrupt. */
  priority: number;
  trigger: Trigger;
  enter: BodyFrame[];
  loop: BodyFrame[];
  exit: BodyFrame[];
  /** Event that ends the loop. Without it the loop plays once. */
  until?: string;
}

/** What to draw right now. */
export interface View {
  pose: Pose;
  arm: number;
  /** `at` is the distance from the body, `drop` how deep it sits; both in sprite pixels. */
  sign: { column: number; at: number; drop: number } | null;
}
