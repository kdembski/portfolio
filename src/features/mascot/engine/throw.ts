import { BALL_FLAT, BALL_TALL } from "@/features/mascot/engine/poses";
import type { Bounds, Point, Pose } from "@/features/mascot/engine/types";
import { fitsPortal } from "@/features/mascot/portal/height";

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
  /** Vertical offset that leads into the portal in the left edge; null: there is no portal. */
  portalY: number | null;
  /** In the portal, on the way out of the window. */
  scored: boolean;
  /** Shape after hitting an edge, until it springs back. */
  impact: { pose: Pose; leftMs: number } | null;
}

/** The swing is at most this last part of the pointer's way; its speed is measured at its very end. */
const SWING_MS = 400;
const SPEED_MS = 50;
/** Shortest time to measure a speed over: one frame. */
const MIN_SPEED_MS = 16;

/** Going back further than this starts a new swing. */
const TURN_PX = 10;
/** A swing this long throws at its own speed; a shorter one throws weaker, a longer one harder. */
const EVEN_SWING_PX = 300;
/** How much the length of the swing counts; 0 ignores it. */
const LENGTH_POWER = 0.2;

/** A slower release on the floor just lets the mascot go; in the air it falls at any speed. */
const MIN_THROW_SPEED = 500;
/** Share of the swing's speed that the throw gets. */
const THROW_SHARE = 0.6;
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

/** Way through the portal until the mascot is out of sight, and the least speed there. */
export const PORTAL_DEPTH_PX = 60;
const MIN_PORTAL_SPEED = 350;
/** The portal pulls in a mascot let go in the air this close to the left edge, unless it is thrown. */
const PULL_PX = 90;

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

/** Whether the portal pulls in a mascot released at this place. */
function isPulledIn(place: Point, velocity: Point, bounds: Bounds, portalY: number | null) {
  if (portalY === null || Math.hypot(velocity.x, velocity.y) >= MIN_THROW_SPEED) return false;

  return place.x - bounds.minX <= PULL_PX && fitsPortal(place.y, portalY);
}

/** The flight after a release; null on the floor when the swing was too weak. */
export function startThrow(place: Point, velocity: Point, bounds: Bounds, portalY: number | null = null): Throw | null {
  const speed = Math.hypot(velocity.x, velocity.y);
  if (place.y >= bounds.maxY && speed < MIN_THROW_SPEED) return null;

  return { place, velocity: { x: velocity.x * THROW_SHARE, y: velocity.y * THROW_SHARE }, bounds, portalY, scored: isPulledIn(place, velocity, bounds, portalY), impact: null };
}

function flyAlong(place: number, velocity: number, min: number, max: number, seconds: number) {
  const next = place + velocity * seconds;
  const hit = (next < min && velocity < 0) || (next > max && velocity > 0);

  return { place: Math.min(Math.max(next, min), max), velocity: hit ? -velocity * BOUNCE : velocity, hit };
}

/** Whether the mascot reaches the left edge at the height of the portal in this step. */
function hitsPortal({ place, bounds, portalY }: Throw, stepX: number, stepY: number) {
  if (portalY === null || stepX >= 0 || place.x + stepX >= bounds.minX) return false;

  return fitsPortal(place.y + stepY * ((bounds.minX - place.x) / stepX), portalY);
}

/** Carries the mascot through the portal, drawn to its middle; null once it is out of sight. */
function passPortal(thrown: Throw, seconds: number): Throw | null {
  const { place, velocity, bounds, portalY } = thrown;
  const step = Math.min(velocity.x, -MIN_PORTAL_SPEED) * seconds;
  const x = place.x + step;
  const left = bounds.minX - PORTAL_DEPTH_PX - place.x;
  const y = place.y + ((portalY ?? place.y) - place.y) * Math.min(1, (2 * step) / left);

  return x > bounds.minX - PORTAL_DEPTH_PX ? { ...thrown, place: { x, y } } : null;
}

/** Moves the thrown mascot: it falls, bounces off the edges and rolls on the floor; null once it stops there or is through the portal. */
export function flyOn(thrown: Throw, elapsedMs: number): Throw | null {
  const { place, velocity, bounds, impact } = thrown;
  const seconds = Math.min(elapsedMs, MAX_STEP_MS) / 1000;
  if (thrown.scored) return passPortal(thrown, seconds);

  const rolling = place.y === bounds.maxY && velocity.y === 0;
  const kept = Math.exp(-(rolling ? ROLL_DRAG : AIR_DRAG) * seconds);
  const x = flyAlong(place.x, velocity.x * kept, bounds.minX, bounds.maxX, seconds);
  const y = flyAlong(place.y, velocity.y * kept + GRAVITY * seconds, bounds.minY, bounds.maxY, seconds);

  if (hitsPortal(thrown, velocity.x * kept * seconds, y.place - place.y)) {
    return { ...thrown, place: { x: bounds.minX, y: y.place }, scored: true, impact: { pose: BALL_FLAT, leftMs: IMPACT_MS } };
  }

  const grounded = y.hit && y.velocity < 0 && y.velocity > -MIN_BOUNCE_SPEED;
  if (grounded && Math.abs(x.velocity) < END_SPEED) return null;

  const next = {
    ...thrown,
    place: { x: x.place, y: y.place },
    velocity: { x: x.velocity, y: grounded ? 0 : y.velocity },
  };
  if (x.hit || (y.hit && !grounded)) return { ...next, impact: { pose: x.hit ? BALL_TALL : BALL_FLAT, leftMs: IMPACT_MS } };

  const leftMs = (impact?.leftMs ?? 0) - elapsedMs;

  return { ...next, impact: impact && leftMs > 0 ? { ...impact, leftMs } : null };
}
