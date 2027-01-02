import { IDLE, LOOK_RIGHT, SQUASH, WORK } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";
import { LAPTOP } from "@/features/mascot/laptop/frames";

const PRESS_MS = 70;
const PASS_MS = 30;

const [farLeft, farMiddle, farRight] = LAPTOP.typeFar;
const [nearLeft, nearMiddle, nearRight] = LAPTOP.typeNear;

/** Columns of the key presses: the arms in turns, never the same key twice in a row. */
const PRESSES = [farRight, nearLeft, farLeft, nearRight, farRight, nearMiddle, farMiddle, nearLeft];

/** Between two presses one arm passes under the other. */
function type(count: number): BodyFrame[] {
  return Array.from({ length: count }, (_, index) => PRESSES[index % PRESSES.length]).flatMap((laptop) => [
    { pose: WORK, laptop, ms: PRESS_MS },
    { pose: WORK, laptop: LAPTOP.armsPass, ms: PASS_MS },
  ]);
}

function read(ms: number): BodyFrame {
  return { pose: WORK, laptop: LAPTOP.open, ms };
}

/** Work on the pages of the projects: the laptop comes from behind the back, stands at the side and goes back after some typing. */
export const work: Behavior = {
  name: "work",
  priority: 2,
  trigger: { type: "idle", weight: 6, cooldownMs: 20_000, path: "/projects" },
  enter: [
    { pose: IDLE, ms: 800 },
    { pose: SQUASH, ms: 90 },
    { pose: LOOK_RIGHT, laptop: LAPTOP.halfOut, ms: 80 },
    { pose: LOOK_RIGHT, laptop: LAPTOP.out, ms: 260 },
    { pose: SQUASH, laptop: LAPTOP.down, ms: 200 },
    { pose: LOOK_RIGHT, laptop: LAPTOP.ajar, ms: 110 },
    { pose: LOOK_RIGHT, laptop: LAPTOP.upright, ms: 90 },
  ],
  loop: [
    read(500),
    ...type(12),
    read(600),
    ...type(18),
    read(900),
    ...type(10),
    read(350),
    ...type(16),
    read(700),
  ],
  exit: [
    { pose: LOOK_RIGHT, laptop: LAPTOP.upright, ms: 90 },
    { pose: LOOK_RIGHT, laptop: LAPTOP.ajar, ms: 90 },
    { pose: SQUASH, laptop: LAPTOP.down, ms: 160 },
    { pose: LOOK_RIGHT, laptop: LAPTOP.out, ms: 160 },
    { pose: LOOK_RIGHT, laptop: LAPTOP.halfOut, ms: 70 },
    { pose: SQUASH, ms: 90 },
    { pose: IDLE, ms: 100 },
  ],
};
