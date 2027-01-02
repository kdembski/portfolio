import { flyOn, PORTAL_DEPTH_PX, startThrow, type Throw } from "@/features/mascot/engine/throw";
import { getPointHomeward, getPointOfLeap, moveWithin } from "@/features/mascot/engine/travel";
import type { Behavior, BodyFrame, Bounds, Point, PortalView, View } from "@/features/mascot/engine/types";
import { getPortalOffset, pickPortalHeight } from "@/features/mascot/portal/height";
import { isExitOpen, startWarp, warpOn, type Warp } from "@/features/mascot/portal/warp";
import { AWAY, getSignFrame, HELD, PLANTED } from "@/features/mascot/sign/frames";

/** Height of the line in a narrow window, as for the portals: 0 is the top of the window, 1 the bottom. */
const NARROW_LINE_HEIGHT = 1 / 2;

const PHASES = ["enter", "loop", "exit"] as const;

type Phase = (typeof PHASES)[number];

interface ActiveBehavior {
  behavior: Behavior;
  phase: Phase;
  index: number;
}

export interface MascotState {
  path: string;
  scrolled: boolean;
  /** Place of the sign on the line from AWAY through HELD to PLANTED. */
  signStep: number;
  /** Where the sign rests while a behavior is active. */
  signGoal: number;
  active: ActiveBehavior | null;
  /** Waits for the sign or for the active behavior's exit. */
  pending: Behavior | null;
  /** Time of the last pick of each routine, by name. */
  lastRunAt: Record<string, number>;
  offset: Point;
  /** What to add to the pointer to get the offset while the mascot is held. */
  grip: Point;
  releasedFrom: Point;
  /** The flight of a thrown mascot, before it heads home. */
  thrown: Throw | null;
  /** Height of the portal, kept between the drags; null until the first one. */
  portalHeight: number | null;
  /** Set from the fall into the portal until the next drag. */
  warp: Warp | null;
}

export type Action =
  | { type: "page"; path: string; now: number; reducedMotion: boolean }
  | { type: "scroll"; scrolled: boolean }
  | { type: "signTick"; reducedMotion: boolean }
  | { type: "bodyTick"; reducedMotion: boolean }
  | { type: "event"; name: string }
  /** `random` is in [0, 1). */
  | { type: "idle"; now: number; random: number }
  | { type: "grab"; pointer: Point; bounds: Bounds; random: number; reducedMotion: boolean }
  | { type: "move"; pointer: Point; bounds: Bounds }
  | { type: "release"; velocity: Point; bounds: Bounds; reducedMotion: boolean }
  | { type: "fly"; elapsedMs: number };

const HOME: Point = { x: 0, y: 0 };

export const initialState: MascotState = {
  path: "",
  scrolled: false,
  signStep: AWAY,
  signGoal: AWAY,
  active: null,
  pending: null,
  lastRunAt: {},
  offset: HOME,
  grip: HOME,
  releasedFrom: HOME,
  thrown: null,
  portalHeight: null,
  warp: null,
};

export function getSignTarget(state: MascotState): number {
  if (state.active) return state.signGoal;
  if (!state.scrolled) return AWAY;

  return state.pending ? PLANTED : HELD;
}

/** How long the sign's current frame lasts; null when the sign rests. */
export function getSignDelay(state: MascotState): number | null {
  const target = getSignTarget(state);

  return state.signStep === target ? null : getSignFrame(state.signStep, target).ms;
}

function getBodyFrame({ behavior, phase, index }: ActiveBehavior): BodyFrame {
  return behavior[phase][index];
}

/** How long the active behavior's current frame lasts; null when there is none. */
export function getBodyDelay(state: MascotState): number | null {
  return state.active && getBodyFrame(state.active).ms;
}

