import assert from "node:assert/strict";
import test from "node:test";
import { drag } from "@/features/mascot/behaviors/drag";
import { lookAround } from "@/features/mascot/behaviors/look-around";
import {
  createReducer,
  getBodyDelay,
  getSignDelay,
  getView,
  initialState,
  type Action,
  type MascotState,
} from "@/features/mascot/engine/machine";
import { AWAY, HELD, PLANTED } from "@/features/mascot/sign/frames";

const reduce = createReducer([drag, lookAround]);

const BOUNDS = { minX: -900, maxX: 60, minY: -600, maxY: 0, narrow: false };
const SIGN_TICK: Action = { type: "signTick", reducedMotion: false };
const BODY_TICK: Action = { type: "bodyTick", reducedMotion: false };
const GRAB: Extract<Action, { type: "grab" }> = { type: "grab", pointer: { x: 1000, y: 700 }, bounds: BOUNDS, random: 0.5, reducedMotion: false };
const RELEASE: Extract<Action, { type: "release" }> = { type: "release", velocity: { x: 0, y: 0 }, bounds: BOUNDS, reducedMotion: false };
const THROW: Action = { ...RELEASE, velocity: { x: -3000, y: 0 } };
const FLY: Action = { type: "fly", elapsedMs: 16 };
const SCROLL_DOWN: Action = { type: "scroll", scrolled: true };
const TO_TOP: Action = { type: "scroll", scrolled: false };

function moveTo(x: number, y: number): Action {
  return { type: "move", pointer: { x, y }, bounds: BOUNDS };
}

function run(state: MascotState, ...actions: Action[]) {
  return actions.reduce((current, action) => reduce(current, action), state);
}

function settleSign(start: MascotState) {
  let state = start;
  while (getSignDelay(state) !== null) state = reduce(state, SIGN_TICK);

  return state;
}

function settleBody(start: MascotState) {
  let state = start;
  while (getBodyDelay(state) !== null) state = reduce(state, BODY_TICK);

  return state;
}

/** Lets the mascot go and waits until it is done falling. */
function drop(start: MascotState) {
  let state = reduce(start, RELEASE);
  while (state.thrown) state = reduce(state, FLY);

  return state;
}

const held = settleSign(reduce(initialState, SCROLL_DOWN));
const dragged = run(initialState, GRAB, moveTo(700, 400));

test("a grab starts at once and plants a held sign", () => {
  const state = reduce(held, GRAB);

  assert.equal(state.active?.behavior, drag);
  assert.equal(settleSign(state).signStep, PLANTED);
});

test("a grab interrupts a routine without its exit", () => {
  const state = run(initialState, { type: "idle", now: 0, random: 0 }, GRAB);

  assert.equal(state.active?.behavior, drag);
  assert.equal(state.pending, null);
});

test("a grab replaces a routine that waits for the sign", () => {
  const state = run(held, { type: "idle", now: 0, random: 0 }, GRAB);

  assert.equal(state.active?.behavior, drag);
  assert.equal(state.pending, null);
});

test("a half open sign finishes in place", () => {
  const opening = run(initialState, SCROLL_DOWN, SIGN_TICK, SIGN_TICK, SIGN_TICK);

  assert.equal(settleSign(run(opening, GRAB)).signStep, PLANTED);
  assert.equal(settleSign(run(opening, TO_TOP, GRAB)).signStep, AWAY);
});

test("scrolling does not end a drag or bring out a sign", () => {
  const state = settleSign(reduce(dragged, SCROLL_DOWN));
  assert.equal(state.active?.behavior, drag);
  assert.equal(state.signStep, AWAY);

  assert.equal(settleSign(settleBody(drop(state))).signStep, HELD);
});

test("a planted sign folds only after the mascot is home", () => {
  const flying = settleSign(run(held, GRAB, TO_TOP, RELEASE));
  assert.equal(flying.signStep, PLANTED);

  assert.equal(settleSign(settleBody(flying)).signStep, AWAY);
});

