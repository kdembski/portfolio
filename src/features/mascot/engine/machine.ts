import type { View } from "@/features/mascot/engine/types";
import { AWAY, getSignFrame, HELD } from "@/features/mascot/sign/frames";

export interface MascotState {
  scrolled: boolean;
  /** Place of the sign on the line from AWAY to HELD. */
  signStep: number;
}

export type Action = { type: "scroll"; scrolled: boolean } | { type: "signTick"; reducedMotion: boolean };

export const initialState: MascotState = { scrolled: false, signStep: AWAY };

export function getSignTarget(state: MascotState): number {
  return state.scrolled ? HELD : AWAY;
}

/** How long the sign's current frame lasts; null when the sign rests. */
export function getSignDelay(state: MascotState): number | null {
  const target = getSignTarget(state);

  return state.signStep === target ? null : getSignFrame(state.signStep, target).ms;
}

export function getView(state: MascotState): View {
  const { pose, arm, sign } = getSignFrame(state.signStep, getSignTarget(state));

  return { pose, arm, sign: sign === undefined ? null : { column: sign, at: arm } };
}

export function reduce(state: MascotState, action: Action): MascotState {
  switch (action.type) {
    case "scroll":
      return { ...state, scrolled: action.scrolled };
    case "signTick": {
      const target = getSignTarget(state);

      return { ...state, signStep: action.reducedMotion ? target : state.signStep + Math.sign(target - state.signStep) };
    }
  }
}
