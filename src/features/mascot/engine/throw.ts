import { BALL_FLAT, BALL_TALL } from "@/features/mascot/engine/poses";
import type { Bounds, Point, Pose } from "@/features/mascot/engine/types";

/** Where the pointer was and when, in milliseconds. */
export interface PointerSample extends Point {
  at: number;
}

/** A mascot flying on its own, in screen pixels and seconds. */
export interface Throw {
  /** Offset before it is snapped to the sprite grid. */
  place: Point;
  velocity: Point;
  bounds: Bounds;
  /** Shape after hitting an edge, until it springs back. */
  impact: { pose: Pose; leftMs: number } | null;
}

/** The swing is measured over this last part of the pointer's way. */
const SWING_MS = 80;
/** Shortest time to measure a speed over: one frame. */
const MIN_SWING_MS = 16;

/** A slower release just lets the mascot go. */
const MIN_THROW_SPEED = 500;
const MAX_THROW_SPEED = 9000;
/** A swing this fast throws at its own speed; a slower one throws weaker, a faster one harder. */
const EVEN_SWING_SPEED = 1000;
/** How much the strength of the swing counts; 0 throws at the speed of the swing. */
const SWING_POWER = 0.5;
/** A mascot rolling slower than this stops. */
const END_SPEED = 250;
/** A weaker bounce off the floor turns into rolling. */
const MIN_BOUNCE_SPEED = 250;

/** Screen pixels per second squared. */
const GRAVITY = 3000;

/** Share of the speed lost per second in the air and on the floor, as an exponent. */
const AIR_DRAG = 0.8;
const ROLL_DRAG = 3;
/** Share of the speed kept after hitting an edge. */
const BOUNCE = 0.65;

const IMPACT_MS = 80;

/** Longest step of the flight, for example after a hidden tab. */
const MAX_STEP_MS = 50;

/** Drops the samples too old to be a part of the swing. */
export function getSwing(samples: PointerSample[], now: number): PointerSample[] {
  return samples.filter(({ at }) => now - at <= SWING_MS);
}

/** Speed of the pointer at the end of its way, in screen pixels per second; none after a pause. */
export function getSwingVelocity(samples: PointerSample[], now: number): Point {
  const swing = getSwing(samples, now);
  if (swing.length < 2) return { x: 0, y: 0 };

  const first = swing[0];
  const last = swing[swing.length - 1];
  const seconds = Math.max(now - first.at, MIN_SWING_MS) / 1000;

  return { x: (last.x - first.x) / seconds, y: (last.y - first.y) / seconds };
}

/** The flight after a release; null when the swing was too weak. */
export function startThrow(place: Point, velocity: Point, bounds: Bounds): Throw | null {
  const speed = Math.hypot(velocity.x, velocity.y);
  if (speed < MIN_THROW_SPEED) return null;

  const share = Math.min((speed / EVEN_SWING_SPEED) ** SWING_POWER, MAX_THROW_SPEED / speed);

  return { place, velocity: { x: velocity.x * share, y: velocity.y * share }, bounds, impact: null };
}

function flyAlong(place: number, velocity: number, min: number, max: number, seconds: number) {
  const next = place + velocity * seconds;
  const hit = (next < min && velocity < 0) || (next > max && velocity > 0);

  return { place: Math.min(Math.max(next, min), max), velocity: hit ? -velocity * BOUNCE : velocity, hit };
}

/** Moves the thrown mascot: it falls, bounces off the edges and rolls on the floor; null once it stops there. */
export function flyOn({ place, velocity, bounds, impact }: Throw, elapsedMs: number): Throw | null {
  const seconds = Math.min(elapsedMs, MAX_STEP_MS) / 1000;
  const rolling = place.y === bounds.maxY && velocity.y === 0;
  const kept = Math.exp(-(rolling ? ROLL_DRAG : AIR_DRAG) * seconds);
  const x = flyAlong(place.x, velocity.x * kept, bounds.minX, bounds.maxX, seconds);
  const y = flyAlong(place.y, velocity.y * kept + GRAVITY * seconds, bounds.minY, bounds.maxY, seconds);

  const grounded = y.hit && y.velocity < 0 && y.velocity > -MIN_BOUNCE_SPEED;
  if (grounded && Math.abs(x.velocity) < END_SPEED) return null;

  const next = {
    place: { x: x.place, y: y.place },
    velocity: { x: x.velocity, y: grounded ? 0 : y.velocity },
    bounds,
  };
  if (x.hit || (y.hit && !grounded)) return { ...next, impact: { pose: x.hit ? BALL_TALL : BALL_FLAT, leftMs: IMPACT_MS } };

  const leftMs = (impact?.leftMs ?? 0) - elapsedMs;

  return { ...next, impact: impact && leftMs > 0 ? { ...impact, leftMs } : null };
}
