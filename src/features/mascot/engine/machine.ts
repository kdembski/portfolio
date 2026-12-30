import type { Behavior, BodyFrame, View } from "@/features/mascot/engine/types";
import { AWAY, getSignFrame, HELD, PLANTED } from "@/features/mascot/sign/frames";

const PHASES = ["enter", "loop", "exit"] as const;

type Phase = (typeof PHASES)[number];

interface ActiveBehavior {
  behavior: Behavior;
  phase: Phase;
  index: number;
}

export interface MascotState {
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
}

export type Action =
  | { type: "scroll"; scrolled: boolean }
  | { type: "signTick"; reducedMotion: boolean }
  | { type: "bodyTick" }
  | { type: "event"; name: string }
  /** `random` is in [0, 1). */
  | { type: "idle"; now: number; random: number };

export const initialState: MascotState = {
  scrolled: false,
  signStep: AWAY,
  signGoal: AWAY,
  active: null,
  pending: null,
  lastRunAt: {},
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

export function getView(state: MascotState): View {
  const { pose, arm, sign, at = arm, drop = 0 } = getSignFrame(state.signStep, getSignTarget(state));

  return {
    pose: state.active ? getBodyFrame(state.active).pose : pose,
    arm: state.active ? 0 : arm,
    sign: sign === undefined ? null : { column: sign, at, drop },
  };
}

export function pickRoutine(
  behaviors: Behavior[],
  lastRunAt: Record<string, number>,
  now: number,
  random: number,
): Behavior | null {
  const ready = behaviors.flatMap((behavior) => {
    const { name, trigger } = behavior;
    if (trigger.type !== "idle" || now - (lastRunAt[name] ?? -Infinity) < trigger.cooldownMs) return [];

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

  return { ...state, active: enterPhase(behavior, "enter"), pending: null, signGoal: staysAway ? AWAY : PLANTED };
}

/** Starts the pending behavior once the previous one is over and the sign is out of the hand. */
function startPending(state: MascotState): MascotState {
  if (!state.pending || state.active || state.signStep !== getSignTarget(state)) return state;

  return start(state, state.pending);
}

/** Ends the active behavior through its exit. */
function cut(state: MascotState): MascotState {
  if (!state.active || state.active.phase === "exit") return state;

  return startPending({ ...state, active: enterPhase(state.active.behavior, "exit") });
}

function advance({ behavior, phase, index }: ActiveBehavior): ActiveBehavior | null {
  if (index + 1 < behavior[phase].length) return { behavior, phase, index: index + 1 };
  if (phase === "loop" && behavior.until) return { behavior, phase, index: 0 };

  return phase === "exit" ? null : enterPhase(behavior, phase === "enter" ? "loop" : "exit");
}

export function createReducer(behaviors: Behavior[]) {
  function handleEvent(state: MascotState, name: string): MascotState {
    if (state.active?.behavior.until === name) return cut(state);

    const behavior = behaviors.find(({ trigger }) => trigger.type === "event" && trigger.name === name);
    const current = state.pending ?? state.active?.behavior;
    if (!behavior || (current && behavior.priority <= current.priority)) return state;

    return startPending(cut({ ...state, pending: behavior }));
  }

  return function reduce(state: MascotState, action: Action): MascotState {
    switch (action.type) {
      case "scroll": {
        if (action.scrolled === state.scrolled) return state;

        const next = { ...state, scrolled: action.scrolled };

        return state.active?.behavior.trigger.type === "idle" ? cut(next) : startPending(next);
      }
      case "signTick": {
        const target = getSignTarget(state);
        const signStep = action.reducedMotion ? target : state.signStep + Math.sign(target - state.signStep);

        return startPending({ ...state, signStep });
      }
      case "bodyTick":
        return state.active ? startPending({ ...state, active: advance(state.active) }) : state;
      case "event":
        return handleEvent(state, action.name);
      case "idle": {
        if (state.active || state.pending) return state;

        const pending = pickRoutine(behaviors, state.lastRunAt, action.now, action.random);
        if (!pending) return state;

        return startPending({ ...state, pending, lastRunAt: { ...state.lastRunAt, [pending.name]: action.now } });
      }
    }
  };
}
