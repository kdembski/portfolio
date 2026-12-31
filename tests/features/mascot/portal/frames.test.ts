import assert from "node:assert/strict";
import test from "node:test";
import { FRAMES, FRONT_PATH, SHADE_PATHS, WIDTH } from "@/features/mascot/portal/frames";

function getPixels(path: string) {
  return [...path.matchAll(/M(\d+) (\d+)/g)].map(([, x, y]) => ({ x: Number(x), y: Number(y) }));
}

test("every frame has all the shades and differs from the next one", () => {
  const frames = Array.from({ length: FRAMES }, (_, frame) => {
    return SHADE_PATHS.map(({ path }) => {
      return getPixels(path).filter(({ x }) => Math.floor(x / WIDTH) === frame).map(({ x, y }) => `${x % WIDTH} ${y}`).join();
    });
  });

  assert.ok(frames.flat().every((pixels) => pixels !== ""));
  assert.equal(new Set(frames.map((shades) => shades.join("|"))).size, FRAMES);
});

test("only the half of the rim at the edge covers the mascot", () => {
  assert.ok(getPixels(FRONT_PATH).every(({ x }) => x % WIDTH < WIDTH / 2));
});