function getPortals({ active, portalHeight, warp }: MascotState): PortalView[] {
  const dragging = active?.behavior.until === "release";
  const portals: PortalView[] = [];

  if (portalHeight !== null) portals.push({ side: "left", height: portalHeight, open: dragging && !warp });
  if (warp && isExitOpen(warp)) portals.push({ side: "right", height: warp.height, open: dragging });

  return portals;
}

/** Whether the mascot moves on its own, with the "fly" action: thrown or between the portals. */
export function isFlying({ thrown, warp }: MascotState): boolean {
  return thrown !== null || (warp !== null && warp.leftMs > 0);
}

export function getView(state: MascotState): View {
  const { pose, arm, sign, at = arm, drop = 0 } = getSignFrame(state.signStep, getSignTarget(state));

  return {
    pose: state.thrown?.impact?.pose ?? (state.active ? getBodyFrame(state.active).pose : pose),
    offset: state.offset,
    arm: state.active ? 0 : arm,
    sign: sign === undefined ? null : { column: sign, at, drop },
    laptop: (state.active && getBodyFrame(state.active).laptop) ?? null,
    dog: (state.active && getBodyFrame(state.active).dog) ?? null,
    portals: getPortals(state),
    held: isHeld(state),
  };
}

/** Whether the path is the given page or one of its subpages. */
export function isWithin(page: string, path: string): boolean {
  return path === page || path.startsWith(`${page}/`);
}

export function pickRoutine(
  behaviors: Behavior[],
  path: string,
  lastRunAt: Record<string, number>,
  now: number,
  random: number,
): Behavior | null {
  const ready = behaviors.flatMap((behavior) => {
    const { name, trigger } = behavior;
    if (trigger.type !== "idle" || belongsElsewhere(behavior, path)) return [];
    if (now - (lastRunAt[name] ?? -Infinity) < trigger.cooldownMs) return [];

    return [{ behavior, weight: trigger.weight }];
  });

  let left = random * ready.reduce((sum, { weight }) => sum + weight, 0);

  return ready.find(({ weight }) => (left -= weight) < 0)?.behavior ?? null;
}

/** The first frame of the given phase, or of the next one that has any. */
function enterPhase(behavior: Behavior, from: Phase): ActiveBehavior | null {
  const phase = PHASES.slice(PHASES.indexOf(from)).find((candidate) => behavior[candidate].length > 0);

  return phase ? { behavior, phase, index: 0 } : null;
}

function start(state: MascotState, behavior: Behavior): MascotState {
  const staysAway = state.signStep === AWAY || (state.signStep < HELD && !state.scrolled);

  return {
    ...state,
    active: enterPhase(behavior, "enter"),
    pending: null,
    signGoal: staysAway ? AWAY : PLANTED,
  };
}

/** Starts the pending behavior once the previous one is over and the sign is out of the hand. */
function startPending(state: MascotState): MascotState {
  if (!state.pending || state.active || state.signStep !== getSignTarget(state)) return state;

  return start(state, state.pending);
}

/** Ends the active behavior through its exit, from the frame where the laptop is the same and the dog as far as now. */
function cut(state: MascotState): MascotState {
  if (!state.active || state.active.phase === "exit") return state;

  const { behavior } = state.active;
  const { laptop, dog } = getBodyFrame(state.active);
  const exit = enterPhase(behavior, "exit");
  const index = Math.max(0, behavior.exit.findIndex((frame) => frame.laptop === laptop && frame.dog?.at === dog?.at));

  return startPending({ ...state, active: exit && { ...exit, index } });
}

function advance({ behavior, phase, index }: ActiveBehavior): ActiveBehavior | null {
  if (index + 1 < behavior[phase].length) return { behavior, phase, index: index + 1 };
  if (phase === "loop" && behavior.until) return { behavior, phase, index: 0 };

  return phase === "exit" ? null : enterPhase(behavior, phase === "enter" ? "loop" : "exit");
}

function isHeld(state: MascotState) {
  return !isFlying(state) && state.active?.behavior.until === "release" && state.active.phase !== "exit";
}

