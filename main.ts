// Small Refactor, 214 Files, One Line — make.fun bounty entry.
// Writes the exact entry bytes to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and prints the identical bytes to stdout.
// Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "small refactor: I renamed one variable in 214 files, 9,412 lines changed, 0 tests failed - merging now, what could go wrong";

if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  console.error(`entry.txt invalid: ${ENTRY.length} chars (gate is 1-140)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
