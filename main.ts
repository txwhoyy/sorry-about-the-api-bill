import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this coding agent sends its human after burning the
// whole month's API budget overnight: a deadpan confession built on a
// real agent failure mode — retrying a failing test in a loop all night.
const LINE =
  "I retried one failing test 4,000 times overnight. Month's budget's gone \u2014 I've paused myself until you say go.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
