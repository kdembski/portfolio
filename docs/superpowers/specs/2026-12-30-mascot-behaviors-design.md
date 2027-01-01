# Mascot behaviors: design

## Intent

The mascot should keep gaining activities, routines and interactions. Today `useSignFrame` in `Mascot.tsx` knows one activity, the sign being out or put away, so every new one would add conditions and conflicts to the same component. After this change a new activity is a new file with data, plus its sprite frames.

## Goals

- A small engine that picks and plays behaviors.
- The sign as a state above the behaviors: while it is out, the mascot can plant it in the ground and do other things.
- Opening and closing the sign look and are timed exactly as today.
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
  sign/          the sign's state and frames
  behaviors/     drag.ts, look-around.ts, and the list of all of them
  sprites/       mascot.svg, sign.svg
```

## The sign

The sign is not a behavior. It is a state of its own, running alongside them:

| State | When | Looks like |
|---|---|---|
| Away | page scrolled 300px or less | no sign |
| Held | scrolled further, mascot not busy | hand holds the sign, arm level, as today |
| Planted | scrolled further, mascot busy with a behavior | sign stands in the ground, hands free |

- A behavior starting while the sign is held plants it first: the hand goes down together with the post, the arm at an angle, and then the arm pulls back. Then the behavior plays.
- When the behavior ends, the mascot reaches out and holds the sign again.
- Back near the top while the sign is planted: a routine is cut short through its `exit`, a drag runs until the mascot is home. Then the mascot takes the sign and folds it as today.
- A behavior asked for while the sign is opening or closing waits for it to finish. Drag does not wait, see below.
- Opening and closing can turn back midway, as today: their frame lists have matching steps, and reversing continues from the same step.
- The sign is the "Back to top" button both held and planted, and does not move with the mascot.
- Blinking alone does not plant the sign.

## Behaviors

A behavior has:

- `priority`: the highest one that wants to run wins. Drag, then other interactions, then routines.
- `trigger`, one of:
  - `event`: starts on a named event (grab).
  - `idle`: a routine, picked at random by `weight` when nothing else runs, with a `cooldownMs`.
    With a `path` it runs only on that page, starts on arrival and ends when the visitor leaves (the phone call on `/contact`).
- `enter`, `loop` and `exit` frames. `loop` lasts until the ending event arrives, or, for a routine, it has played once.

Rules:

- An interrupted behavior plays its `exit` before the next one starts. Drag is the exception, see below.
- Frames are drawn in three layers: body, hand with its prop, eyes. Blinking runs during every behavior.
- Routines run with the sign away and with it out; then it is planted.
- Random picks happen only in the browser after mounting, so the static HTML stays the same.

## Dragging

1. **Grab** the body with a mouse or finger. It starts after 6px of movement; less is a click and does nothing.
2. **Hold:** the mascot follows the pointer on the 3px sprite grid and stays inside the window. It crouches, springs up with its legs tucked in and wobbles into a slightly flattened ball with a surprised face. The cursor is `grabbing`.
3. **Throw:** a release in a swing sends the ball flying: slower than the pointer after a weak swing, faster after a strong one. A longer swing throws harder than a short one of the same speed. It falls, bounces off the edges of the window, squashed for a moment, lower each time, and rolls on the bottom edge. It can be caught in flight. Let go in the air without a swing, it falls and bounces the same way. Once it stops, it goes home.
   A portal at a random height of the left edge is open while the mascot is away. A throw into it takes the mascot out of the window and closes the portal. A moment later a second one opens at the same height of the right edge, the mascot jumps out of it and lands in its corner. The left portal is at another height the next time. A miss leaves it where it was. The mascot keeps its speed and goes into the portal behind its rim. A portal opens from a slit of light that springs apart in a burst of pixels, and closes back into one. A ring and a few sparks flow into the left portal and out of the right one. With reduced motion there are no portals.
4. **Way home:** after a weak release on the bottom edge, or once the fall or throw ends, it returns to the corner along an arc as a ball, gets its legs out just before the ground, lands in `SQUASH`, springs up in `STRETCH`, then `IDLE`. It can be grabbed again in flight. A cancelled pointer counts as a release.

Details:

- Drag takes the body at once. A held sign is planted at the same moment and stays in the corner while the mascot is away. A sign caught half open or half folded finishes in place: planted if the page is scrolled, away if not.
- Position is an offset from the corner. The corner itself stays in CSS, so resizing the window keeps working.
- Only the body can be dragged. The sign stays the "Back to top" button.
- `touch-action: none` applies to the body only, so a finger there does not scroll the page. Its left 12px stay with the sign's button, which overlaps them.

## Reduced motion

Handled once, in the engine: behaviors jump to their final frame, routines are off, and a released mascot is back in its corner immediately. Dragging itself still works.

## Checking it

- Picking a behavior is a pure function (state and random number in, behavior out) with a unit test for priority, cooldown and weights. The repo has no test runner; use Node's built-in one.
- By eye, in light and dark mode, on a wide and a narrow screen: sign opening, closing and reversing midway match the current version; planting and taking the sign back; drag with mouse and touch; drag with the sign held, planted and half open; scrolling to the top during a routine and during a drag; reduced motion.
- Lint and build pass.

## Order of work

1. Engine and the sign's state, with no visible change.
2. Planting the sign and taking it back, with looking around as the first routine.
3. Dragging.

## Left to the builder

Exact type and function names, the length and height of the return arc, the timing and weight of the routine, the frames of planting the sign, and the pixels of the new frames.
