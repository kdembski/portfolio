import { SPRITE_PX } from "@/features/mascot/engine/poses";
import type { Point } from "@/features/mascot/engine/types";

/** Feet of the mascot in the air: how far they are from hanging straight down, in sprite pixels. */
export interface Legs {
  x: number;
  y: number;
  /** Speed of the feet, in sprite pixels per second. */
  speed: Point;
  /** Speed of the body evened out over a few frames, in sprite pixels per second. */
  wind: Point;
  /** Offset of the mascot at the last swing. */
  at: Point;
}

const ZERO: Point = { x: 0, y: 0 };

export const LEGS_AT_REST: Legs = { x: 0, y: 0, speed: ZERO, wind: ZERO, at: ZERO };

/** Pull back to the middle and damping: about two swings per second that fade after a few. */
const PULL = 180;
const DAMPING = 5;

/** How far the feet trail per unit of the body's speed. */
const TRAIL = 1 / 60;

/** Pointer moves come in uneven steps; their speed is evened out over about this time. */
const SMOOTHING_MS = 50;

const X_RANGE = { min: -4, max: 4 };
/** Shorter legs than this would come off the body when they swing sideways. */
const Y_RANGE = { min: -1, max: 2 };

/** Longest step the simulation stays stable with, for example after a hidden tab. */
const MAX_STEP_MS = 50;

/** Below this distance and speed the feet hang still. */
const STILL = 0.05;

function clamp(value: number, { min, max }: { min: number; max: number }) {
  return Math.min(Math.max(value, min), max);
}

function swing(place: number, speed: number, wind: number, range: { min: number; max: number }, seconds: number) {
  const target = clamp(-wind * TRAIL, range);
  const nextSpeed = speed + (PULL * (target - place) - DAMPING * speed) * seconds;
  const next = clamp(place + nextSpeed * seconds, range);

  if (Math.abs(wind) < 1 && Math.abs(next) < STILL && Math.abs(nextSpeed) < STILL * 10) return { place: 0, speed: 0 };

  const stopped = next === range.min || next === range.max;

  return { place: next, speed: stopped ? 0 : nextSpeed };
}

/** A damped pendulum in the wind of the movement: the feet trail behind the body, then swing past the middle. */
export function swingLegs(legs: Legs, offset: Point, elapsedMs: number): Legs {
  const resting = legs.x === 0 && legs.y === 0 && legs.speed.x === 0 && legs.speed.y === 0;
  const calm = Math.abs(legs.wind.x) < 1 && Math.abs(legs.wind.y) < 1;
  const moved = offset.x !== legs.at.x || offset.y !== legs.at.y;
  if (elapsedMs <= 0 || (resting && calm && !moved)) return legs;

  const stepMs = Math.min(elapsedMs, MAX_STEP_MS);
  const seconds = stepMs / 1000;
  const share = 1 - Math.exp(-stepMs / SMOOTHING_MS);
  const wind = {
    x: legs.wind.x + ((offset.x - legs.at.x) / SPRITE_PX / seconds - legs.wind.x) * share,
    y: legs.wind.y + ((offset.y - legs.at.y) / SPRITE_PX / seconds - legs.wind.y) * share,
  };

  const x = swing(legs.x, legs.speed.x, wind.x, X_RANGE, seconds);
  const y = swing(legs.y, legs.speed.y, wind.y, Y_RANGE, seconds);

  return { x: x.place, y: y.place, speed: { x: x.speed, y: y.speed }, wind, at: offset };
}
