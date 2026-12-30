import { CALL_LISTEN, CALL_NOD, CALL_TALK, IDLE, SQUASH } from "@/features/mascot/engine/poses";
import type { Behavior } from "@/features/mascot/engine/types";

/** A phone call on the contact page: waits for an answer, then talks, listens and nods in turns. */
export const call: Behavior = {
  name: "call",
  priority: 2,
  trigger: { type: "idle", weight: 3, cooldownMs: 15_000, path: "/contact" },
  enter: [
    { pose: IDLE, ms: 800 },
    { pose: SQUASH, ms: 90 },
  ],
  loop: [
    { pose: CALL_LISTEN, ms: 1100 },
    { pose: CALL_TALK, ms: 160 },
    { pose: CALL_LISTEN, ms: 90 },
    { pose: CALL_TALK, ms: 240 },
    { pose: CALL_LISTEN, ms: 110 },
    { pose: CALL_TALK, ms: 150 },
    { pose: CALL_LISTEN, ms: 750 },
    { pose: CALL_NOD, ms: 150 },
    { pose: CALL_LISTEN, ms: 120 },
    { pose: CALL_NOD, ms: 150 },
    { pose: CALL_LISTEN, ms: 450 },
    { pose: CALL_TALK, ms: 130 },
    { pose: CALL_LISTEN, ms: 80 },
    { pose: CALL_TALK, ms: 280 },
    { pose: CALL_LISTEN, ms: 500 },
  ],
  exit: [
    { pose: SQUASH, ms: 90 },
    { pose: IDLE, ms: 100 },
  ],
};
