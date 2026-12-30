/** In screen pixels; an offset is measured from the mascot's corner. */
export interface Point {
  x: number;
  y: number;
}

/** Offsets that keep the mascot inside the window. */
export interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export interface Pose {
  /** Column of mascot.svg. */
  column: number;
  /** How far the face sits from its idle place, in sprite pixels. */
  faceX: number;
  faceY: number;
  /** In the air: the column has only the face, the body is drawn on its own and swings. */
  looseLegs?: true;
}

export interface SignFrame {
  pose: Pose;
  /** Arm length in sprite pixels, measured from inside the body; the first 9 stay hidden behind it. */
  arm: number;
  /** Column of sign.svg. No sign: the hand is empty. */
  sign?: number;
  /** Distance of the sign from the body when the hand does not hold it, in sprite pixels. */
  at?: number;
  /** How deep the sign sits below its held place, in sprite pixels; the hand on it goes down as much. */
  drop?: number;
  ms: number;
}

export interface BodyFrame {
  pose: Pose;
  /** How far along the way back to the corner the mascot is, from 0 to 1. */
  homeward?: number;
  ms: number;
}

export type Trigger =
  /** A routine, picked at random when nothing else runs. With a path: only on that page, and also right on arrival. */
  | { type: "idle"; weight: number; cooldownMs: number; path?: string }
  | { type: "event"; name: string };

export interface Behavior {
  name: string;
  /** The higher one wins; an equal one does not interrupt. */
  priority: number;
  trigger: Trigger;
  /** Starts at once, without waiting for the sign or for another behavior's exit. */
  immediate?: true;
  enter: BodyFrame[];
  loop: BodyFrame[];
  exit: BodyFrame[];
  /** Event that ends the loop. Without it the loop plays once. */
  until?: string;
}

/** What to draw right now. */
export interface View {
  pose: Pose;
  offset: Point;
  /** How far the feet are from hanging straight down, in sprite pixels. Null: the whole body is part of the pose. */
  legs: Point | null;
  arm: number;
  /** `at` is the distance from the body, `drop` how deep it sits; both in sprite pixels. */
  sign: { column: number; at: number; drop: number } | null;
}
