# Mascot Behaviors Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the mascot an engine that plays behaviors from data, with the sign as a state above them, a looking-around routine and dragging.

**Architecture:** A pure reducer (`engine/machine.ts`) holds two tracks that advance on their own timers: the sign and the body. The sign is one number on a line, `AWAY (0) ... HELD (6) ... PLANTED (10)`, that always steps towards a target, so turning back midway needs no extra code. A hook connects the reducer to timers, scroll and pointer; `Mascot.tsx` only draws the view.

**Tech Stack:** Next.js 16 (static export), React 19, Tailwind 4, TypeScript, Node 22 test runner.

**Spec:** `docs/superpowers/specs/2026-12-30-mascot-behaviors-design.md`

## Global Constraints

- No new dependencies.
- Opening and closing the sign look and are timed exactly as today; keep the frame values of `OPENING_FRAMES` and `CLOSING_FRAMES`.
- All movement stays on the 3px sprite grid (`SPRITE_PX = 3`).
- The sign shows when the page is scrolled past 300px and stays the "Back to top" button both held and planted.
- Reduced motion: jump to the final frame, no routines, a released mascot is home immediately, dragging works.
- `Math.random()`, the clock and `window` are used only in effects and event handlers; the reducer gets them as action fields.
- Imports through `@/`, no relative imports. No `else if`, no `else` after `return`. Comments at most 2 lines. Existing comments move along with their code.
- No TypeScript `enum`: Node's type stripping does not support it.
- Work on `dev`. Every task ends with `npm test`, `npm run lint` and `npm run build` passing, run in parallel in one call.

## Review Focus

- Scrolling past 300px while a routine plays with the sign away: the routine is cut short, then the sign opens (Task 2).
- Scrolling during a drag that began without a sign: no sign appears until the mascot is home (Task 4).
- Grabbing the mascot again in flight: it continues from where it is, without a jump (Task 4).
- A second grab, or a release with nothing held (second finger, lost pointer capture after release): ignored (Task 4).
- Dragging far outside the window: the mascot stops at the window's edge (Task 4).

## Files

| File in `src/features/mascot/` | Responsibility |
|---|---|
| `Mascot.tsx` | Draws the view, handles pointer events |
| `mascot.css` | Unchanged |
| `sprites/mascot.svg`, `sprites/sign.svg` | Moved; mascot.svg gains four columns |
| `engine/types.ts` | Types shared by the engine, sign and behaviors |
| `engine/poses.ts` | Sprite columns and face offsets |
| `engine/machine.ts` | Pure reducer, delays, view |
| `engine/travel.ts` | Clamping, grid snapping, the way home |
| `engine/use-mascot.ts` | Timers, scroll, reduced motion, routine scheduling |
| `sign/frames.ts` | Sign columns, steps and frames |
| `behaviors/look-around.ts`, `behaviors/drag.ts`, `behaviors/all.ts` | Behaviors and their list |

Tests go to `tests/features/mascot/`, at the same relative paths.

---

### Task 1: Sign state on the engine, no visible change

**Files:**
- Create: `tests/support/alias.mjs`, `engine/types.ts`, `engine/poses.ts`, `engine/machine.ts`, `engine/use-mascot.ts`, `sign/frames.ts`
- Move: `mascot.svg`, `sign.svg` to `sprites/` with `git mv`
- Modify: `Mascot.tsx`, `package.json`, `.github/workflows/deploy.yml`
- Test: `tests/features/mascot/engine/machine.test.ts`

**Interfaces, produced:**

```ts
// engine/types.ts
export interface Pose { column: number; faceX: number; faceY: number }
export interface SignFrame { pose: Pose; arm: number; sign?: number; ms: number }
export interface View { pose: Pose; arm: number; sign: { column: number; at: number } | null }

// sign/frames.ts
export const AWAY = 0;
export const HELD = 6;
export const ARM_LENGTH = 14;
export function getSignFrame(step: number, target: number): SignFrame; // closing frames when target is AWAY, else opening

// engine/machine.ts
export interface MascotState { scrolled: boolean; signStep: number }
export type Action =
  | { type: "scroll"; scrolled: boolean }
  | { type: "signTick"; reducedMotion: boolean };
export const initialState: MascotState;
export function reduce(state: MascotState, action: Action): MascotState;
export function getSignTarget(state: MascotState): number;
export function getSignDelay(state: MascotState): number | null; // ms of the current frame, null at the target
export function getView(state: MascotState): View;

// engine/use-mascot.ts
export function useMascot(): { view: View };
```

`View.sign.at` is the sign's distance from the body in sprite pixels: the frame's `arm`.

- [ ] **Step 1: Set up the runner.** `package.json` script: `"test": "node --import ./tests/support/alias.mjs --test \"tests/**/*.test.ts\""`. In `deploy.yml` add `- run: npm test` after the lint step. `tests/support/alias.mjs` (checked, works on Node 22.23):