test("the mascot follows the pointer from where it was grabbed", () => {
  assert.deepEqual(getView(dragged).offset, { x: -300, y: -300 });
});

test("a held mascot stops at the middle of the window", () => {
  assert.deepEqual(getView(reduce(dragged, moveTo(-5000, 400))).offset, { x: -420, y: -300 });
});

test("in a narrow window a mascot is held and caught only below 2/3 of the height", () => {
  const bounds = { ...BOUNDS, narrow: true };
  const lifted = run(initialState, { ...GRAB, bounds }, { type: "move", pointer: { x: -5000, y: -5000 }, bounds });
  assert.deepEqual(lifted.offset, { x: -900, y: -198 });

  const flying = run(lifted, { ...RELEASE, bounds, velocity: { x: 0, y: -3000 } }, FLY, FLY);
  assert.ok(flying.offset.y < -200);
  assert.equal(reduce(flying, { ...GRAB, bounds }), flying);
});

test("a mascot past the middle cannot be caught, neither thrown nor on its way home", () => {
  let flying = reduce(dragged, { ...RELEASE, velocity: { x: -1200, y: 0 } });
  while (flying.offset.x > -450) flying = reduce(flying, FLY);

  assert.equal(reduce(flying, GRAB), flying);

  while (flying.thrown) flying = reduce(flying, FLY);
  assert.ok(flying.offset.x < -420, `${flying.offset.x}`);
  assert.equal(reduce(flying, GRAB), flying);
});

test("a grab in flight continues from the current offset", () => {
  const flying = run(drop(dragged), ...Array(6).fill(BODY_TICK));
  const { x, y } = flying.offset;
  assert.ok(x > -300 && x < 0);

  const caught = reduce(flying, { type: "grab", pointer: { x: 500, y: 500 }, bounds: BOUNDS, random: 0.5, reducedMotion: false });
  assert.equal(caught.active?.phase, "loop");
  assert.deepEqual(caught.offset, { x, y });
  assert.deepEqual(reduce(caught, moveTo(470, 470)).offset, { x: x - 30, y: y - 30 });
});

test("a mascot let go in the air falls straight down and bounces before it goes home", () => {
  let state = reduce(dragged, RELEASE);
  const heights = [];

  for (; state.thrown; state = reduce(state, FLY)) {
    assert.equal(state.offset.x, -300);
    heights.push(state.offset.y);
  }

  const landing = heights.indexOf(BOUNDS.maxY);
  assert.ok(landing > 0 && Math.min(...heights.slice(landing)) < -30, `${heights}`);
  assert.deepEqual(state.releasedFrom, { x: -300, y: BOUNDS.maxY });
  assert.equal(state.active?.phase, "exit");
});

test("release goes home, lands, springs up and ends idle", () => {
  let state = drop(dragged);
  let last = getView(state);

  while (state.active) {
    last = getView(state);
    state = reduce(state, BODY_TICK);
  }

  assert.equal(last.pose.column, 2);
  assert.deepEqual(last.offset, { x: 0, y: 0 });
  assert.deepEqual(state.offset, { x: 0, y: 0 });
});

test("reduced motion release is home immediately", () => {
  const state = reduce(dragged, { ...THROW, reducedMotion: true });

  assert.equal(state.active, null);
  assert.deepEqual(state.offset, { x: 0, y: 0 });
});

test("a second grab while held and a release or move with nothing held change nothing", () => {
  assert.equal(reduce(dragged, { type: "grab", pointer: { x: 0, y: 0 }, bounds: BOUNDS, random: 0.5, reducedMotion: false }), dragged);
  assert.equal(reduce(initialState, RELEASE), initialState);
  assert.equal(reduce(initialState, moveTo(0, 0)), initialState);

  const flying = reduce(dragged, RELEASE);
  assert.equal(reduce(flying, RELEASE), flying);
  assert.equal(reduce(flying, moveTo(0, 0)), flying);
});

