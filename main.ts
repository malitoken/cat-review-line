// One-liner entry for the "One-Star Review, Written by the Cat" bounty on
// make.fun. A house cat reviews its owner's work-from-home setup: the food
// bowl stays empty while the laptop hogs the warm spot.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. My human taps keys all day, calls it \"work,\" yet my bowl stays empty while the laptop hogs the warm spot.";

// Count Unicode code points, not UTF-16 units, so the gate measures characters.
const len = [...LINE].length;
if (LINE.trim().length === 0 || len < 1 || len > 130) {
  throw new Error(`LINE must be 1-130 characters, got ${len}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Write the line exactly as-is: no trailing newline, so the gate counts
// only the review itself.
writeFileSync(outPath, LINE);
chmodSync(outPath, 0o644);
console.log(`Wrote ${len} characters to ${outPath}`);
