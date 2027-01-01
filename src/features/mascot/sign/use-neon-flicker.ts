import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/features/mascot/engine/reduced-motion";

/** Ranges that every flicker picks from at random: the time before it, then its two blinks and the gap between them. */
const QUIET_MS = { min: 5_000, max: 10_000 };
const FIRST_BLINK_MS = { min: 40, max: 80 };
const GAP_MS = { min: 150, max: 250 };
const SECOND_BLINK_MS = { min: 100, max: 300 };

/** Two equal keyframes: dim for the whole blink, without a transition. */
const DIM: Keyframe[] = [{ filter: "brightness(0.4)" }, { filter: "brightness(0.4)" }];

function pickBetween({ min, max }: { min: number; max: number }) {
  return min + Math.random() * (max - min);
}

function flicker(tube: Element) {
  const firstBlink = pickBetween(FIRST_BLINK_MS);

  tube.animate(DIM, { duration: firstBlink });
  tube.animate(DIM, { delay: firstBlink + pickBetween(GAP_MS), duration: pickBetween(SECOND_BLINK_MS) });
}

/** While the sign is lit, one random `data-neon` element inside the returned ref flickers now and then. */
export function useNeonFlicker<T extends HTMLElement>(lit: boolean) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!lit) return;

    let timer: ReturnType<typeof setTimeout>;

    function schedule() {
      timer = setTimeout(() => {
        const tubes = ref.current?.querySelectorAll("[data-neon]");
        if (tubes?.length && !prefersReducedMotion()) flicker(tubes[Math.floor(Math.random() * tubes.length)]);

        schedule();
      }, pickBetween(QUIET_MS));
    }

    schedule();

    return () => clearTimeout(timer);
  }, [lit]);

  return ref;
}
