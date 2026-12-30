import assert from "node:assert/strict";
import test from "node:test";
import { getAirBodyRows } from "@/features/mascot/engine/air-body";

const HIP_ROW = 16;

function getShift(x: number, row: number) {
  const find = (rows: ReturnType<typeof getAirBodyRows>) => rows.find((part) => part.y === row)!.x;

  return find(getAirBodyRows({ x, y: 0 })) - find(getAirBodyRows({ x: 0, y: 0 }));
}

test("the lower the row, the more it swings; the face stays in place", () => {
  assert.equal(getShift(4, 8), 0);
  assert.equal(getShift(4, 11), 0);
  assert.equal(getShift(4, 14), 1);
  assert.equal(getShift(4, HIP_ROW), 2);
  assert.equal(getShift(4, 19), 4);
  assert.equal(getShift(-4, HIP_ROW), -2);
});

test("every row touches the one above in any swing", () => {
  for (const x of [-4, -2.5, 0, 1.5, 4]) {
    for (const y of [-1, 0, 1, 2]) {
      const rows = getAirBodyRows({ x, y });

      for (const part of rows.filter((row) => row.y > rows[0].y)) {
        const touches = rows.some((above) => {
          return above.y === part.y - 1 && above.x < part.x + part.width && part.x < above.x + above.width;
        });
        assert.ok(touches, `x ${x}, y ${y}, row ${part.y}`);
      }
    }
  }
});

test("a stretched mascot gets a longer belly and longer legs", () => {
  const getBottom = (y: number) => Math.max(...getAirBodyRows({ x: 0, y }).map((row) => row.y));

  assert.deepEqual([getBottom(-1), getBottom(0), getBottom(2)], [18, 19, 21]);
  assert.equal(getAirBodyRows({ x: 0, y: 2 }).filter((row) => row.width === 14).length, 6);
});
