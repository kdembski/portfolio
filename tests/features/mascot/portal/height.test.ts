import assert from "node:assert/strict";
import test from "node:test";
import { pickPortalHeight } from "@/features/mascot/portal/height";

const RANDOMS = [0, 0.25, 0.5, 0.75, 0.999];

test("the portal stays away from the top and the bottom and moves by a visible distance", () => {
  for (const random of RANDOMS) {
    const first = pickPortalHeight(random, null);

    for (const height of RANDOMS.map((next) => pickPortalHeight(next, first))) {
      assert.ok(height >= 0.15 && height <= 0.85, `${height}`);
      assert.ok(Math.abs(height - first) > 0.149, `${first}, ${height}`);
    }
  }
});
