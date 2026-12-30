import assert from "node:assert/strict";
import test from "node:test";
import { LEGS_AT_REST, swingLegs, type Legs } from "@/features/mascot/engine/legs";

const FRAME_MS = 16;

/** Moves the body by the given pixels per frame. */
function drag(legs: Legs, x: number, y: number, frames: number) {
  let current = legs;

  for (let frame = 0; frame < frames; frame++) {
    current = swingLegs(current, { x: current.at.x + x, y: current.at.y + y }, FRAME_MS);
  }

  return current;
}

test("the feet trail behind the movement, more when it is faster", () => {
  const slow = drag(LEGS_AT_REST, 2, 0, 30);
  const fast = drag(LEGS_AT_REST, 6, 0, 30);

  assert.ok(slow.x < 0 && fast.x < slow.x, `${slow.x}, ${fast.x}`);
  assert.ok(drag(LEGS_AT_REST, -6, 0, 30).x > 0);
});

test("after a stop the feet swing past the middle and come to rest", () => {
  let legs = drag(LEGS_AT_REST, 10, 0, 20);
  let furthest = 0;

  for (let frame = 0; frame < 250; frame++) {
    legs = drag(legs, 0, 0, 1);
    furthest = Math.max(furthest, legs.x);
  }

  assert.ok(furthest > 1, `${furthest}`);
  assert.deepEqual([legs.x, legs.y], [0, 0]);
  assert.equal(drag(legs, 0, 0, 1), legs);
});

test("the legs stretch on the way up and shorten on the way down", () => {
  assert.ok(drag(LEGS_AT_REST, 0, -10, 10).y > 1);
  assert.ok(drag(LEGS_AT_REST, 0, 10, 10).y < -0.5);
});

test("the legs stay attached however fast the movement or slow the frames", () => {
  const legs = swingLegs(LEGS_AT_REST, { x: 900, y: -900 }, 5000);

  assert.ok(Math.abs(legs.x) <= 4 && legs.y <= 2);

  const falling = drag(LEGS_AT_REST, 0, 60, 30);
  assert.ok(falling.y >= -1, `${falling.y}`);
});

test("the feet do not shake when the pointer moves in uneven steps", () => {
  let legs = drag(LEGS_AT_REST, 6, 0, 60);
  const places = [];

  for (let frame = 0; frame < 40; frame++) {
    legs = drag(legs, frame % 2 === 0 ? 12 : 0, 0, 1);
    places.push(legs.x);
  }

  assert.ok(Math.max(...places) - Math.min(...places) < 0.4, places.join());
});
