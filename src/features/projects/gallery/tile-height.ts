export const TILE_HEIGHT = 192;
// How far the tiles may shrink to avoid a short last step of the slider.
const MIN_TILE_HEIGHT = TILE_HEIGHT * 0.9;
export const TILE_GAP = 12;

// The largest height at which the last tiles fill the row exactly, so the slider ends at the start of a tile;
// the full height when that would shrink the tiles too much.
export function getTileHeight(items: { src: { width: number; height: number } }[], rowWidth: number): number {
  const heights = items.map((_, i) => {
    const lastTiles = items.slice(i);
    const widthPerHeight = lastTiles.reduce((sum, { src }) => sum + src.width / src.height, 0);
    return (rowWidth - TILE_GAP * (lastTiles.length - 1)) / widthPerHeight;
  });
  const height = Math.max(...heights.filter((height) => height <= TILE_HEIGHT));
  return height >= MIN_TILE_HEIGHT ? height : TILE_HEIGHT;
}
