import assert from "node:assert/strict";
import test from "node:test";
import {
  createReducer,
  getBodyDelay,
  getSignDelay,
  getView,
  initialState,
  pickRoutine,
  type Action,
  type MascotState,
} from "@/features/mascot/engine/machine";
import { IDLE, SQUASH, STRETCH } from "@/features/mascot/engine/poses";
import type { Behavior } from "@/features/mascot/engine/types";
import { AWAY, HELD, PLANTED } from "@/features/mascot/sign/frames";

const routine: Behavior = {
  name: "routine",
  priority: 1,
  trigger: { type: "idle", weight: 1, cooldownMs: 1000 },
  enter: [],
  loop: [{ pose: STRETCH, ms: 100 }],
  exit: [{ pose: IDLE, ms: 100 }],
};

const wave: Behavior = {
  name: "wave",
  priority: 5,
  trigger: { type: "event", name: "wave" },
  enter: [{ pose: SQUASH, ms: 100 }],
  loop: [
    { pose: STRETCH, ms: 100 },
    { pose: IDLE, ms: 100 },
  ],
  exit: [{ pose: SQUASH, ms: 100 }],
  until: "stop",
};

const nod: Behavior = { ...wave, name: "nod", trigger: { type: "event", name: "nod" }, until: undefined };

const reduce = createReducer([routine, wave, nod]);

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

function run(state: MascotState, ...actions: Action[]) {
  return actions.reduce((current, action) => reduce(current, action), state);
}

/** Ticks both tracks until the mascot has nothing left to do. */
function settle(start: MascotState) {
  let state = start;

  for (let guard = 0; guard < 200; guard++) {
    if (getSignDelay(state) === null && getBodyDelay(state) === null) return state;

    if (getSignDelay(state) !== null) state = reduce(state, TICK);
    if (getBodyDelay(state) !== null) state = reduce(state, BODY_TICK);
  }

  throw new Error("The mascot never settled");
}

const BODY_TICK = { type: "bodyTick", reducedMotion: false } as const;
const PICK_ROUTINE = { type: "idle", now: 5000, random: 0 } as const;
const TO_TOP = { type: "scroll", scrolled: false } as const;

const scrolled = reduce(initialState, { type: "scroll", scrolled: true });

test("opening plays the frames of the current version", () => {
  assert.deepEqual(play(scrolled).frames, [
    [0, 0, null, 20],
    [1, 11, null, 90],
    [1, 14, 0, 45],
    [1, 14, 1, 15],
    [1, 14, 1, 10],
    [2, 14, 2, 20],
    [2, 14, 3, 25],
    [2, 14, 4, 55],
  ]);
});

test("closing plays the frames of the current version", () => {
  const held = play(scrolled).state;

  assert.deepEqual(play(reduce(held, { type: "scroll", scrolled: false })).frames, [
    [0, 14, 5, 25],
    [2, 14, 4, 35],
    [2, 14, 3, 20],
    [2, 15, 2, 65],
    [0, 14, 6, 16],
    [1, 12, 7, 16],
    [1, 0, null, 50],
    [2, 0, null, 30],
  ]);
});

test("turning back midway continues from the same step", () => {
  const opening = run(scrolled, TICK, TICK, TICK);
  const closing = reduce(opening, { type: "scroll", scrolled: false });

  assert.equal(closing.signStep, 3);
  assert.deepEqual(getView(closing).sign, { column: 7, at: 12, drop: 0 });
  assert.equal(reduce(closing, TICK).signStep, 2);
});

test("reduced motion jumps straight to the target", () => {
  const state = reduce(scrolled, { type: "signTick", reducedMotion: true });

  assert.equal(state.signStep, HELD);
  assert.equal(getSignDelay(state), null);
});

test("a routine with the sign away starts at once", () => {
  const state = reduce(initialState, PICK_ROUTINE);

  assert.equal(state.active?.behavior, routine);
  assert.equal(state.signStep, AWAY);
  assert.equal(getView(state).pose, STRETCH);
});

test("a routine with the sign held plants it first", () => {
  let state = reduce(play(scrolled).state, PICK_ROUTINE);

  while (state.signStep < PLANTED) {
    assert.equal(state.active, null);
    state = reduce(state, TICK);
  }

  assert.equal(state.active?.behavior, routine);
});

test("the sign is held again after a routine", () => {
  const state = settle(reduce(play(scrolled).state, PICK_ROUTINE));

  assert.equal(state.active, null);
  assert.equal(state.signStep, HELD);
});

test("a routine asked for while the sign opens waits for it", () => {
  let state = run(scrolled, TICK, TICK, TICK, PICK_ROUTINE);

  for (let step = 3; step < PLANTED; step++) {
    assert.equal(state.signStep, step);
    assert.equal(state.active, null);
    state = reduce(state, TICK);
  }

  assert.equal(state.active?.behavior, routine);
});

