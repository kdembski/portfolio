import assert from "node:assert/strict";
import test from "node:test";
import { lookAround } from "@/features/mascot/behaviors/look-around";
import { work } from "@/features/mascot/behaviors/work";
import {
  createReducer,
  getView,
  initialState,
  pickRoutine,
  type Action,
  type MascotState,
} from "@/features/mascot/engine/machine";
import { LAPTOP } from "@/features/mascot/laptop/frames";

const reduce = createReducer([work, lookAround]);

const BODY_TICK: Action = { type: "bodyTick", reducedMotion: false };

function visit(path: string, reducedMotion = false): Action {
  return { type: "page", path, now: 1000, reducedMotion };
}

/** Ticks until the laptop is in the given column. */
function playTo(start: MascotState, column: number) {
  let state = start;
  while (state.active && getView(state).laptop !== column) state = reduce(state, BODY_TICK);

  return state;
}

/** Laptop columns shown until the behavior ends. */
function getRest(start: MascotState) {
  const columns = [];
  for (let state = start; state.active; state = reduce(state, BODY_TICK)) columns.push(getView(state).laptop);

  return columns;
}

const working = reduce(initialState, visit("/projects"));

test("the mascot works on the projects page and its subpages only", () => {
  assert.equal(working.active?.behavior, work);
  assert.equal(reduce(initialState, visit("/projects/lamy")).active?.behavior, work);
  assert.equal(reduce(initialState, visit("/projects-old")).active, null);
  assert.equal(reduce(initialState, visit("/about")).active, null);
  assert.equal(reduce(initialState, visit("/projects", true)).active, null);
  assert.equal(pickRoutine([work], "/projects/lamy", {}, 0, 0), work);
});

test("the laptop comes out, is typed on and goes back", () => {
  const columns = getRest(working);

  assert.equal(columns[0], null);
  assert.ok([...LAPTOP.typeFar, ...LAPTOP.typeNear].every((column) => columns.includes(column)));
  assert.equal(columns.at(-1), null);
});

test("opening another project does not interrupt the work", () => {
  const typing = playTo(working, LAPTOP.typeFar[0]);
  const moved = reduce(typing, visit("/projects/lamy"));

  assert.equal(moved.active, typing.active);
  assert.equal(moved.pending, null);
});

test("leaving the page puts the laptop away from where it is", () => {
  assert.deepEqual(getRest(reduce(working, visit("/about"))), [null, null]);

  const { halfOut, out, down, ajar, upright } = LAPTOP;
  assert.deepEqual(getRest(reduce(playTo(working, out), visit("/about"))), [out, halfOut, null, null]);
  assert.deepEqual(
    getRest(reduce(playTo(working, LAPTOP.typeNear[0]), visit("/about"))),
    [upright, ajar, down, out, halfOut, null, null],
  );
});
