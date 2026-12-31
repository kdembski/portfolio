/** Size of a portal in sprite pixels. */
export const WIDTH = 16;
export const HEIGHT = 38;

/** Frames of one turn of the swirl, next to each other in the paths below. */
export const FRAMES = 10;

const RIM = 0.22;
const CORE = 0.3;
const ARMS = 2;
/** Turns an arm of the swirl makes on its way to the middle. */
const TWIST = 1.1;
/** How much the edge waves, and in how many waves. */
const WAVE = 0.05;
const WAVES = 5;

/** From the brightest to the darkest. */
export const SHADES = ["rim", "light", "mid", "deep", "core"] as const;

type Shade = (typeof SHADES)[number];

interface Pixel {
  shade: Shade | null;
  /** On the rim's half at the edge of the window, which covers a mascot passing through. */
  front: boolean;
}

function getPixel(x: number, y: number, frame: number): Pixel {
  const across = (x + 0.5) / (WIDTH / 2) - 1;
  const down = (y + 0.5) / (HEIGHT / 2) - 1;
  const radius = Math.hypot(across, down);
  const turn = Math.atan2(down, across) / (2 * Math.PI);
  const time = frame / FRAMES;
  const edge = 1 - WAVE + WAVE * Math.sin(2 * Math.PI * (WAVES * turn + time));

  if (radius > edge) return { shade: null, front: false };
  if (radius > edge - RIM) return { shade: "rim", front: across < 0 };
  if (radius < CORE) return { shade: "core", front: false };

  const phase = ARMS * turn + TWIST * radius + time;
  const shades = ["light", "mid", "deep", "core"] as const;

  return { shade: shades[Math.floor((phase - Math.floor(phase)) * shades.length)], front: false };
}

function getPath(isDrawn: (pixel: Pixel) => boolean) {
  let path = "";

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH * FRAMES; x++) {
      if (isDrawn(getPixel(x % WIDTH, y, Math.floor(x / WIDTH)))) path += `M${x} ${y}h1v1h-1z`;
    }
  }

  return path;
}

export const SHADE_PATHS = SHADES.map((shade) => ({ shade, path: getPath((pixel) => pixel.shade === shade) }));
export const FRONT_PATH = getPath(({ front }) => front);
