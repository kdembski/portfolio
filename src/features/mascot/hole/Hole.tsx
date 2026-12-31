import type { View } from "@/features/mascot/engine/types";

/** Half of an ellipse at the left edge, in sprite pixels: one row per pixel of the height. */
function getHalfEllipse(width: number, height: number, top: number) {
  return Array.from({ length: height }, (_, row) => {
    const fromMiddle = (row + 0.5) / (height / 2) - 1;

    return `M0 ${top + row}h${Math.round(width * Math.sqrt(1 - fromMiddle ** 2))}v1H0z`;
  }).join("");
}

const RIM = getHalfEllipse(10, 34, 0);
const INSIDE = getHalfEllipse(8, 30, 2);

/** The hole in the left edge of the window to throw the mascot into. */
export default function Hole({ height, open }: NonNullable<View["hole"]>) {
  return (
    // 57px: the mascot's box above the bottom edge; 34.5px: the middle of the ball in that box.
    <svg
      aria-hidden
      viewBox="0 0 10 34"
      shapeRendering="crispEdges"
      className={`pointer-events-none fixed left-0 z-40 h-25.5 w-7.5 origin-left -translate-y-1/2 transition-[scale] duration-200 starting:scale-0 ${open ? "scale-100" : "scale-0"}`}
      style={{ top: `calc((100% - 57px) * ${height} + 34.5px)` }}
    >
      <path className="fill-(--hole-rim)" d={RIM} />
      <path className="fill-(--hole-inside)" d={INSIDE} />
    </svg>
  );
}
