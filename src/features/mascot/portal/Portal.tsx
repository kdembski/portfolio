import type { CSSProperties } from "react";
import type { PortalView } from "@/features/mascot/engine/types";
import { FRAMES, HEIGHT, SHADE_PATHS, WIDTH } from "@/features/mascot/portal/frames";

/** Where the sparks fly in from, in screen pixels from the middle of the portal, and their delays in seconds. */
const SPARKS = [
  { x: 72, y: -40, delay: 0 },
  { x: 60, y: -62, delay: 0.25 },
  { x: 84, y: 14, delay: 0.5 },
  { x: 54, y: 62, delay: 0.75 },
];

/**
 * A portal in the edge of the window: the left one takes the thrown mascot, the right one lets it out.
 * Its middle is on the edge, so half of it shows, and it covers the mascot, which sinks into it.
 */
export default function Portal({ side, height, open }: PortalView) {
  // Opening springs past its full size; closing swells for a moment, then collapses.
  const size = open
    ? "scale-100 ease-[cubic-bezier(0.3,1.7,0.6,1)]"
    : "scale-x-0 scale-y-30 ease-[cubic-bezier(0.6,-0.7,0.8,0.4)]";

  return (
    // 57px: the mascot's box above the bottom edge; 34.5px: the middle of the ball in that box.
    <div
      aria-hidden
      className={`pointer-events-none fixed z-60 h-28.5 w-12 -translate-y-1/2 transition-[scale] duration-300 starting:scale-x-0 starting:scale-y-30 ${size} ${side === "left" ? "portal -left-6" : "portal portal-out -right-6"}`}
      style={{ top: `calc((100% - 57px) * ${height} + 34.5px)` }}
    >
      <div className={`absolute inset-0 ${side === "right" ? "-scale-x-100" : ""}`}>
        {/* Light of the portal on the page and along the edge. */}
        <div className="absolute -inset-x-16 -inset-y-14 bg-[radial-gradient(closest-side,var(--portal-ring),transparent)] opacity-35" />
        <div className="absolute -inset-y-20 left-1/2 w-0.75 bg-linear-to-b from-transparent via-(--portal-rim) to-transparent" />
        <div className="absolute inset-0 overflow-hidden">
          <svg
            viewBox={`0 0 ${WIDTH * FRAMES} ${HEIGHT}`}
            shapeRendering="crispEdges"
            className="portal-flow absolute top-0 left-0 h-full max-w-none"
            style={{ width: `${FRAMES * 100}%`, animation: `portal-ring 1.2s steps(${FRAMES}) infinite` }}
          >
            {SHADE_PATHS.map(({ shade, path }) => <path key={shade} style={{ fill: `var(--portal-${shade})` }} d={path} />)}
          </svg>
        </div>
        {SPARKS.map(({ x, y, delay }) => (
          <i
            key={delay}
            className="portal-flow absolute top-1/2 left-1/2 size-0.75 bg-(--portal-ring)"
            style={{ "--spark-x": `${x}px`, "--spark-y": `${y}px`, animation: `portal-spark 1s ${delay - 1}s ease-in infinite` } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
