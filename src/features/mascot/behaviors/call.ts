import { CALL_LISTEN, CALL_NOD, CALL_TALK, IDLE, SQUASH } from "@/features/mascot/engine/poses";
import type { Behavior, BodyFrame } from "@/features/mascot/engine/types";

function listen(ms: number): BodyFrame {
  return { pose: CALL_LISTEN, ms };
}

/** One open mouth per syllable, with a short break after each. */
function say(...syllables: number[]): BodyFrame[] {
  return syllables.flatMap((ms) => [{ pose: CALL_TALK, ms }, listen(90)]);
}

const nod: BodyFrame[] = [{ pose: CALL_NOD, ms: 150 }, listen(120), { pose: CALL_NOD, ms: 150 }, listen(120)];

/** A phone call on the contact page: waits for an answer, then talks, listens and nods in turns. */
export const call: Behavior = {
  name: "call",
  priority: 2,
  trigger: { type: "idle", weight: 6, cooldownMs: 10_000, path: "/contact" },
  enter: [
    { pose: IDLE, ms: 800 },
    { pose: SQUASH, ms: 90 },
  ],
  loop: [
    listen(1100),
    ...say(160, 240, 150),
    listen(900),
    ...nod,
    listen(500),
    ...say(130, 280, 180, 220),
    listen(1200),
    ...say(200),
    listen(700),
    ...nod,
    ...say(150, 150, 320, 140, 260),
    listen(1000),
    ...nod,
    ...say(140, 300),
    listen(500),
  ],
  exit: [
    { pose: SQUASH, ms: 90 },
    { pose: IDLE, ms: 100 },
  ],
};
