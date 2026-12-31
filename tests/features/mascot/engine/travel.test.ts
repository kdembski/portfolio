import assert from "node:assert/strict";
import test from "node:test";
import { getPointHomeward, getPointOfLeap, moveWithin } from "@/features/mascot/engine/travel";

test("moveWithin clamps to the bounds and snaps to the grid", () => {
  const bounds = { minX: -500, maxX: 50, minY: -400, maxY: 0 };

  assert.deepEqual(moveWithin({ x: -1000, y: 5 }, bounds), { x: -498, y: 0 });
  assert.deepEqual(moveWithin({ x: 100, y: -1000 }, bounds), { x: 48, y: -399 });
});

test("the way home starts at the release point and ends in the corner", () => {
  assert.deepEqual(getPointHomeward({ x: -300, y: -90 }, 0), { x: -300, y: -90 });
  assert.deepEqual(getPointHomeward({ x: -300, y: -90 }, 1), { x: 0, y: 0 });
});

test("the way home rises above the straight line, less for a short one", () => {
  assert.deepEqual(getPointHomeward({ x: -300, y: 0 }, 0.5), { x: -150, y: -60 });
  assert.deepEqual(getPointHomeward({ x: -48, y: 0 }, 0.5), { x: -24, y: -12 });
});

test("a leap clears the edge before it falls, and ends in the corner", () => {
  const from = { x: 123, y: -300 };
  const early = getPointOfLeap(from, 0.25);

  assert.deepEqual(getPointOfLeap(from, 0), from);
  assert.ok(early.x < 0 && early.y <= from.y, `${early.x}, ${early.y}`);
  assert.deepEqual(getPointOfLeap(from, 1), { x: 0, y: 0 });
});
