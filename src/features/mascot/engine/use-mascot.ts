import { useEffect, useReducer, useSyncExternalStore } from "react";
import { behaviors } from "@/features/mascot/behaviors/all";
import {
  createReducer,
  getBodyDelay,
  getSignDelay,
  getView,
  initialState,
} from "@/features/mascot/engine/machine";
import { prefersReducedMotion } from "@/features/mascot/engine/reduced-motion";
import type { View } from "@/features/mascot/engine/types";

const SIGN_SCROLL_PX = 300;

/** Quiet time before a routine, picked at random between the two. */
const ROUTINE_MIN_MS = 8_000;
const ROUTINE_MAX_MS = 20_000;

const reduce = createReducer(behaviors);

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Connects the engine to the page: scroll and timers. */
export function useMascot(): { view: View } {
  const [state, dispatch] = useReducer(reduce, initialState);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > SIGN_SCROLL_PX, () => false);
  const signDelay = getSignDelay(state);
  const bodyDelay = getBodyDelay(state);
  const free = !state.active && !state.pending;

  useEffect(() => dispatch({ type: "scroll", scrolled }), [scrolled]);

  useEffect(() => {
    if (signDelay === null) return;

    const timer = setTimeout(() => dispatch({ type: "signTick", reducedMotion: prefersReducedMotion() }), signDelay);

    return () => clearTimeout(timer);
  }, [state.signStep, signDelay]);

  useEffect(() => {
    if (bodyDelay === null) return;

    const timer = setTimeout(() => dispatch({ type: "bodyTick" }), bodyDelay);

    return () => clearTimeout(timer);
  }, [state.active, bodyDelay]);

  useEffect(() => {
    if (!free) return;

    let timer: ReturnType<typeof setTimeout>;

    function schedule() {
      timer = setTimeout(() => {
        if (!prefersReducedMotion()) dispatch({ type: "idle", now: Date.now(), random: Math.random() });
        schedule();
      }, ROUTINE_MIN_MS + Math.random() * (ROUTINE_MAX_MS - ROUTINE_MIN_MS));
    }

    schedule();

    return () => clearTimeout(timer);
  }, [free]);

  return { view: getView(state) };
}
