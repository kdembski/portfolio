import assert from "node:assert/strict";
import test from "node:test";
import { flyOn, getSwingVelocity, startThrow } from "@/features/mascot/engine/throw";

const BOUNDS = { minX: -900, maxX: 60, minY: -600, maxY: 0 };
const START = { x: -300, y: -300 };

/** Flies until the end; returns the way and how long it took in frames. */
function fly(velocity: { x: number; y: number }) {
  const flight = [];
  for (let next = startThrow(START, velocity, BOUNDS); next; next = flyOn(next, 16)) flight.push(next);

  return flight;
}

/** Velocity after a swing through the given places, one per 20ms. */
function swingAlong(...places: number[]) {
  return getSwingVelocity(places.map((x, index) => ({ x, y: 0, at: index * 20 })), (places.length - 1) * 20).x;
}

test("the velocity comes from the end of the swing", () => {
  assert.equal(Math.round(swingAlong(0, 60, 120, 180, 240, 300)), 3000);
  assert.ok(swingAlong(0, 10, 20, 30, 40, 80, 120, 160, 200) > swingAlong(0, 40, 80, 120, 160, 170, 180, 190, 200));
});

test("with the same speed at the end a longer swing throws harder", () => {
  const short = swingAlong(120, 160, 200);
  const long = swingAlong(...Array.from({ length: 16 }, (_, index) => index * 40));

  assert.ok(short < 2000 && long > 2200, `${short}, ${long}`);
});

test("only the way since the last turn counts as the swing", () => {
  assert.equal(swingAlong(400, 200, 0, 40, 80, 120, 160, 200), swingAlong(0, 40, 80, 120, 160, 200));
});

test("a pause before letting go or a single move is no swing", () => {
  assert.deepEqual(getSwingVelocity([{ x: 0, y: 0, at: 0 }, { x: 90, y: 0, at: 20 }], 300), { x: 0, y: 0 });
  assert.deepEqual(getSwingVelocity([{ x: 90, y: 0, at: 20 }], 20), { x: 0, y: 0 });
});

test("a weak swing is no throw on the floor but a fall in the air, a stronger one flies longer", () => {
  assert.equal(startThrow({ ...START, y: BOUNDS.maxY }, { x: 300, y: 0 }, BOUNDS), null);
  assert.deepEqual(startThrow(START, { x: 0, y: 0 }, BOUNDS)?.velocity, { x: 0, y: 0 });
  assert.ok(fly({ x: 2500, y: 0 }).length > fly({ x: 800, y: 0 }).length);
});

test("every swing throws at the same share of its speed", () => {
  const getSpeed = (x: number) => startThrow(START, { x, y: 0 }, BOUNDS)!.velocity.x;

  assert.ok(getSpeed(600) < 600);
  assert.equal(Math.round(getSpeed(6000)), Math.round(getSpeed(600) * 10));
});

test("even the hardest throw ends soon and stays inside the bounds", () => {
  const flight = fly({ x: 60_000, y: -45_000 });

  assert.ok(flight.length < 300, `${flight.length}`);
  for (const { place } of flight) {
    assert.ok(place.x >= BOUNDS.minX && place.x <= BOUNDS.maxX && place.y >= BOUNDS.minY && place.y <= BOUNDS.maxY);
  }
});

test("a thrown mascot falls, bounces lower and lower and stops on the floor", () => {
  const flight = fly({ x: 2700, y: 0 });
  const bounces = flight.filter(({ velocity, place }) => place.y === BOUNDS.maxY && velocity.y < 0).map(({ velocity }) => -velocity.y);

  assert.ok(bounces.length >= 2, `${bounces.length}`);
  assert.deepEqual(bounces, [...bounces].sort((a, b) => b - a));
  assert.equal(flight[flight.length - 1].place.y, BOUNDS.maxY);
});

test("a throw straight up does not end at its top", () => {
  const { place, velocity } = fly({ x: 0, y: -600 }).at(-1)!;

  assert.ok(place.y > BOUNDS.maxY - 20 && velocity.y > 0, `${place.y}, ${velocity.y}`);
});

test("the portal takes the mascot at its height only, however fast it flies", () => {
  const isScored = (portalY: number, x: number) => {
    let next = startThrow(START, { x, y: 0 }, BOUNDS, portalY);
    for (let step = 0; next && !next.scored && next.velocity.x < 0; step++) next = flyOn(next, 16);

    return next?.scored ?? false;
  };

  assert.equal(isScored(START.y, -7000), true);
  assert.equal(isScored(START.y, -60_000), true);
  assert.equal(isScored(START.y + 60, -7000), true);
  assert.equal(isScored(START.y - 200, -7000), false);
});

test("the portal pulls in a mascot let go next to it", () => {
  const near = { x: BOUNDS.minX + 60, y: -300 };
  const isPulledIn = (place: { x: number; y: number }, x: number, portalY: number | null) => {
    return startThrow(place, { x, y: 0 }, BOUNDS, portalY)?.scored;
  };

  assert.equal(isPulledIn(near, 0, near.y), true);
  assert.equal(isPulledIn(near, 2000, near.y), false);
  assert.equal(isPulledIn(near, 0, near.y - 200), false);
  assert.equal(isPulledIn(near, 0, null), false);
  assert.equal(isPulledIn(START, 0, START.y), false);
  assert.equal(isPulledIn({ ...near, y: BOUNDS.maxY }, 0, BOUNDS.maxY), undefined);

  let flight = startThrow(near, { x: 0, y: 0 }, BOUNDS, near.y);
  for (let step = 0; flight && step < 60; step++) flight = flyOn(flight, 16);
  assert.equal(flight, null);
});

test("an edge turns the mascot back slower and squashes it for a moment", () => {
  const flight = fly({ x: 0, y: -4000 });
  const hit = flight.findIndex(({ impact }) => impact !== null);

  assert.ok(flight[hit].velocity.y > 0 && flight[hit].velocity.y < -flight[hit - 1].velocity.y);
  assert.equal(flight[hit].impact?.pose.column, 11);
  assert.equal(flight[hit + 6].impact, null);
});
