import { useEffect, useReducer, useSyncExternalStore } from "react";
import { getSignDelay, getView, initialState, reduce } from "@/features/mascot/engine/machine";
import type { View } from "@/features/mascot/engine/types";
import { prefersReducedMotion } from "@/features/mascot/engine/reduced-motion";

const SIGN_SCROLL_PX = 300;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Connects the engine to the page: scroll and timers. */
export function useMascot(): { view: View } {
  const [state, dispatch] = useReducer(reduce, initialState);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > SIGN_SCROLL_PX, () => false);
  const signDelay = getSignDelay(state);

  useEffect(() => dispatch({ type: "scroll", scrolled }), [scrolled]);

  useEffect(() => {
    if (signDelay === null) return;

    const timer = setTimeout(() => dispatch({ type: "signTick", reducedMotion: prefersReducedMotion() }), signDelay);

    return () => clearTimeout(timer);
  }, [state.signStep, signDelay]);

  return { view: getView(state) };
}
