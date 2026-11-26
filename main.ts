import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winning forecast (SCREENING.md, C3 Tallowmere), revised in-session:
// final clause tightened from "do not answer it when it calls" to
// "never answer when it calls" — same beats and specifics, punch lands harder.
const FORECAST =
  "In Tallowmere, fog arrives at 6:04 pm and stays until it learns your name, so drive slow, and never answer when it calls from the back seat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
