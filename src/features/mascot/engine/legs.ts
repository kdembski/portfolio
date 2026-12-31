import { SPRITE_PX } from "@/features/mascot/engine/poses";

/** Legs of the mascot in the air: one stiff block that dangles sideways, in sprite pixels. */
export interface Legs {
  /** Distance from their place under the body. */
  x: number;
  /** Speed of the legs, per second. */
  speed: number;
  /** Speed of the body evened out over a few frames, per second. */
  wind: number;
  /** Horizontal offset of the mascot at the last swing, in screen pixels. */
  at: number;
}

export const LEGS_AT_REST: Legs = { x: 0, speed: 0, wind: 0, at: 0 };

/** Pull back to the middle and damping: about two swings per second that fade after a few. */
const PULL = 180;
const DAMPING = 5;

/** How far the legs trail per unit of the body's speed. */
const TRAIL = 1 / 60;

/** Pointer moves come in uneven steps; their speed is evened out over about this time. */
const SMOOTHING_MS = 50;

/** Further than this the legs would come off the body. */
const MAX_X = 2;

/** Longest step the simulation stays stable with, for example after a hidden tab. */
const MAX_STEP_MS = 50;

/** Below this distance and speed the legs hang still. */
const STILL = 0.05;

function clamp(x: number) {
  return Math.min(Math.max(x, -MAX_X), MAX_X);
}

/** A damped pendulum in the wind of the movement: the legs trail behind the body, then swing past the middle. */
export function swingLegs(legs: Legs, at: number, elapsedMs: number): Legs {
  const calm = legs.x === 0 && legs.speed === 0 && Math.abs(legs.wind) < 1;
  if (elapsedMs <= 0 || (calm && at === legs.at)) return legs;

  const stepMs = Math.min(elapsedMs, MAX_STEP_MS);
  const seconds = stepMs / 1000;
  const share = 1 - Math.exp(-stepMs / SMOOTHING_MS);
  const wind = legs.wind + ((at - legs.at) / SPRITE_PX / seconds - legs.wind) * share;

  const speed = legs.speed + (PULL * (clamp(-wind * TRAIL) - legs.x) - DAMPING * legs.speed) * seconds;
  const x = clamp(legs.x + speed * seconds);

  if (Math.abs(wind) < 1 && Math.abs(x) < STILL && Math.abs(speed) < STILL * 10) return { x: 0, speed: 0, wind, at };

  return { x, speed: Math.abs(x) === MAX_X ? 0 : speed, wind, at };
}
