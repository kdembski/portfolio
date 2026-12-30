import { DANGLE_LEFT, DANGLE_RIGHT, SQUASH, STRETCH } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";

const FLIGHT_FRAMES = 16;

const flight: BodyFrame[] = Array.from({ length: FLIGHT_FRAMES }, (_, index) => {
  return { pose: STRETCH, homeward: (index + 1) / FLIGHT_FRAMES, ms: 25 };
});

export const drag: Behavior = {
  name: "drag",
  priority: 100,
  trigger: { type: "event", name: "grab" },
  immediate: true,
  enter: [{ pose: STRETCH, ms: 80 }],
  loop: [
    { pose: DANGLE_LEFT, ms: 200 },
    { pose: DANGLE_RIGHT, ms: 200 },
  ],
  until: "release",
  exit: [...flight, { pose: SQUASH, homeward: 1, ms: 90 }],
};
