import type { Point } from "@/features/mascot/engine/types";

interface Row {
  x: number;
  y: number;
  width: number;
}

/** First row of the body in the air, in sprite pixels like everything below. */
const TOP = 4;

/** The egg as [x, width], one per row. The belly repeats its last row when the mascot stretches. */
const HEAD_AND_BELLY = [[7, 6], [6, 8], [5, 10], [4, 12], [4, 12], [3, 14], [3, 14], [3, 14], [3, 14], [3, 14]];
const BOTTOM = [[4, 12], [4, 12], [5, 10]];

const LEG_X = [4, 13];
const LEG_WIDTH = 3;

/** Row of the feet hanging straight down. */
const FEET = 19;

/** Row where the bend starts; above it is the face. */
const BEND_START = 9;

/** The mascot in the air without its face: one curve from the belly to the feet, which are swung by the given distance. */
export function getAirBodyRows(swing: Point): Row[] {
  const feet = FEET + Math.round(swing.y);
  const stretch = Math.max(0, Math.round(swing.y / 2));
  const belly = Array.from({ length: stretch }, () => HEAD_AND_BELLY[HEAD_AND_BELLY.length - 1]);
  const body = [...HEAD_AND_BELLY, ...belly, ...BOTTOM].map(([x, width], index) => ({ x, y: TOP + index, width }));

  const hips = TOP + body.length - 1;
  const legs = Array.from({ length: feet - hips + 1 }, (_, index) => {
    return LEG_X.map((x) => ({ x, y: hips + index, width: LEG_WIDTH }));
  }).flat();

  return [...body, ...legs].map((row) => {
    const depth = Math.max(0, row.y - BEND_START) / (feet - BEND_START);

    return { ...row, x: row.x + Math.round(swing.x * depth ** 2) };
  });
}
