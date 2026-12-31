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

/** The swing is at most this last part of the pointer's way; its speed is measured at its very end. */
const SWING_MS = 400;
const SPEED_MS = 80;
/** Shortest time to measure a speed over: one frame. */
const MIN_SPEED_MS = 16;

/** Going back further than this starts a new swing. */
const TURN_PX = 10;
/** A swing this long throws at its own speed; a shorter one throws weaker, a longer one harder. */
const EVEN_SWING_PX = 200;
/** How much the length of the swing counts; 0 ignores it. */
const LENGTH_POWER = 0.6;

/** A slower release just lets the mascot go. */
const MIN_THROW_SPEED = 500;
const MAX_THROW_SPEED = 9000;
/** A swing this fast throws at its own speed; a slower one throws weaker, a faster one harder. */
const EVEN_SWING_SPEED = 1000;
/** How much the strength of the swing counts; 0 throws at the speed of the swing. */
const SWING_POWER = 0.2;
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

/** How far the pointer went in the given direction, a unit vector, since it last turned back. */
function getSwingLength(swing: PointerSample[], direction: Point) {
  const last = swing[swing.length - 1];
  let length = 0;

  for (const { x, y } of swing.toReversed()) {
    const reach = (last.x - x) * direction.x + (last.y - y) * direction.y;
    if (reach < length - TURN_PX) break;

    length = Math.max(length, reach);
  }

  return length;
}

/** Speed of the pointer at the end of its way, more after a long swing, in screen pixels per second; none after a pause. */
export function getSwingVelocity(samples: PointerSample[], now: number): Point {
  const swing = getSwing(samples, now);
  const end = swing.filter(({ at }) => now - at <= SPEED_MS);
  if (end.length < 2) return { x: 0, y: 0 };

  const first = end[0];
  const last = end[end.length - 1];
  const way = { x: last.x - first.x, y: last.y - first.y };
  const distance = Math.hypot(way.x, way.y);
  if (distance === 0) return way;

  const length = getSwingLength(swing, { x: way.x / distance, y: way.y / distance });
  const seconds = Math.max(now - first.at, MIN_SPEED_MS) / 1000;
  const gain = (length / EVEN_SWING_PX) ** LENGTH_POWER / seconds;

  return { x: way.x * gain, y: way.y * gain };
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
