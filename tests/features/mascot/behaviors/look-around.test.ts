import assert from "node:assert/strict";
import test from "node:test";
import { lookAround } from "@/features/mascot/behaviors/look-around";
import { createReducer, getView, initialState } from "@/features/mascot/engine/machine";

test("looks left, ahead, right and ahead again, once", () => {
  const reduce = createReducer([lookAround]);
  const columns = [];
  let state = reduce(initialState, { type: "idle", now: 0, random: 0 });

  while (state.active) {
    columns.push(getView(state).pose.column);
    state = reduce(state, { type: "bodyTick", reducedMotion: false });
  }

  assert.deepEqual(columns, [3, 0, 4, 0]);
});
