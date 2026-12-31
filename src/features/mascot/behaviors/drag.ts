import { BALL_FLAT, BALL_TALL, FLY, HANG, SQUASH, STRETCH, TUCK, UNTUCK } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";

const FLIGHT_FRAMES = 16;

/** Poses of the last flight frames: the legs come out before the landing. */
const DESCENT = [UNTUCK, UNTUCK, STRETCH, STRETCH];

const flight: BodyFrame[] = Array.from({ length: FLIGHT_FRAMES }, (_, index) => {
  return { pose: DESCENT[index - FLIGHT_FRAMES + DESCENT.length] ?? FLY, homeward: (index + 1) / FLIGHT_FRAMES, ms: 25 };
});

export const drag: Behavior = {
  name: "drag",
  priority: 100,
  trigger: { type: "event", name: "grab" },
  immediate: true,
  enter: [
    { pose: SQUASH, ms: 40 },
    { pose: TUCK, ms: 60 },
    { pose: BALL_FLAT, ms: 70 },
    { pose: BALL_TALL, ms: 60 },
  ],
  loop: [{ pose: HANG, ms: 200 }],
  until: "release",
  exit: [...flight, { pose: SQUASH, homeward: 1, ms: 90 }, { pose: STRETCH, homeward: 1, ms: 70 }],
};
