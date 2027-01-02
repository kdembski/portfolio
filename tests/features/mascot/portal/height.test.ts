import assert from "node:assert/strict";
import test from "node:test";
import { pickPortalHeight } from "@/features/mascot/portal/height";

const RANDOMS = [0, 0.25, 0.5, 0.75, 0.999];

test("the portal stays away from the top and the bottom and moves by a visible distance", () => {
  for (const random of RANDOMS) {
    const first = pickPortalHeight(random, null, false);

    for (const height of RANDOMS.map((next) => pickPortalHeight(next, first, false))) {
      assert.ok(height >= 0.15 && height <= 0.85, `${height}`);
      assert.ok(Math.abs(height - first) > 0.149, `${first}, ${height}`);
    }
  }
});

test("in a narrow window the portal stays in the top third, also after the window was wide", () => {
  for (const previous of [null, 0.11, 0.2, 0.85]) {
    for (const height of RANDOMS.map((random) => pickPortalHeight(random, previous, true))) {
      assert.ok(height >= 0.11 && height <= 0.23, `${previous}, ${height}`);
    }
  }
});
