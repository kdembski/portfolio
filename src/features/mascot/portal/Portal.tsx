import type { CSSProperties, ReactNode } from "react";
import type { PortalView } from "@/features/mascot/engine/types";
import { FRAMES, FRONT_PATH, HEIGHT, SHADE_PATHS, WIDTH } from "@/features/mascot/portal/frames";

/** Where the sparks fly in from, in screen pixels from the middle of the portal, and their delays in seconds. */
const SPARKS = [
  { x: 72, y: -40, delay: 0 },
  { x: 60, y: -62, delay: 0.25 },
  { x: 84, y: 14, delay: 0.5 },
  { x: 54, y: 62, delay: 0.75 },
];

function Frames({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        viewBox={`0 0 ${WIDTH * FRAMES} ${HEIGHT}`}
        shapeRendering="crispEdges"
        className="portal-flow absolute top-0 left-0 h-full max-w-none"
        style={{ width: `${FRAMES * 100}%`, animation: `portal-ring 1.2s steps(${FRAMES}) infinite` }}
      >
        {children}
      </svg>
    </div>
  );
}

/** A portal at the edge of the window: the left one takes the thrown mascot, the right one lets it out. */
export default function Portal({ side, height, open }: PortalView) {
  // Opening springs past its full size; closing swells for a moment, then collapses.
  const size = open
    ? "scale-100 duration-300 ease-[cubic-bezier(0.3,1.7,0.6,1)]"
    : "scale-x-0 scale-y-30 duration-300 ease-[cubic-bezier(0.6,-0.7,0.8,0.4)]";
  const layer = `pointer-events-none fixed h-28.5 w-12 -translate-y-1/2 transition-[scale] starting:scale-x-0 starting:scale-y-30 ${size} ${side === "left" ? "portal left-0" : "portal portal-out right-0"}`;
  // 57px: the mascot's box above the bottom edge; 34.5px: the middle of the ball in that box.
  const style = { top: `calc((100% - 57px) * ${height} + 34.5px)` };

  return (
    <>
      <div aria-hidden className={`${layer} z-40 drop-shadow-[0_0_8px_var(--portal-ring)]`} style={style}>
        <div className={`absolute inset-0 ${side === "right" ? "-scale-x-100" : ""}`}>
          <Frames>
            {SHADE_PATHS.map(({ shade, path }) => <path key={shade} style={{ fill: `var(--portal-${shade})` }} d={path} />)}
          </Frames>
          {SPARKS.map(({ x, y, delay }) => (
            <i
              key={delay}
              className="portal-flow absolute top-1/2 left-1/2 size-0.75 bg-(--portal-ring)"
              style={{ "--spark-x": `${x}px`, "--spark-y": `${y}px`, animation: `portal-spark 1s ${delay - 1}s ease-in infinite` } as CSSProperties}
            />
          ))}
        </div>
      </div>
      {/* Half of the rim over the mascot, so that it goes into the portal and not under it. */}
      <div aria-hidden className={`${layer} z-60`} style={style}>
        <div className={`absolute inset-0 ${side === "right" ? "-scale-x-100" : ""}`}>
          <Frames>
            <path className="fill-(--portal-rim)" d={FRONT_PATH} />
          </Frames>
        </div>
      </div>
    </>
  );
}