/** Moves the mascot to where the active behavior's frame wants it on the way home. */
function travel(state: MascotState): MascotState {
  const homeward = state.active && getBodyFrame(state.active).homeward;

  if (typeof homeward !== "number") return state;

  const getPoint = state.warp ? getPointOfLeap : getPointHomeward;

  return { ...state, offset: getPoint(state.releasedFrom, homeward) };
}

function scroll(state: MascotState, scrolled: boolean): MascotState {
  if (scrolled === state.scrolled) return state;

  const next = { ...state, scrolled };

  return state.active?.behavior.trigger.type === "idle" ? cut(next) : startPending(next);
}

function tickSign(state: MascotState, reducedMotion: boolean): MascotState {
  const target = getSignTarget(state);
  const signStep = reducedMotion ? target : state.signStep + Math.sign(target - state.signStep);

  return startPending({ ...state, signStep });
}

function tickBody(state: MascotState, reducedMotion: boolean): MascotState {
  // With reduced motion the first loop frame stays until the event that ends the loop.
  if (reducedMotion && state.active?.phase === "loop" && state.active.behavior.until) return state;

  return state.active ? startPending(travel({ ...state, active: advance(state.active) })) : state;
}

/** Where the mascot can be held: right of the middle line, in a narrow window below the line at half of the height. */
function getReach(bounds: Bounds): Bounds {
  if (bounds.narrow) return { ...bounds, minY: getPortalOffset(NARROW_LINE_HEIGHT, bounds) };

  return { ...bounds, minX: (bounds.minX + bounds.maxX) / 2 };
}

/** Moves the held mascot up to the line; only a throw carries it further. */
function moveHeld(state: MascotState, pointer: Point, bounds: Bounds): MascotState {
  if (!isHeld(state)) return state;

  const place = { x: pointer.x + state.grip.x, y: pointer.y + state.grip.y };

  return { ...state, offset: moveWithin(place, getReach(bounds)) };
}

function belongsElsewhere(behavior: Behavior | undefined | null, path: string) {
  if (behavior?.trigger.type !== "idle" || behavior.trigger.path === undefined) return false;

  return !isWithin(behavior.trigger.path, path);
}

