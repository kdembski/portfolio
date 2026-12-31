import assert from "node:assert/strict";
import test from "node:test";
import { LEGS_AT_REST, swingLegs, type Legs } from "@/features/mascot/engine/legs";

const FRAME_MS = 16;

/** Moves the body by the given pixels per frame. */
function drag(legs: Legs, x: number, frames: number) {
  let current = legs;

  for (let frame = 0; frame < frames; frame++) {
    current = swingLegs(current, current.at + x, FRAME_MS);
  }

  return current;
}

test("the legs trail behind the movement, more when it is faster", () => {
  const slow = drag(LEGS_AT_REST, 2, 30);
  const fast = drag(LEGS_AT_REST, 6, 30);

  assert.ok(slow.x < 0 && fast.x < slow.x, `${slow.x}, ${fast.x}`);
  assert.ok(drag(LEGS_AT_REST, -6, 30).x > 0);
});

test("after a stop the legs swing past the middle and come to rest", () => {
  let legs = drag(LEGS_AT_REST, 10, 20);
  let furthest = 0;

  for (let frame = 0; frame < 250; frame++) {
    legs = drag(legs, 0, 1);
    furthest = Math.max(furthest, legs.x);
  }

  assert.ok(furthest > 0.5, `${furthest}`);
  assert.equal(legs.x, 0);
  assert.equal(drag(legs, 0, 1), legs);
});

test("the legs stay attached however fast the movement or slow the frames", () => {
  const legs = swingLegs(LEGS_AT_REST, 900, 5000);

  assert.ok(Math.abs(legs.x) <= 2);
});

test("the legs do not shake when the pointer moves in uneven steps", () => {
  let legs = drag(LEGS_AT_REST, 6, 60);
  const places = [];

  for (let frame = 0; frame < 40; frame++) {
    legs = drag(legs, frame % 2 === 0 ? 12 : 0, 1);
    places.push(legs.x);
  }

  assert.ok(Math.max(...places) - Math.min(...places) < 0.4, places.join());
});