test("scrolling to the top cuts a routine, then folds the sign", () => {
  const planted = play(reduce(play(scrolled).state, PICK_ROUTINE)).state;
  const cut = reduce(planted, TO_TOP);

  assert.equal(cut.active?.phase, "exit");
  assert.equal(getSignDelay(cut), null);
  assert.equal(settle(cut).signStep, AWAY);
});

test("scrolling down cuts a routine started without the sign", () => {
  const cut = run(initialState, PICK_ROUTINE, { type: "scroll", scrolled: true });

  assert.equal(cut.active?.phase, "exit");
  assert.equal(getSignDelay(cut), null);
  assert.equal(settle(cut).signStep, HELD);
});

test("scrolling does not cut a behavior started by an event", () => {
  const state = run(initialState, { type: "event", name: "wave" }, { type: "scroll", scrolled: true });

  assert.equal(state.active?.phase, "enter");
});

test("a higher priority event plays the routine's exit first", () => {
  const cut = run(initialState, PICK_ROUTINE, { type: "event", name: "wave" });

  assert.equal(cut.active?.behavior, routine);
  assert.equal(cut.active?.phase, "exit");
  assert.equal(reduce(cut, BODY_TICK).active?.behavior, wave);
});

test("an event of lower or equal priority is ignored", () => {
  const waving = reduce(initialState, { type: "event", name: "wave" });

  assert.equal(reduce(waving, { type: "event", name: "nod" }), waving);
  assert.equal(reduce(waving, PICK_ROUTINE), waving);
});

test("a loop with until repeats until its event", () => {
  const looping = run(initialState, { type: "event", name: "wave" }, BODY_TICK, BODY_TICK, BODY_TICK);
  assert.deepEqual([looping.active?.phase, looping.active?.index], ["loop", 0]);

  const stopped = reduce(looping, { type: "event", name: "stop" });
  assert.deepEqual([stopped.active?.phase, stopped.active?.index], ["exit", 0]);
  assert.equal(reduce(stopped, BODY_TICK).active, null);
});

test("pickRoutine respects cooldown and weights", () => {
  const heavy: Behavior = { ...routine, name: "heavy", trigger: { type: "idle", weight: 3, cooldownMs: 1000 } };
  const all = [routine, wave, heavy];

  assert.equal(pickRoutine(all, "/", {}, 5000, 0.24), routine);
  assert.equal(pickRoutine(all, "/", {}, 5000, 0.26), heavy);
  assert.equal(pickRoutine(all, "/", { routine: 4500 }, 5000, 0), heavy);
  assert.equal(pickRoutine(all, "/", { routine: 4500, heavy: 4500 }, 5000, 0), null);
  assert.equal(pickRoutine(all, "/", { routine: 4000, heavy: 4500 }, 5000, 0.9), routine);
});

test("the planted sign stays in place with no arm", () => {
  const view = getView(play(reduce(play(scrolled).state, PICK_ROUTINE)).state);

  assert.equal(view.arm, 0);
  assert.deepEqual(view.sign, { column: 5, at: 14, drop: 3 });
});

test("a waiting routine starts when scrolling back leaves the sign at rest", () => {
  assert.equal(run(scrolled, PICK_ROUTINE, TO_TOP).active?.behavior, routine);
});

/** Like play, but lists [pose column, arm, drop, ms]: how deep the sign sits. */
function playDepth(start: MascotState, end: number) {
  const frames = [];
  let state = start;

  while (state.signStep !== end) {
    const { pose, arm, sign } = getView(state);
    frames.push([pose.column, arm, sign?.drop, getSignDelay(state)]);
    state = reduce(state, TICK);
  }

  return frames;
}

test("planting winds up, slams the sign down and rests on the impact before letting go", () => {
  assert.deepEqual(playDepth(reduce(play(scrolled).state, PICK_ROUTINE), PLANTED), [
    [0, 14, 0, 35],
    [2, 14, -1, 90],
    [0, 14, 1, 20],
    [1, 14, 3, 110],
    [0, 11, 3, 35],
  ]);
});

test("taking the sign strains, then pulls it out with a short overshoot", () => {
  const routineOver = run(reduce(play(scrolled).state, PICK_ROUTINE), ...Array(PLANTED - HELD).fill(TICK), BODY_TICK, BODY_TICK);

  assert.deepEqual(playDepth(routineOver, HELD), [
    [0, 0, 3, 20],
    [1, 11, 3, 30],
    [1, 14, 3, 100],
    [2, 14, 1, 20],
    [2, 14, -1, 75],
  ]);
});
