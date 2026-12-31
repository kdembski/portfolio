/** Size of a portal in sprite pixels. */
export const WIDTH = 16;
export const HEIGHT = 38;

/** Frames of the ring on its way to the middle, next to each other in the paths below. */
export const FRAMES = 10;

const RIM = 0.22;
/** Share of the inside taken by the ring. */
const RING = 0.3;

const SHADES = ["rim", "ring", "core"] as const;

type Shade = (typeof SHADES)[number];

function getShade(x: number, y: number, frame: number): Shade | null {
  const across = (x + 0.5) / (WIDTH / 2) - 1;
  const down = (y + 0.5) / (HEIGHT / 2) - 1;
  const radius = Math.hypot(across, down);
  if (radius > 1) return null;
  if (radius > 1 - RIM) return "rim";

  return (radius / (1 - RIM) + frame / FRAMES) % 1 < RING ? "ring" : "core";
}

function getPath(shade: Shade) {
  let path = "";

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH * FRAMES; x++) {
      if (getShade(x % WIDTH, y, Math.floor(x / WIDTH)) === shade) path += `M${x} ${y}h1v1h-1z`;
    }
  }

  return path;
}

export const SHADE_PATHS = SHADES.map((shade) => ({ shade, path: getPath(shade) }));
