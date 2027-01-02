import assert from "node:assert/strict";
import test from "node:test";
import { call } from "@/features/mascot/behaviors/call";
import { drag } from "@/features/mascot/behaviors/drag";
import { lookAround } from "@/features/mascot/behaviors/look-around";
import {
  createReducer,
  getBodyDelay,
  initialState,
  pickRoutine,
  type Action,
  type MascotState,
} from "@/features/mascot/engine/machine";

const reduce = createReducer([drag, call, lookAround]);

const BODY_TICK: Action = { type: "bodyTick", reducedMotion: false };

function visit(path: string, reducedMotion = false): Action {
  return { type: "page", path, now: 1000, reducedMotion };
}

function run(state: MascotState, ...actions: Action[]) {
  return actions.reduce((current, action) => reduce(current, action), state);
}

function settleBody(start: MascotState) {
  let state = start;
  while (getBodyDelay(state) !== null) state = reduce(state, BODY_TICK);

  return state;
}

const calling = run(initialState, visit("/"), visit("/contact"));

test("the mascot calls on arrival at the contact page only", () => {
  assert.equal(calling.active?.behavior, call);
  assert.equal(run(initialState, visit("/about")).active, null);
});

test("the call ends by itself and does not start again at once", () => {
  const over = settleBody(calling);

  assert.equal(over.active, null);
  assert.equal(reduce(over, visit("/contact")), over);
});

test("leaving the page hangs up through the exit", () => {
  const leaving = run(calling, BODY_TICK, visit("/about"));

  assert.equal(leaving.active?.phase, "exit");
  assert.equal(settleBody(leaving).active, null);
});

test("leaving the page drops a call that waits for the sign", () => {
  const waiting = run(initialState, { type: "scroll", scrolled: true }, visit("/contact"));
  assert.equal(waiting.pending, call);

  assert.equal(reduce(waiting, visit("/about")).pending, null);
});

test("arriving cuts looking around, but a drag only delays the call", () => {
  const looking = run(initialState, visit("/"), { type: "idle", now: 0, random: 0.99 });
  assert.equal(looking.active?.behavior, lookAround);
  assert.equal(settleBodyUntilCall(reduce(looking, visit("/contact"))), true);

  const held = run(initialState, { type: "grab", pointer: { x: 0, y: 0 }, bounds: { minX: -900, maxX: 60, minY: -600, maxY: 0, narrow: false }, random: 0.5, reducedMotion: false }, visit("/contact"));
  assert.equal(held.active?.behavior, drag);
  assert.equal(settleBodyUntilCall(reduce(held, { type: "release", velocity: { x: 0, y: 0 }, bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0, narrow: false }, reducedMotion: false })), true);
});

test("later calls are picked only on the contact page", () => {
  assert.equal(pickRoutine([call, lookAround], "/contact", {}, 60_000, 0), call);
  assert.equal(pickRoutine([call, lookAround], "/about", {}, 60_000, 0), lookAround);
});

test("with reduced motion arriving does not start a call", () => {
  assert.equal(run(initialState, visit("/contact", true)).active, null);
});

function settleBodyUntilCall(start: MascotState) {
  let state = start;
  while (state.active && state.active.behavior !== call) state = reduce(state, BODY_TICK);

  return state.active?.behavior === call;
}

test("a call lasts 10 to 14 seconds and may repeat soon after it ends", () => {
  const length = [...call.enter, ...call.loop, ...call.exit].reduce((sum, { ms }) => sum + ms, 0);
  assert.ok(length >= 10_000 && length <= 14_000, `${length}ms`);

  const over = settleBody(calling);
  assert.equal(pickRoutine([call], "/contact", over.lastRunAt, 1000 + length, 0), call);
});
