import assert from "node:assert/strict";
import test from "node:test";
import { getTileHeight, TILE_GAP, TILE_HEIGHT } from "@/features/projects/gallery/tile-height";

const ITEMS = Array.from({ length: 5 }, () => ({ src: { width: 200, height: 100 } }));

/** Width of a row of tiles twice as wide as high. */
function getRowWidth(tiles: number, height: number) {
  return tiles * 2 * height + TILE_GAP * (tiles - 1);
}

test("the tiles shrink a little so that the last ones fill the row exactly", () => {
  const height = TILE_HEIGHT * 0.95;

  assert.ok(Math.abs(getTileHeight(ITEMS, getRowWidth(3, height)) - height) < 1e-9);
});

test("the tiles keep the full height when they would shrink too much", () => {
  assert.equal(getTileHeight(ITEMS, getRowWidth(3, TILE_HEIGHT * 0.85)), TILE_HEIGHT);
});

test("the tiles keep the full height when all of them fit in the row", () => {
  assert.equal(getTileHeight(ITEMS, getRowWidth(6, TILE_HEIGHT)), TILE_HEIGHT);
});
