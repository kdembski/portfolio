/** Size of a portal in sprite pixels. */
export const WIDTH = 8;
export const HEIGHT = 38;

/** Frames of the ring on its way to the middle, next to each other in the paths below. */
export const FRAMES = 10;

const RIM = 0.22;
/** Share of the inside taken by the ring. */
const RING = 0.3;

const SHADES = ["rim", "ring", "core"] as const;

type Shade = (typeof SHADES)[number];

interface Pixel {
  shade: Shade | null;
  /** On the rim at the edge of the window, by the middle: it covers a mascot passing through, not one falling past. */
  front: boolean;
}

function getPixel(x: number, y: number, frame: number): Pixel {
  const across = (x + 0.5) / (WIDTH / 2) - 1;
  const down = (y + 0.5) / (HEIGHT / 2) - 1;
  const radius = Math.hypot(across, down);
  if (radius > 1) return { shade: null, front: false };
  if (radius > 1 - RIM) return { shade: "rim", front: across < 0 && Math.abs(down) < 0.5 };

  return { shade: (radius / (1 - RIM) + frame / FRAMES) % 1 < RING ? "ring" : "core", front: false };
}

function getPath(width: number, height: number, isDrawn: (x: number, y: number) => boolean) {
  let path = "";

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (isDrawn(x, y)) path += `M${x} ${y}h1v1h-1z`;
    }
  }

  return path;
}

function getFramesPath(isDrawn: (pixel: Pixel) => boolean) {
  return getPath(WIDTH * FRAMES, HEIGHT, (x, y) => isDrawn(getPixel(x % WIDTH, y, Math.floor(x / WIDTH))));
}

export const SHADE_PATHS = SHADES.map((shade) => ({ shade, path: getFramesPath((pixel) => pixel.shade === shade) }));
export const FRONT_PATH = getFramesPath(({ front }) => front);

/** Size in sprite pixels of the metal casing that joins the portal to the edge of the window. */
export const CASING_WIDTH = 10;
export const CASING_HEIGHT = 44;

/** Rows of the casing above the portal, and as many below it. */
const CASING_MARGIN = (CASING_HEIGHT - HEIGHT) / 2;

const BOLTS = [{ x: 1, y: 2 }, { x: 1, y: CASING_HEIGHT - 3 }];

const METALS = ["bolt", "shine", "metal", "shade"] as const;

type Metal = (typeof METALS)[number];

function isPortal(x: number, y: number) {
  return x >= 0 && getPixel(x, y - CASING_MARGIN, 0).shade !== null;
}

/** Flat along the edge of the window, as an ellipse around the portal on the other side. */
function isCasing(x: number, y: number) {
  if (y < 0 || y >= CASING_HEIGHT || isPortal(x, y)) return false;

  const middle = WIDTH / 2;
  const across = (x + 0.5 - middle) / (CASING_WIDTH - middle);
  const down = (y + 0.5) / (CASING_HEIGHT / 2) - 1;

  return x < middle || Math.hypot(across, down) <= 1;
}

function getMetal(x: number, y: number): Metal | null {
  if (!isCasing(x, y)) return null;
  if (BOLTS.some((bolt) => bolt.x === x && bolt.y === y)) return "bolt";

  const isOutside = (column: number, row: number) => !isCasing(column, row) && !isPortal(column, row);
  if (isOutside(x, y - 1) || isOutside(x + 1, y)) return "shine";

  const touchesPortal = isPortal(x - 1, y) || isPortal(x + 1, y) || isPortal(x, y - 1) || isPortal(x, y + 1);

  return touchesPortal || isOutside(x, y + 1) ? "shade" : "metal";
}

export const CASING_PATHS = METALS.map((metal) => ({
  metal,
  path: getPath(CASING_WIDTH, CASING_HEIGHT, (x, y) => getMetal(x, y) === metal),
}));
