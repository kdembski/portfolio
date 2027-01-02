import type { CSSProperties, ReactNode } from "react";
import type { PortalView } from "@/features/mascot/engine/types";
import {
  CASING_HEIGHT,
  CASING_PATHS,
  CASING_WIDTH,
  FRAMES,
  FRONT_PATH,
  HEIGHT,
  SHADE_PATHS,
  WIDTH,
} from "@/features/mascot/portal/frames";

/** Where the sparks fly in from, in screen pixels from the middle of the portal, and their delays in seconds. */
const SPARKS = [
  { x: 72, y: -40, delay: 0 },
  { x: 60, y: -62, delay: 0.25 },
  { x: 84, y: 14, delay: 0.5 },
  { x: 54, y: 62, delay: 0.75 },
];

const GLOW = "drop-shadow-[0_0_8px_var(--portal-ring)]";
/** The glow and the sparks reach past the casing, so they fade in only after the 0.45s of opening. */
const GLOW_IN = "transition-[filter] delay-450 duration-300 starting:drop-shadow-none";
const SPARKS_IN = "transition-opacity delay-450 duration-300 starting:opacity-0";

function getTarget({ x, y }: { x: number; y: number }) {
  return { "--spark-x": `${x}px`, "--spark-y": `${y}px` } as CSSProperties;
}

function Frames({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        viewBox={`0 0 ${WIDTH * FRAMES} ${HEIGHT}`}
        shapeRendering="crispEdges"
        className="portal-flow absolute top-0 left-0 h-full max-w-none"
        style={{
          "--last-frame": `${(1 / FRAMES - 1) * 100}%`,
          width: `${FRAMES * 100}%`,
          animation: `portal-ring 1.2s steps(${FRAMES}, jump-none) infinite`,
        } as CSSProperties}
      >
        {children}
      </svg>
    </div>
  );
}

/** A portal at the edge of the window: the left one takes the thrown mascot, the right one lets it out. */
export default function Portal({ side, height, open }: PortalView) {
  const place = `pointer-events-none fixed h-28.5 w-6 -translate-y-1/2 ${side === "left" ? "portal left-0" : "portal portal-out right-0 -scale-x-100"}`;
  // 57px: the mascot's box above the bottom edge; 34.5px: the middle of the ball in that box.
  const style = { top: `calc((100% - 57px) * ${height} + 34.5px)` };
  const shape = `absolute inset-0 ${open ? "animate-[portal-open_0.45s_both]" : "animate-[portal-close_0.45s_both]"}`;

  return (
    <>
      <div aria-hidden className={`${place} z-40`} style={style}>
        <div className={`${shape} ${open ? `${GLOW} ${GLOW_IN}` : ""}`}>
          <Frames>
            {SHADE_PATHS.map(({ shade, path }) => <path key={shade} style={{ fill: `var(--portal-${shade})` }} d={path} />)}
          </Frames>
          {/* The slit of light the portal opens from and closes to. */}
          <div key={String(open)} className={`absolute inset-0 rounded-[50%] bg-(--portal-slit) ${open ? "animate-[portal-slit_0.45s_both]" : "animate-[portal-slit_0.45s_reverse_both]"}`} />
        </div>
        {/* 3 sprite pixels taller than the portal at each end. */}
        <svg
          viewBox={`0 0 ${CASING_WIDTH} ${CASING_HEIGHT}`}
          shapeRendering="crispEdges"
          key={`casing ${open}`}
          className={`absolute -top-2.25 left-0 h-33 w-7.5 max-w-none ${open ? "animate-[casing-open_0.2s_step-end_both]" : "animate-[casing-close_0.45s_step-end_both]"}`}
        >
          {CASING_PATHS.map(({ metal, path }) => <path key={metal} style={{ fill: `var(--casing-${metal})` }} d={path} />)}
        </svg>
        {open && (
          <div className={`${shape} ${GLOW} ${SPARKS_IN}`}>
            {SPARKS.map((spark) => (
              <i
                key={spark.delay}
                className="portal-flow absolute top-1/2 left-1/2 size-0.75 bg-(--portal-ring)"
                style={{ ...getTarget(spark), animation: `portal-spark 1s ${spark.delay - 1}s ease-in infinite` }}
              />
            ))}
          </div>
        )}
      </div>
      {/* Part of the rim over the mascot, so that it goes into the portal and not under it. */}
      <div aria-hidden className={`${place} z-60`} style={style}>
        <div className={shape}>
          <Frames>
            <path className="fill-(--portal-rim)" d={FRONT_PATH} />
          </Frames>
        </div>
      </div>
    </>
  );
}
