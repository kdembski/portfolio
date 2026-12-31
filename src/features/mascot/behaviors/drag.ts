import { FLY, FLY_TUCK_DEEP, FLY_TUCK_HALF, HANG, SQUASH, TUCK_DEEP, TUCK_HALF } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";

const FLIGHT_FRAMES = 16;

/** Poses of the last flight frames: the legs come out before the landing. */
const UNTUCK = [FLY_TUCK_DEEP, FLY_TUCK_DEEP, FLY_TUCK_HALF, FLY_TUCK_HALF];

const flight: BodyFrame[] = Array.from({ length: FLIGHT_FRAMES }, (_, index) => {
  return { pose: UNTUCK[index - FLIGHT_FRAMES + UNTUCK.length] ?? FLY, homeward: (index + 1) / FLIGHT_FRAMES, ms: 25 };
});

export const drag: Behavior = {
  name: "drag",
  priority: 100,
  trigger: { type: "event", name: "grab" },
  immediate: true,
  enter: [{ pose: TUCK_HALF, ms: 60 }, { pose: TUCK_DEEP, ms: 60 }],
  loop: [{ pose: HANG, ms: 200 }],
  until: "release",
  exit: [...flight, { pose: SQUASH, homeward: 1, ms: 90 }],
};
