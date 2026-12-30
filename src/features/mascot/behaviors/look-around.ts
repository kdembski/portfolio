import { IDLE, LOOK_LEFT, LOOK_RIGHT } from "@/features/mascot/engine/poses";
import type { Behavior } from "@/features/mascot/engine/types";

export const lookAround: Behavior = {
  name: "look-around",
  priority: 1,
  trigger: { type: "idle", weight: 1, cooldownMs: 15_000 },
  enter: [],
  loop: [
    { pose: LOOK_LEFT, ms: 700 },
    { pose: IDLE, ms: 250 },
    { pose: LOOK_RIGHT, ms: 700 },
  ],
  exit: [{ pose: IDLE, ms: 100 }],
};