test("a grabbed mascot tucks its legs in, and gets them out before landing", () => {
  const getColumn = (state: MascotState) => getView(state).pose.column;
  const columns = [];

  let tucked = dragged;
  for (; tucked.active?.phase === "enter"; tucked = reduce(tucked, BODY_TICK)) columns.push(getColumn(tucked));

  assert.deepEqual([...columns, getColumn(tucked)], [1, 10, 11, 12, 5]);

  for (let state = drop(tucked); state.active; state = reduce(state, BODY_TICK)) columns.push(getColumn(state));

  assert.deepEqual(columns.slice(-7), [6, 13, 13, 2, 2, 1, 2]);
});

test("a thrown mascot flies on, bounces off the edge, then goes home", () => {
  // The portal is at the top, out of the way.
  let state = run(initialState, { ...GRAB, random: 0 }, moveTo(700, 400), THROW);
  const places = [];

  while (state.thrown) {
    state = reduce(state, FLY);
    places.push(state.offset.x);
  }

  assert.equal(Math.min(...places), BOUNDS.minX);
  assert.ok(places[places.length - 1] > BOUNDS.minX);
  assert.equal(state.active?.phase, "exit");
  assert.deepEqual(settleBody(state).offset, { x: 0, y: 0 });
});

test("the portal opens for a drag, stays at its height and closes once the mascot is home", () => {
  assert.deepEqual(getView(initialState).portals, []);

  const opened = getView(dragged).portals;
  assert.deepEqual(opened.map(({ side, open }) => [side, open]), [["left", true]]);

  const home = settleBody(drop(dragged));
  assert.deepEqual(getView(home).portals, [{ ...opened[0], open: false }]);
  assert.deepEqual(getView(reduce(home, { ...GRAB, random: 0.9 })).portals, opened);
});

test("a mascot thrown into the portal jumps out of one in the other edge and lands at home", () => {
  let state = run(initialState, GRAB, moveTo(300, 390), { ...RELEASE, velocity: { x: -4000, y: 0 } });
  const [{ height }] = getView(state).portals;

  while (state.thrown) state = reduce(state, FLY);
  assert.deepEqual(getView(state).portals, [{ side: "left", height, open: false }]);
  assert.ok(state.offset.x > BOUNDS.maxX);
  assert.equal(reduce(state, GRAB), state);
  assert.equal(reduce(state, moveTo(0, 0)), state);

  while (state.active?.phase !== "exit") state = reduce(state, FLY);
  assert.deepEqual(getView(state).portals[1], { side: "right", height, open: true });

  const home = settleBody(state);
  assert.deepEqual(home.offset, { x: 0, y: 0 });
  assert.equal(getView(home).portals[1].open, false);

  const [next, ...others] = getView(reduce(home, GRAB)).portals;
  assert.notEqual(next.height, height);
  assert.deepEqual(others, []);
});

test("with reduced motion there is no portal", () => {
  assert.deepEqual(getView(reduce(initialState, { ...GRAB, reducedMotion: true })).portals, []);
});

test("a thrown mascot can be caught in flight", () => {
  const flying = run(dragged, THROW, FLY, FLY);
  assert.equal(reduce(flying, moveTo(0, 0)), flying);

  const caught = reduce(flying, { type: "grab", pointer: { x: 500, y: 500 }, bounds: BOUNDS, random: 0.5, reducedMotion: false });
  assert.equal(caught.thrown, null);
  assert.equal(reduce(caught, FLY), caught);
  assert.deepEqual(reduce(caught, moveTo(530, 500)).offset, { x: flying.offset.x + 30, y: flying.offset.y });
});

test("with reduced motion a held mascot keeps its pose", () => {
  const hanging = run(initialState, { type: "grab", pointer: { x: 0, y: 0 }, bounds: BOUNDS, random: 0.5, reducedMotion: true });

  assert.equal(getView(hanging).pose.column, 5);
  assert.equal(reduce(hanging, { type: "bodyTick", reducedMotion: true }), hanging);
});
