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

/** Where the pixels of the burst fly to when the portal opens or closes. */
const BURST = [
  { x: 48, y: -78 },
  { x: 78, y: -36 },
  { x: 60, y: 6 },
  { x: 84, y: 42 },
  { x: 42, y: 84 },
  { x: -48, y: -72 },
  { x: -66, y: 12 },
  { x: -42, y: 78 },
];

const GLOW = "drop-shadow-[0_0_8px_var(--portal-ring)]";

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
        <div className={`${shape} ${GLOW}`}>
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
          className={`absolute -top-2.25 left-0 h-33 w-7.5 max-w-none ${open ? "animate-[portal-casing_0.25s_ease-out_both]" : "animate-[portal-casing_0.25s_0.35s_ease-out_reverse_both]"}`}
        >
          {CASING_PATHS.map(({ metal, path }) => <path key={metal} style={{ fill: `var(--casing-${metal})` }} d={path} />)}
        </svg>
        <div className={`${shape} ${GLOW}`}>
          {SPARKS.map((spark) => (
            <i
              key={spark.delay}
              className="portal-flow absolute top-1/2 left-1/2 size-0.75 bg-(--portal-ring)"
              style={{ ...getTarget(spark), animation: `portal-spark 1s ${spark.delay - 1}s ease-in infinite` }}
            />
          ))}
        </div>
        {/* On opening once the slit bursts, on closing once the light goes out. */}
        <div key={`burst ${open}`}>
          {BURST.map((target) => (
            <i
              key={target.x}
              className="absolute top-1/2 left-1/2 size-1.5 bg-(--portal-ring)"
              style={{ ...getTarget(target), animation: `portal-burst 0.5s ${open ? 0.18 : 0.4}s ease-out both` }}
            />
          ))}
        </div>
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
