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

test("the velocity comes from the end of the swing", () => {
  const samples = [
    { x: 0, y: 0, at: 0 },
    { x: 500, y: 0, at: 150 },
    { x: 540, y: -20, at: 170 },
    { x: 580, y: -40, at: 190 },
  ];

  assert.deepEqual(getSwingVelocity(samples, 190), { x: 2000, y: -1000 });
});

test("a pause before letting go or a single move is no swing", () => {
  assert.deepEqual(getSwingVelocity([{ x: 0, y: 0, at: 0 }, { x: 90, y: 0, at: 20 }], 300), { x: 0, y: 0 });
  assert.deepEqual(getSwingVelocity([{ x: 90, y: 0, at: 20 }], 20), { x: 0, y: 0 });
});

test("a weak swing is no throw, a stronger one flies longer", () => {
  assert.equal(startThrow(START, { x: 300, y: 0 }, BOUNDS), null);
  assert.ok(fly({ x: 2500, y: 0 }).length > fly({ x: 800, y: 0 }).length);
});

test("a weak swing throws slower than the pointer moved, a strong one faster, up to a limit", () => {
  const getSpeed = (x: number) => startThrow(START, { x, y: 0 }, BOUNDS)!.velocity.x;

  assert.ok(getSpeed(600) < 500);
  assert.ok(getSpeed(3000) > 5000);
  assert.equal(Math.round(getSpeed(60_000)), 9000);
});

test("even the hardest throw ends soon and stays inside the bounds", () => {
  const flight = fly({ x: 60_000, y: -45_000 });

  assert.ok(flight.length < 300, `${flight.length}`);
  for (const { place } of flight) {
    assert.ok(place.x >= BOUNDS.minX && place.x <= BOUNDS.maxX && place.y >= BOUNDS.minY && place.y <= BOUNDS.maxY);
  }
});

test("a thrown mascot falls, bounces lower and lower and stops on the floor", () => {
  const flight = fly({ x: 1500, y: 0 });
  const bounces = flight.filter(({ velocity, place }) => place.y === BOUNDS.maxY && velocity.y < 0).map(({ velocity }) => -velocity.y);

  assert.ok(bounces.length >= 2, `${bounces.length}`);
  assert.deepEqual(bounces, [...bounces].sort((a, b) => b - a));
  assert.equal(flight[flight.length - 1].place.y, BOUNDS.maxY);
});

test("a throw straight up does not end at its top", () => {
  const { place, velocity } = fly({ x: 0, y: -600 }).at(-1)!;

  assert.ok(place.y > BOUNDS.maxY - 20 && velocity.y > 0, `${place.y}, ${velocity.y}`);
});

test("an edge turns the mascot back slower and squashes it for a moment", () => {
  const flight = fly({ x: 0, y: -2500 });
  const hit = flight.findIndex(({ impact }) => impact !== null);

  assert.ok(flight[hit].velocity.y > 0 && flight[hit].velocity.y < -flight[hit - 1].velocity.y);
  assert.equal(flight[hit].impact?.pose.column, 11);
  assert.equal(flight[hit + 6].impact, null);
});
