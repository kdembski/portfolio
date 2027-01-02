import { IDLE, LOOK_LEFT, SQUASH, WORK } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";
import { LAPTOP } from "@/features/mascot/laptop/frames";

/** Key presses, the hands in turns. */
function type(...presses: number[]): BodyFrame[] {
  return presses.map((ms, index) => ({ pose: WORK, laptop: index % 2 ? LAPTOP.typeNear : LAPTOP.typeFar, ms }));
}

function read(ms: number): BodyFrame {
  return { pose: WORK, laptop: LAPTOP.facing, ms };
}

/** Work on the pages of the projects: the laptop comes from behind the back, stands at the side and goes back after some typing. */
export const work: Behavior = {
  name: "work",
  priority: 2,
  trigger: { type: "idle", weight: 6, cooldownMs: 20_000, path: "/projects" },
  enter: [
    { pose: IDLE, ms: 800 },
    { pose: SQUASH, ms: 90 },
    { pose: LOOK_LEFT, laptop: LAPTOP.halfOut, ms: 80 },
    { pose: LOOK_LEFT, laptop: LAPTOP.out, ms: 260 },
    { pose: SQUASH, laptop: LAPTOP.down, ms: 200 },
    { pose: LOOK_LEFT, laptop: LAPTOP.ajar, ms: 110 },
    { pose: LOOK_LEFT, laptop: LAPTOP.open, ms: 450 },
    { pose: LOOK_LEFT, laptop: LAPTOP.turning, ms: 130 },
  ],
  loop: [
    read(500),
    ...type(120, 100, 130, 90, 110, 140, 100, 120),
    read(600),
    ...type(100, 120, 90, 110, 100, 130, 90, 120, 110, 100, 140, 90),
    read(900),
    ...type(130, 100, 110, 90, 120, 100),
    read(350),
    ...type(90, 110, 100, 120, 90, 100, 130, 110, 90, 260),
    read(700),
  ],
  exit: [
    { pose: LOOK_LEFT, laptop: LAPTOP.turning, ms: 130 },
    { pose: LOOK_LEFT, laptop: LAPTOP.open, ms: 200 },
    { pose: LOOK_LEFT, laptop: LAPTOP.ajar, ms: 90 },
    { pose: SQUASH, laptop: LAPTOP.down, ms: 160 },
    { pose: LOOK_LEFT, laptop: LAPTOP.out, ms: 160 },
    { pose: LOOK_LEFT, laptop: LAPTOP.halfOut, ms: 70 },
    { pose: SQUASH, ms: 90 },
    { pose: IDLE, ms: 100 },
  ],
};
