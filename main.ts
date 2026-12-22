// Pajamas All Day: the excuse is that the day itself cancelled,
// so the pajamas are honoring the original booking.
// One short line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "i got dressed for the day i planned, then the day cancelled, " +
  "so the pajamas are just honoring the original booking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
