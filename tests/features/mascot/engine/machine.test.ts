import assert from "node:assert/strict";
import test from "node:test";
import { getSignDelay, getView, initialState, reduce, type MascotState } from "@/features/mascot/engine/machine";
import { HELD } from "@/features/mascot/sign/frames";

const TICK = { type: "signTick", reducedMotion: false } as const;

/** Ticks the sign until it rests; returns every frame shown as [pose column, arm, sign column, ms]. */
function play(start: MascotState) {
  const frames = [];
  let state = start;

  for (let ms = getSignDelay(state); ms !== null; ms = getSignDelay(state)) {
    const { pose, arm, sign } = getView(state);
    frames.push([pose.column, arm, sign?.column ?? null, ms]);
    state = reduce(state, TICK);
  }

  return { frames, state };
}

const scrolled = reduce(initialState, { type: "scroll", scrolled: true });

test("opening plays the frames of the current version", () => {
  assert.deepEqual(play(scrolled).frames, [
    [0, 0, null, 20],
    [1, 11, null, 90],
    [1, 14, 0, 45],
    [1, 14, 1, 25],
    [2, 14, 2, 25],
    [2, 14, 3, 55],
  ]);
});

test("closing plays the frames of the current version", () => {
  const held = play(scrolled).state;

  assert.deepEqual(play(reduce(held, { type: "scroll", scrolled: false })).frames, [
    [0, 14, 4, 35],
    [2, 15, 3, 70],
    [2, 14, 5, 35],
    [1, 11, 6, 30],
    [1, 0, null, 40],
    [1, 0, null, 50],
  ]);
});

test("turning back midway continues from the same step", () => {
  const opening = [TICK, TICK, TICK].reduce(reduce, scrolled);
  const closing = reduce(opening, { type: "scroll", scrolled: false });

  assert.equal(closing.signStep, 3);
  assert.deepEqual(getView(closing).sign, { column: 6, at: 11 });
  assert.equal(reduce(closing, TICK).signStep, 2);
});

test("reduced motion jumps straight to the target", () => {
  const state = reduce(scrolled, { type: "signTick", reducedMotion: true });

  assert.equal(state.signStep, HELD);
  assert.equal(getSignDelay(state), null);
});
