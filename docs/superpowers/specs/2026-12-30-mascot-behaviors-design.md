# Mascot behaviors: design

## Intent

The mascot should keep gaining activities, routines and interactions. Today `useSignFrame` in `Mascot.tsx` knows one activity, the sign being out or put away, so every new one would add conditions and conflicts to the same component. After this change a new activity is a new file with data, plus its sprite frames.

## Goals

- A small engine that picks and plays behaviors.
- The sign moved onto the engine, looking and timed exactly as today.
- One interaction: dragging the mascot, which then returns to its corner.
- One idle routine: looking around.

## Non-goals

- Walking around the page. The mascot lives in its corner; only dragging moves it, temporarily.
- New dependencies.
- Any reaction to a plain click on the body.

## Failure even if it works

- The mascot covers content or gets in the way of reading when nobody touches it.
- Routines so frequent or random that they distract.

## Approaches

| Approach | Gains | Costs |
|---|---|---|
| **A. Behaviors as data + own engine (picked)** | New activity is one file, no dependency, current sprites stay | We write the engine |
| B. XState | Ready, formal transitions | A dependency; priorities and weighted picks are still ours |
| C. Rive | Visual editor, smooth animation | A runtime to download, everything redrawn, poor fit for pixel art |

A was picked because the mascot is small pixel art with frame lists already in place.

## Structure

```
src/features/mascot/
  Mascot.tsx     draws the current frame, passes pointer events to the engine
  mascot.css
  engine/        picking a behavior, playing its frames
  behaviors/     sign.ts, drag.ts, look-around.ts, and the list of all of them
  sprites/       mascot.svg, sign.svg
```

## Behaviors

A behavior has:

- `priority`: the highest one that wants to run wins. Drag, then sign, then other interactions, then routines.
- `trigger`, one of:
  - `condition`: runs while true (scrolled past 300px).
  - `event`: starts on a named event (grab).
  - `idle`: a routine, picked at random by `weight` when nothing else runs, with a `cooldownMs`.
- `enter`, `loop` and `exit` frames. `loop` lasts until the condition ends, the ending event arrives, or, for a routine, it has played once.

Rules:

- An interrupted behavior plays its `exit` before the next one starts. Drag is the exception, see below.
- The sign can turn back midway, as today: `enter` and `exit` have matching steps, and reversing continues from the same step.
- Frames are drawn in three layers: body, hand with its prop, eyes. Blinking runs during every behavior.
- No routines while the sign is out.
- Random picks happen only in the browser after mounting, so the static HTML stays the same.

## Dragging

1. **Grab** the body with a mouse or finger. It starts after 6px of movement; less is a click and does nothing.
2. **Hold:** the mascot follows the pointer on the 3px sprite grid and stays inside the window. It shows `STRETCH`, then a new frame with dangling legs and a surprised face. The cursor is `grabbing`.
3. **Release:** it returns to the corner along an arc, lands in `SQUASH`, then `IDLE`. It can be grabbed again in flight. A cancelled pointer counts as a release.

Details:

- Drag takes the body at once. If the sign is out, the hand layer folds it at the same time. Once home, the sign opens again if the page is still scrolled.
- Position is an offset from the corner. The corner itself stays in CSS, so resizing the window keeps working.
- Only the body can be dragged. The sign stays the "Back to top" button.
- `touch-action: none` applies to the 60x60px body only, so a finger there does not scroll the page.

## Reduced motion

Handled once, in the engine: behaviors jump to their final frame, routines are off, and a released mascot is back in its corner immediately. Dragging itself still works.

## Checking it

- Picking a behavior is a pure function (state and random number in, behavior out) with a unit test for priority, cooldown and weights. The repo has no test runner; use Node's built-in one.
- By eye, in light and dark mode, on a wide and a narrow screen: sign opening, closing and reversing midway match the current version; drag with mouse and touch; drag with the sign out; reduced motion.
- Lint and build pass.

## Order of work

1. Engine, with the sign moved onto it and no visible change.
2. Dragging.
3. Looking around.

## Left to the builder

Exact type and function names, the length and height of the return arc, the timing and weight of the routine, and the pixels of the new frames.