```js
import { registerHooks } from "node:module";

/** Resolves the "@/" path alias of tsconfig.json for tests. */
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (!specifier.startsWith("@/")) return nextResolve(specifier, context);

    return nextResolve(new URL(`../../src/${specifier.slice(2)}.ts`, import.meta.url).href, context);
  },
});
```

- [ ] **Step 2: Write the failing tests** with `node:test` and `node:assert/strict`. A helper `play(state)` repeats `signTick` until `getSignDelay` is null and returns `[pose.column, arm, sign column or null, ms]` for each frame shown.

```ts
test("opening plays the frames of the current version", () => {
  assert.deepEqual(play(reduce(initialState, { type: "scroll", scrolled: true })), [
    [0, 0, null, 20], [1, 11, null, 90], [1, 14, 0, 45], [1, 14, 1, 25], [2, 14, 2, 25], [2, 14, 3, 55],
  ]);
});
test("closing plays the frames of the current version", ...);
  // from HELD: [0, 14, 4, 35], [2, 15, 3, 70], [2, 14, 5, 35], [1, 11, 6, 30], [1, 0, null, 40], [1, 0, null, 50]
test("turning back midway continues from the same step", ...);
  // open, 3 ticks, scroll false: signStep stays 3 and the view is closing frame 3; one tick gives step 2
test("reduced motion jumps straight to the target", ...); // one tick: signStep === HELD, delay null
```

- [ ] **Step 3: Run `npm test`.** Expected: FAIL, module not found.
- [ ] **Step 4: Implement** the files above. Move the frame lists and their comments from `Mascot.tsx`; every existing pose has `faceX: 0`.
- [ ] **Step 5: Rewire `Mascot.tsx`** to `useMascot()`. The hook uses `useReducer`, dispatches `scroll` from the existing `useSyncExternalStore` subscription, and runs one `setTimeout(getSignDelay(state))` for `signTick`. The markup stays the same.
- [ ] **Step 6: Verify.** Test, lint and build pass. In `npm run dev`: the sign opens, closes and turns back midway as before, in both themes.
- [ ] **Step 7: Commit** `Move the mascot's sign onto a small engine` and push `dev`.

### Task 2: Behaviors and the planted sign in the engine

**Files:**
- Modify: `engine/types.ts`, `engine/machine.ts`, `engine/use-mascot.ts`, `sign/frames.ts`
- Create: `behaviors/all.ts` (`export const behaviors: Behavior[] = []`)
- Test: `tests/features/mascot/engine/machine.test.ts`

**Interfaces, produced:**

```ts
// engine/types.ts
export interface BodyFrame { pose: Pose; ms: number }
export type Trigger =
  | { type: "idle"; weight: number; cooldownMs: number }
  | { type: "event"; name: string };
export interface Behavior {
  name: string;
  priority: number;
  trigger: Trigger;
  enter: BodyFrame[];
  loop: BodyFrame[];
  exit: BodyFrame[];
  /** Event that ends the loop. Without it the loop plays once. */
  until?: string;
}
// SignFrame gains: at?: number (default arm), drop?: number (default 0). View.sign gains: drop: number.

// sign/frames.ts
export const PLANTED = 10;

// engine/machine.ts: MascotState gains
//   active: { behavior: Behavior; phase: "enter" | "loop" | "exit"; index: number } | null
//   pending: Behavior | null
//   signGoal: number                      where the sign rests while a behavior is active
//   lastRunAt: Record<string, number>
// Action gains
//   | { type: "bodyTick" } | { type: "event"; name: string }
//   | { type: "idle"; now: number; random: number }   random in [0, 1)
export function createReducer(behaviors: Behavior[]): (state: MascotState, action: Action) => MascotState; // replaces reduce
export function pickRoutine(behaviors: Behavior[], lastRunAt: Record<string, number>, now: number, random: number): Behavior | null;
export function getBodyDelay(state: MascotState): number | null;
```

Planting frames, steps 7 to 10 (also played backwards to take the sign back):

| Step | Pose | arm | sign | at | drop | ms |
|---|---|---|---|---|---|---|
| 7 | SQUASH | 14 | open | 14 | 2 | 60 |
| 8 | SQUASH | 14 | open | 14 | 3 | 60 |
| 9 | IDLE | 11 | open | 14 | 3 | 40 |
| 10 | IDLE | 0 | open | 14 | 3 | 20 |

Rules the reducer follows:

