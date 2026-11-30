// One-Line Tech Roast — entry program (program/v1, node22).
// Writes a single roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The update promised 'bug fixes and improvements': the bugs got the improvements.";

// Gate self-check: the sealed scorer only accepts 1-160 chars, one line.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-160 chars on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
