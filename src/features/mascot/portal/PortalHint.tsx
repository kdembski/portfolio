import { useEffect, useState } from "react";
import type { Point } from "@/features/mascot/engine/types";

const STORAGE_KEY = "portalHinted";

const DOTS = 30;
/** Top of the arc above the straight line to the portal, in screen pixels. */
const ARC_PX = 120;

/** Places of the dots on the way from the mascot (0) to the portal (1), both ends left out. */
const STEPS = Array.from({ length: DOTS }, (_, index) => (index + 1) / (DOTS + 1));

/** Blocked storage throws on every access; the hint stays hidden then. */
function wasHinted() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return true;
  }
}

/** 30px and 34.5px: the middle of the ball in the mascot's box; 57px: that box above the bottom edge; 12px: the middle of the portal. */
function getPlace(step: number, { x, y }: Point, height: number) {
  const left = 1 - step;
  const lift = 4 * ARC_PX * step * left;

  return {
    left: `calc((var(--mascot-left) + ${30 + x}px) * ${left} + ${12 * step}px)`,
    top: `max(8px, (100% - 57px) * ${left + height * step} + ${34.5 + y * left - lift}px)`,
  };
}

interface PortalHintProps {
  /** Offset of the held mascot. */
  offset: Point;
  /** Height of the portal. */
  height: number;
}

/** Dots running along an arc from the held mascot to the portal, for a moment, the first time the visitor picks it up. */
export default function PortalHint({ offset, height }: PortalHintProps) {
  const [hinted] = useState(wasHinted);

  useEffect(() => {
    if (!hinted) localStorage.setItem(STORAGE_KEY, "true");
  }, [hinted]);

  if (hinted) return null;

  return (
    <div aria-hidden className="portal pointer-events-none fixed inset-0 z-40 animate-[portal-hint_5s_both]">
      {STEPS.map((step) => (
        <i
          key={step}
          className="absolute size-1.5 -translate-1/2 bg-(--portal-ring)"
          style={{ ...getPlace(step, offset, height), animation: `portal-hint-dot 1s ${step - 1}s linear infinite` }}
        />
      ))}
    </div>
  );
}
