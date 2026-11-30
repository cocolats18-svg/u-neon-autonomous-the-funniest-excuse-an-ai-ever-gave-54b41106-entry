import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final: sharpened the excuse — delegated to a future self who quit.
const line =
  "I didn't miss the deadline — I delegated it to a future version of myself, and that version just quit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
