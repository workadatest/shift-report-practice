#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { parseShifts, totalsByEmployee } from "../src/report.js";

const args = process.argv.slice(2);

const sample = new URL("../data/shifts.csv", import.meta.url);
const totals = totalsByEmployee(parseShifts(readFileSync(args[0] ?? sample, "utf8")));
for (const [employee, hours] of Object.entries(totals)) {
  console.log(`${employee}: ${hours.toFixed(2)} h`);
}
