import { DOG } from "@/features/mascot/dog/frames";
import { IDLE, LOOK_RIGHT, SQUASH, STRETCH } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";

const STRIDE = 10;
const STRIDE_MS = 45;

/** shortcut: the run covers 1170px, so the dog pops up inside windows wider than about 3480px; add strides for those. */
const STRIDES = 39;

/** Distances from the mascot, from the nearest to the farthest. */
const WAY = Array.from({ length: STRIDES }, (_, index) => (index + 1) * STRIDE);

function run(columns: number[], way: number[]): BodyFrame[] {
  return way.map((at, index) => ({ pose: LOOK_RIGHT, dog: { column: columns[index % columns.length], at }, ms: STRIDE_MS }));
}

function beside(column: number, ms: number, pose = LOOK_RIGHT): BodyFrame {
  return { pose, dog: { column, at: 0 }, ms };
}

function repeat(columns: number[], times: number, ms: number): BodyFrame[] {
  return Array.from({ length: times }, () => columns.map((column) => beside(column, ms))).flat();
}

/** Play with the dog on the about page: it runs in from the right edge, sits down, gets stroked and runs off. */
export const play: Behavior = {
  name: "play",
  priority: 2,
  trigger: { type: "idle", weight: 6, cooldownMs: 20_000, path: "/about" },
  enter: [
    { pose: IDLE, ms: 800 },
    { pose: SQUASH, ms: 90 },
    { pose: STRETCH, ms: 110 },
    { pose: SQUASH, ms: 90 },
    ...run(DOG.run, WAY.toReversed()),
    beside(DOG.stand, 250),
    beside(DOG.sit, 350),
  ],
  loop: [
    ...repeat(DOG.wag, 5, 120),
    beside(DOG.reach, 120),
    ...repeat(DOG.stroke, 5, 220),
    beside(DOG.reach, 120),
    ...repeat(DOG.wag, 3, 110),
    beside(DOG.wag[0], 90, SQUASH),
    beside(DOG.wag[1], 110, STRETCH),
    beside(DOG.wag[0], 90, SQUASH),
    ...repeat(DOG.wag, 3, 110),
    beside(DOG.reach, 120),
    ...repeat(DOG.stroke, 4, 220),
    beside(DOG.reach, 120),
    ...repeat(DOG.wag, 3, 120),
  ],
  exit: [
    beside(DOG.turned, 200),
    ...run(DOG.runAway, WAY),
    { pose: LOOK_RIGHT, ms: 400 },
    { pose: IDLE, ms: 100 },
  ],
};
