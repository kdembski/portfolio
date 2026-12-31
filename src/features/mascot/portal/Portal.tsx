import type { PortalView } from "@/features/mascot/engine/types";

const WIDTH = 11;
const HEIGHT = 36;

/** Half of an ellipse at the left edge, one row per sprite pixel, leaving out the given border. */
function getHalfEllipse(border: number) {
  const height = HEIGHT - 2 * border;

  return Array.from({ length: height }, (_, row) => {
    const fromMiddle = (row + 0.5) / (height / 2) - 1;

    return `M0 ${border + row}h${Math.round((WIDTH - border) * Math.sqrt(1 - fromMiddle ** 2))}v1H0z`;
  }).join("");
}

/** Rings from the outer one in; the light runs through them towards the middle. */
const RINGS = [0, 2, 4, 6].map(getHalfEllipse);
const CORE = getHalfEllipse(8);

/** A portal in the edge of the window: the left one takes the thrown mascot, the right one lets it out. */
export default function Portal({ side, height, open }: PortalView) {
  const place = side === "left" ? "left-0 origin-left" : "right-0 origin-right [--portal-hue:55]";

  return (
    // 57px: the mascot's box above the bottom edge; 34.5px: the middle of the ball in that box.
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      shapeRendering="crispEdges"
      className={`pointer-events-none fixed z-40 h-27 w-8.25 -translate-y-1/2 transition-[scale] duration-200 starting:scale-0 ${place} ${open ? "scale-100" : "scale-0"}`}
      style={{ top: `calc((100% - 57px) * ${height} + 34.5px)` }}
    >
      <g transform={side === "left" ? undefined : `matrix(-1 0 0 1 ${WIDTH} 0)`}>
        {RINGS.map((ring, index) => (
          <path key={ring} className="animate-[portal_0.6s_step-end_infinite]" style={{ animationDelay: `${index * 0.15 - 0.6}s` }} d={ring} />
        ))}
        <path className="fill-(--portal-core)" d={CORE} />
      </g>
    </svg>
  );
}