- Sign target: `signGoal` while active; otherwise `AWAY` when not scrolled, `PLANTED` when scrolled with something pending, `HELD` when scrolled.
- A pending behavior becomes active as soon as `signStep` equals the target. On start, `signGoal = signStep === AWAY || (signStep < HELD && !scrolled) ? AWAY : PLANTED`.
- An event starts its behavior if nothing is active or its priority is higher. The active one is then cut to `exit` and the new one waits as pending.
- A pending behavior is replaced only by one of higher priority. `idle` does nothing while something is active or pending.
- A change of `scrolled` cuts an active routine (trigger `idle`) to `exit`. It does not cut event behaviors.
- Empty phases are skipped. While active, the view's pose is the behavior's and `arm` is 0.

- [ ] **Step 1: Write the failing tests,** using fake behaviors and seeing each fail before its code exists:

```ts
test("a routine with the sign away starts at once");              // active set, signStep AWAY
test("a routine with the sign held plants it first");             // active null until signStep === 10, then set
test("the sign is held again after a routine");                   // ends at HELD
test("a routine asked for while the sign opens waits for it");    // idle at step 3: steps go 3..10, then active
test("scrolling to the top cuts a routine, then folds the sign"); // phase "exit" at once, sign still PLANTED, ends AWAY
test("scrolling down cuts a routine started without the sign");   // phase "exit", ends HELD
test("a higher priority event plays the routine's exit first");   // pending set, phase "exit", then the event's behavior
test("a lower or equal priority event is ignored");
test("a loop with until repeats until its event");
test("pickRoutine respects cooldown and weights");
  // weights 1 and 3: random 0.24 gives the first, 0.26 the second; first cooling down: always the second; all cooling: null
test("the planted sign stays 14 from the body with no arm");      // view.arm 0, sign { column: 4, at: 14, drop: 3 }
```

- [ ] **Step 2: Run `npm test`.** Expected: the new tests FAIL, Task 1 tests pass.
- [ ] **Step 3: Implement** the rules. `lastRunAt[name] = now` is set when a routine is picked.
- [ ] **Step 4: Add timers to `useMascot`:** `bodyTick` after `getBodyDelay`; while nothing is active or pending and motion is not reduced, one `idle` action after a random 8 to 20 seconds, scheduled again when it picked nothing.
- [ ] **Step 5: Verify** test, lint, build. On screen nothing changes yet.
- [ ] **Step 6: Commit** `Let the mascot's engine play behaviors and plant the sign` and push `dev`.

### Task 3: Looking around

**Files:**
- Create: `behaviors/look-around.ts`
- Modify: `behaviors/all.ts`, `engine/poses.ts`, `sprites/mascot.svg`, `Mascot.tsx`
- Test: `tests/features/mascot/behaviors/look-around.test.ts`

**Interfaces:**
- Consumes: `Behavior`, `createReducer`, `View` from Task 2.
- Produces: `lookAround: Behavior`; poses `LOOK_LEFT = { column: 3, faceX: -1, faceY: 0 }`, `LOOK_RIGHT = { column: 4, faceX: 1, faceY: 0 }`.

- [ ] **Step 1: Write the failing test:** run through `createReducer([lookAround])`, the poses shown are columns `3, 0, 4, 0` and the state ends with `active === null`.
- [ ] **Step 2: Run it.** Expected: FAIL, module not found.
- [ ] **Step 3: Implement `lookAround`:** priority 1, weight 1, cooldown 15000ms, `enter: []`, `loop`: left 700ms, idle 250ms, right 700ms, `exit`: idle 100ms.
- [ ] **Step 4: Draw columns 3 and 4** in `mascot.svg`: the idle body and legs, with the whole face (eyes, mouth, blush) moved by 1px left and right. The viewBox grows to `0 0 100 20`.
- [ ] **Step 5: Draw the new view values in `Mascot.tsx`:** the sprite svg width follows the viewBox; eyelids also move by `faceX`; the sign button's x uses `sign.at`, its y uses `sign.drop`, both times `SPRITE_PX`.
- [ ] **Step 6: Verify** test, lint, build. In the browser (shorten the 8 to 20 seconds locally, do not commit it): looking around with the sign away; with it out, the sign is planted, clickable, then taken back; scrolling to the top midway; blinking lids cover the moved eyes; no routine with reduced motion.
- [ ] **Step 7: Commit** `Make the mascot look around when idle` and push `dev`.

### Task 4: Dragging

**Files:**
- Create: `behaviors/drag.ts`, `engine/travel.ts`
- Modify: `engine/types.ts`, `engine/machine.ts`, `engine/poses.ts`, `engine/use-mascot.ts`, `behaviors/all.ts`, `sprites/mascot.svg`, `Mascot.tsx`
- Test: `tests/features/mascot/engine/travel.test.ts`, `tests/features/mascot/behaviors/drag.test.ts`

**Interfaces, produced:**

