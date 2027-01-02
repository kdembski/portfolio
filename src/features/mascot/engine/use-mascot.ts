import { usePathname } from "next/navigation";
import { useEffect, useReducer, useSyncExternalStore } from "react";
import { behaviors } from "@/features/mascot/behaviors/all";
import {
  createReducer,
  getBodyDelay,
  getSignDelay,
  getView,
  initialState,
  isFlying,
  isWithin,
} from "@/features/mascot/engine/machine";
import { pickBetween } from "@/features/mascot/engine/random";
import type { Bounds, Point, View } from "@/features/mascot/engine/types";
import { getTranslatedPath } from "@/shared/i18n/locale";
import { prefersReducedMotion } from "@/shared/reduced-motion";

const SIGN_SCROLL_PX = 300;

/** Quiet time before a routine, picked at random between the two; shorter on a page with a routine of its own. */
const QUIET_MS = { min: 8_000, max: 20_000 };
const PAGE_QUIET_MS = { min: 3_000, max: 7_000 };

const reduce = createReducer(behaviors);

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** What the pointer does to the mascot. */
export interface MascotControls {
  grab: (pointer: Point, bounds: Bounds) => void;
  move: (pointer: Point, bounds: Bounds) => void;
  /** `velocity` is that of the swing, in screen pixels per second. */
  release: (velocity: Point, bounds: Bounds) => void;
}

interface Mascot extends MascotControls {
  view: View;
}

/** Connects the engine to the page: route, scroll, timers and the pointer. */
export function useMascot(): Mascot {
  const [state, dispatch] = useReducer(reduce, initialState);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > SIGN_SCROLL_PX, () => false);
  // Behaviors name their pages by the English path.
  const path = getTranslatedPath("en", usePathname());
  const signDelay = getSignDelay(state);
  const bodyDelay = getBodyDelay(state);
  const view = getView(state);
  const flying = isFlying(state);
  const free = !state.active && !state.pending;

  useEffect(() => {
    dispatch({ type: "page", path, now: Date.now(), reducedMotion: prefersReducedMotion() });
  }, [path]);

  useEffect(() => dispatch({ type: "scroll", scrolled }), [scrolled]);

  useEffect(() => {
    if (signDelay === null) return;

    const timer = setTimeout(() => dispatch({ type: "signTick", reducedMotion: prefersReducedMotion() }), signDelay);

    return () => clearTimeout(timer);
  }, [state.signStep, signDelay]);

  useEffect(() => {
    if (bodyDelay === null) return;

    const timer = setTimeout(() => dispatch({ type: "bodyTick", reducedMotion: prefersReducedMotion() }), bodyDelay);

    return () => clearTimeout(timer);
  }, [state.active, bodyDelay]);

  useEffect(() => {
    if (!flying) return;

    let last = performance.now();
    let frame = requestAnimationFrame(function fly(now) {
      dispatch({ type: "fly", elapsedMs: Math.max(0, now - last) });
      last = now;
      frame = requestAnimationFrame(fly);
    });

    return () => cancelAnimationFrame(frame);
  }, [flying]);

  useEffect(() => {
    if (!free) return;

    const hasOwnRoutine = behaviors.some(({ trigger }) => trigger.type === "idle" && trigger.path !== undefined && isWithin(trigger.path, path));
    const quietMs = hasOwnRoutine ? PAGE_QUIET_MS : QUIET_MS;
    let timer: ReturnType<typeof setTimeout>;

    function schedule() {
      timer = setTimeout(() => {
        if (!prefersReducedMotion()) dispatch({ type: "idle", now: Date.now(), random: Math.random() });
        schedule();
      }, pickBetween(quietMs));
    }

    schedule();

    return () => clearTimeout(timer);
  }, [free, path]);

  return {
    view,
    grab: (pointer, bounds) => dispatch({ type: "grab", pointer, bounds, random: Math.random(), reducedMotion: prefersReducedMotion() }),
    move: (pointer, bounds) => dispatch({ type: "move", pointer, bounds }),
    release: (velocity, bounds) => dispatch({ type: "release", velocity, bounds, reducedMotion: prefersReducedMotion() }),
  };
}