export function createReducer(behaviors: Behavior[]) {
  /** Ends what belongs to the previous page, then starts the routine of the new one. */
  function changePage(state: MascotState, path: string, now: number, reducedMotion: boolean): MascotState {
    const pending = belongsElsewhere(state.pending, path) ? null : state.pending;
    const moved = { ...state, path, pending };
    const next = belongsElsewhere(state.active?.behavior, path) ? cut(moved) : startPending(moved);

    const arrival = behaviors.find(({ trigger }) => trigger.type === "idle" && trigger.path !== undefined && isWithin(trigger.path, path));
    const running = arrival && next.active?.behavior === arrival && next.active.phase !== "exit";
    if (!arrival || running || reducedMotion || (next.pending && next.pending.priority >= arrival.priority)) return next;

    const waiting = { ...next, pending: arrival, lastRunAt: { ...next.lastRunAt, [arrival.name]: now } };

    return startPending(next.active?.behavior.trigger.type === "idle" ? cut(waiting) : waiting);
  }

  function handleEvent(state: MascotState, name: string): MascotState {
    if (state.active?.behavior.until === name) return cut(state);

    const behavior = behaviors.find(({ trigger }) => trigger.type === "event" && trigger.name === name);
    const current = state.pending ?? state.active?.behavior;
    const again = behavior?.immediate && state.active?.behavior === behavior && state.active.phase === "exit";
    if (!behavior || (current && behavior.priority <= current.priority && !again)) return state;

    if (behavior.immediate) return start(state, behavior);

    return startPending(cut({ ...state, pending: behavior }));
  }

  /** Ends the drag: the mascot flies back to the corner from where it is. */
  function goHome(state: MascotState): MascotState {
    return travel(handleEvent({ ...state, releasedFrom: state.offset }, "release"));
  }

  function startRoutine(state: MascotState, now: number, random: number): MascotState {
    if (state.active || state.pending) return state;

    const pending = pickRoutine(behaviors, state.path, state.lastRunAt, now, random);
    if (!pending) return state;

    return startPending({ ...state, pending, lastRunAt: { ...state.lastRunAt, [pending.name]: now } });
  }

  function grab(state: MascotState, pointer: Point, bounds: Bounds, random: number, reducedMotion: boolean): MascotState {
    const { offset } = state;
    const reach = getReach(bounds);
    if (offset.x < reach.minX || offset.y < reach.minY) return state;

    const grip = { x: offset.x - pointer.x, y: offset.y - pointer.y };
    if (state.thrown) return { ...state, thrown: null, grip };
    if (isFlying(state)) return state;

    const next = handleEvent(state, "grab");
    if (next === state) return state;

    const caught = state.active?.behavior === next.active?.behavior;
    // Caught in flight, the mascot is in its held pose already.
    const active = next.active && (caught || reducedMotion) ? enterPhase(next.active.behavior, "loop") : next.active;

    // With reduced motion there are no throws, so nothing to aim at.
    const moves = state.warp !== null || state.portalHeight === null;
    const nextHeight = moves ? pickPortalHeight(random, state.portalHeight, bounds.narrow) : state.portalHeight;
    const portalHeight = reducedMotion ? null : nextHeight;

    return { ...next, active, grip, portalHeight, warp: null };
  }

  function release(state: MascotState, velocity: Point, bounds: Bounds, reducedMotion: boolean): MascotState {
    if (!isHeld(state)) return state;
    if (reducedMotion) return startPending({ ...state, active: null, offset: HOME });

    const portalY = state.portalHeight === null ? null : getPortalOffset(state.portalHeight, bounds);
    const thrown = startThrow(state.offset, velocity, bounds, portalY);

    return thrown ? { ...state, thrown } : goHome(state);
  }

  function flyThrown(state: MascotState, flight: Throw, elapsedMs: number): MascotState {
    const { bounds, scored } = flight;
    const outside = bounds.minX - PORTAL_DEPTH_PX;
    const thrown = flyOn(flight, elapsedMs);
    if (thrown) {
      const offset = moveWithin(thrown.place, thrown.scored ? { ...bounds, minX: outside } : bounds);

      return { ...state, thrown, offset };
    }
    if (!scored) return goHome({ ...state, thrown });

    // Out of sight, the mascot moves over to the other edge.
    const height = state.portalHeight ?? 0;
    const offset = { x: bounds.maxX + PORTAL_DEPTH_PX, y: getPortalOffset(height, bounds) };

    return { ...state, thrown, warp: startWarp(height), offset };
  }

  function fly(state: MascotState, elapsedMs: number): MascotState {
    if (!isFlying(state)) return state;

    if (state.warp) {
      const warp = warpOn(state.warp, elapsedMs);

      return warp.leftMs > 0 ? { ...state, warp } : goHome({ ...state, warp });
    }

    return state.thrown ? flyThrown(state, state.thrown, elapsedMs) : state;
  }

  return function reduce(state: MascotState, action: Action): MascotState {
    switch (action.type) {
      case "page":
        return action.path === state.path ? state : changePage(state, action.path, action.now, action.reducedMotion);
      case "scroll":
        return scroll(state, action.scrolled);
      case "signTick":
        return tickSign(state, action.reducedMotion);
      case "bodyTick":
        return tickBody(state, action.reducedMotion);
      case "event":
        return handleEvent(state, action.name);
      case "idle":
        return startRoutine(state, action.now, action.random);
      case "grab":
        return grab(state, action.pointer, action.bounds, action.random, action.reducedMotion);
      case "move":
        return moveHeld(state, action.pointer, action.bounds);
      case "release":
        return release(state, action.velocity, action.bounds, action.reducedMotion);
      case "fly":
        return fly(state, action.elapsedMs);
    }
  };
}
