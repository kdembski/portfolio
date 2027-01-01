import assert from "node:assert/strict";
import test from "node:test";
import { CASING_HEIGHT, CASING_PATHS, FRAMES, FRONT_PATH, HEIGHT, SHADE_PATHS, WIDTH } from "@/features/mascot/portal/frames";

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

test("the casing fills every gap between the portal and the edge of the window", () => {
  const margin = (CASING_HEIGHT - HEIGHT) / 2;
  const casing = CASING_PATHS.map(({ path }) => path).join("");
  const portal = SHADE_PATHS.map(({ path }) => path).join("");

  for (let y = 0; y < CASING_HEIGHT; y++) {
    const inCasing = casing.includes(`M0 ${y}h`);
    const inPortal = portal.includes(`M0 ${y - margin}h`);

    assert.notEqual(inCasing, inPortal, `row ${y}`);
  }
});
