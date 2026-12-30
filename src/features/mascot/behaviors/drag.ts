import { FLY, HANG, SQUASH } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";

const FLIGHT_FRAMES = 16;

const flight: BodyFrame[] = Array.from({ length: FLIGHT_FRAMES }, (_, index) => {
  return { pose: FLY, homeward: (index + 1) / FLIGHT_FRAMES, ms: 25 };
});

export const drag: Behavior = {
  name: "drag",
  priority: 100,
  trigger: { type: "event", name: "grab" },
  immediate: true,
  enter: [],
  loop: [{ pose: HANG, ms: 200 }],
  until: "release",
  exit: [...flight, { pose: SQUASH, homeward: 1, ms: 90 }],
};
