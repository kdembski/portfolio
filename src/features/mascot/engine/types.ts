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
  /** A phone-sized window, below the `sm` breakpoint. */
  narrow: boolean;
}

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
  /** How deep the sign sits below its held place, in sprite pixels; the hand on it goes down as much. */
  drop?: number;
  ms: number;
}

export interface DogView {
  /** Column of dog.svg. */
  column: number;
  /** Distance to the right of its place at the mascot's side, in sprite pixels. */
  at: number;
}

export interface BodyFrame {
  pose: Pose;
  /** Column of laptop.svg. No laptop: it is behind the mascot's back. */
  laptop?: number;
  /** No dog: it is out of the window. */
  dog?: DogView;
  /** How far along the way back to the corner the mascot is, from 0 to 1. */
  homeward?: number;
  ms: number;
}

export type Trigger =
  /** A routine, picked at random when nothing else runs. With a path: only on that page and its subpages, and also right on arrival. */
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

export interface PortalView {
  /** The mascot is thrown into the left one and jumps out of the right one. */
  side: "left" | "right";
  /** 0 is the top of the window, 1 the bottom. */
  height: number;
  /** Closed: it shrinks out of sight. */
  open: boolean;
}

/** What to draw right now. */
export interface View {
  pose: Pose;
  offset: Point;
  arm: number;
  /** `at` is the distance from the body, `drop` how deep it sits; both in sprite pixels. */
  sign: { column: number; at: number; drop: number } | null;
  /** Column of laptop.svg. */
  laptop: number | null;
  dog: DogView | null;
  portals: PortalView[];
  /** In the visitor's hand. */
  held: boolean;
}