```ts
// engine/types.ts
export interface Point { x: number; y: number }                 // screen px; an offset is measured from the corner
export interface Bounds { minX: number; maxX: number; minY: number; maxY: number }
// Behavior gains: immediate?: true     starts at once: no waiting for the sign or for another behavior's exit
// BodyFrame gains: homeward?: number   0 to 1, how far along the way home
// View gains: offset: Point

// engine/travel.ts
export function moveWithin(point: Point, bounds: Bounds): Point;      // clamps, then snaps to the grid towards 0
export function getPointHomeward(from: Point, progress: number): Point;

// engine/machine.ts: MascotState gains offset: Point, grip: Point, releasedFrom: Point. Action gains
//   | { type: "grab"; pointer: Point }
//   | { type: "move"; pointer: Point; bounds: Bounds }
//   | { type: "release"; reducedMotion: boolean }

// engine/use-mascot.ts
export function useMascot(): { view: View; grab(pointer: Point): void; move(pointer: Point, bounds: Bounds): void; release(): void };
```

`getPointHomeward`: with `t = progress * progress * (3 - 2 * progress)`, `x = from.x * (1 - t)` and `y = from.y * (1 - t) - 4 * height * t * (1 - t)`, where `height = min(60, distance / 4)`; snapped to the grid. The hop is lower for short distances.

- [ ] **Step 1: Write the failing tests:**

```ts
// travel.test.ts
test("moveWithin clamps to the bounds and snaps to 3px");  // { x: -1000, y: 5 } in { -500, 50, -400, 0 } gives { x: -498, y: 0 }
test("the way home starts at the release point and ends at 0, 0");
test("the way home rises above the straight line");        // from { x: -300, y: 0 } at 0.5: y === -60

// drag.test.ts, through createReducer([drag, lookAround])
test("a grab starts at once and plants a held sign");      // active drag, signGoal PLANTED, sign steps to 10
test("a grab interrupts a routine without its exit");
test("a half open sign finishes in place");                // step 3: scrolled goes to PLANTED, not scrolled to AWAY
test("scrolling does not end a drag or bring out a sign"); // started AWAY, scroll true: signStep stays 0 until home, then HELD
test("a planted sign folds only after the mascot is home");// scroll false while dragging: PLANTED until active null, then AWAY
test("the mascot follows the pointer from where it was grabbed");
test("a grab in flight continues from the current offset");// offset unchanged by grab; next move adds only the pointer's travel
test("release goes home, lands in SQUASH and ends idle");  // last frame column 1 at { 0, 0 }, active null
test("reduced motion release is home immediately");        // offset { 0, 0 }, active null after one action
test("a second grab while held, and a release with nothing held, change nothing");
```

- [ ] **Step 2: Run `npm test`.** Expected: the new tests FAIL.
- [ ] **Step 3: Implement.** `drag`: priority 100, `immediate`, trigger event `grab`, `until: "release"`, `enter`: STRETCH 80ms; `loop`: DANGLE_LEFT 200ms, DANGLE_RIGHT 200ms; `exit`: 16 STRETCH frames of 25ms with `homeward` 1/16 to 16/16, then SQUASH 90ms with `homeward: 1`. `grab` sets `grip = offset - pointer`; `move` sets `offset = moveWithin(pointer + grip, bounds)`. Starting an `immediate` behavior clears `pending`. `grab` is accepted again once drag is in `exit`.
- [ ] **Step 4: Draw columns 5 and 6** in `mascot.svg` for `DANGLE_LEFT = { column: 5, faceX: 0, faceY: -2 }` and `DANGLE_RIGHT = { column: 6, faceX: 0, faceY: -2 }`: the STRETCH body, legs 3px tall (rows 17 to 19) moved 1px left and right, mouth a 2x2 square in `--mascot-line` at the sprite's x 9, y 11. The viewBox grows to `0 0 140 20`.
- [ ] **Step 5: Wire the pointer in `Mascot.tsx`.** Wrap arm, body and eyelids in one element translated by `view.offset`; the sign button stays outside it. The last child of the wrapper is a hit area covering the body except its left 12px, which overlap the sign button: `pointer-events-auto touch-none select-none cursor-grab active:cursor-grabbing`.
  - `pointerdown` (primary pointer, button 0): capture the pointer, remember the start in a ref.
  - `pointermove`: call `grab(start)` once the pointer is 6px away, then `move`.
  - `lostpointercapture`: call `release()` if grabbed; it also covers `pointerup` and `pointercancel`.
  - Bounds come from the untranslated outer element's `getBoundingClientRect()` and `documentElement.clientWidth` and `innerHeight`; `maxY` is 0.
- [ ] **Step 6: Verify** test, lint, build. In the browser, wide and narrow, both themes: drag by mouse and by touch emulation; with the sign held, planted, half open; grab in flight; scroll while dragging; release outside the window; a plain click does nothing; the whole visible sign still scrolls to the top; reduced motion.
- [ ] **Step 7: Commit** `Let visitors drag the mascot, which then returns to its corner` and push `dev`.
