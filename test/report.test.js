import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseShifts, totalsByEmployee } from "../src/report.js";

const csv = readFileSync(new URL("../data/shifts.csv", import.meta.url), "utf8");

test("parses every shift", () => {
  assert.equal(parseShifts(csv).length, 5);
});

test("adds up hours per employee", () => {
  assert.deepEqual(totalsByEmployee(parseShifts(csv)), {
    "Demo Worker A": 12.5,
    "Demo Worker B": 16.25,
    "Demo Worker C": 5.75,
  });
});
