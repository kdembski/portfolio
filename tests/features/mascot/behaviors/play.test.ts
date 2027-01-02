import assert from "node:assert/strict";
import test from "node:test";
import { play } from "@/features/mascot/behaviors/play";
import { DOG } from "@/features/mascot/dog/frames";
import { createReducer, getView, initialState, type Action, type MascotState } from "@/features/mascot/engine/machine";

const reduce = createReducer([play]);

const BODY_TICK: Action = { type: "bodyTick", reducedMotion: false };

function visit(path: string, reducedMotion = false): Action {
  return { type: "page", path, now: 1000, reducedMotion };
}

/** Ticks until the dog is in the given column. */
function playTo(start: MascotState, column: number) {
  let state = start;
  while (state.active && getView(state).dog?.column !== column) state = reduce(state, BODY_TICK);

  return state;
}

/** Dogs shown until the behavior ends. */
function getRest(start: MascotState) {
  const dogs = [];
  for (let state = start; state.active; state = reduce(state, BODY_TICK)) dogs.push(getView(state).dog);

  return dogs;
}

const playing = reduce(initialState, visit("/about"));

test("the mascot plays with the dog on the about page only", () => {
  assert.equal(playing.active?.behavior, play);
  assert.equal(reduce(initialState, visit("/projects")).active, null);
  assert.equal(reduce(initialState, visit("/about", true)).active, null);
});

test("the dog runs in, gets stroked and runs off", () => {
  const dogs = getRest(playing);

  assert.equal(dogs[0], null);
  assert.ok(DOG.stroke.every((column) => dogs.some((dog) => dog?.column === column && dog.at === 0)));
  assert.equal(dogs.at(-1), null);
});

test("leaving the page sends the dog off from where it is", () => {
  const halfway = playTo(playing, DOG.run[2]);
  const at = getView(halfway).dog?.at;
  const [turnedBack, next] = getRest(reduce(halfway, visit("/contact")));

  assert.equal(turnedBack?.at, at);
  assert.ok(DOG.runAway.includes(turnedBack?.column ?? -1));
  assert.ok(next && at && next.at > at);

  const stroked = reduce(playTo(playing, DOG.stroke[0]), visit("/contact"));
  assert.deepEqual(getView(stroked).dog, { column: DOG.turned, at: 0 });

  assert.deepEqual(getRest(reduce(playing, visit("/contact"))), [null, null]);
});
