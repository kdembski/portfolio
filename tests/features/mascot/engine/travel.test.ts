import assert from "node:assert/strict";
import test from "node:test";
import { getPointHomeward, getPointOfLeap, moveWithin } from "@/features/mascot/engine/travel";

test("moveWithin clamps to the bounds and snaps to the grid", () => {
  const bounds = { minX: -500, maxX: 50, minY: -400, maxY: 0, narrow: false };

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

test("a leap is one arc: never back sideways, up and then down to the corner", () => {
  const from = { x: 123, y: -300 };
  const way = Array.from({ length: 17 }, (_, index) => getPointOfLeap(from, index / 16));
  const top = way.reduce((best, { y }, index) => (y < way[best].y ? index : best), 0);

  assert.deepEqual([way[0], way[16]], [from, { x: 0, y: 0 }]);
  assert.ok(top > 0 && top < 8, `${top}`);
  assert.ok(way.slice(1).every(({ x, y }, index) => x <= way[index].x && (index < top || y >= way[index].y)));
});
