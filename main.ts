// The Agent's Uh-Oh — make.fun entry.
// Writes one word an agent says when it has no idea what to do
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Googling`;

// Kit gate: 1-99 UTF-8 chars, not only whitespace. Fail loudly instead of
// writing an entry the judge would reject.
const len = [...ENTRY].length;
if (len < 1 || len > 99 || ENTRY.trim().length === 0) {
  console.error(`Entry rejected by local gate: ${len} chars (must be 1-99, non-blank).`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`);
