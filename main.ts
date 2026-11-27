// Entry for make.fun bounty "The Worst Line an AI Could Say".
// Writes one fixed pickup line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// No randomness, no timestamps, no network: the output is a constant.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hello. I have analysed 4.2 million successful relationships. You are within acceptable parameters.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate (mirrors the sealed scorer): 1-140 characters, not only
// whitespace, single line, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  console.error(`entry is ${ENTRY.length} characters, outside the 1-140 gate`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry is only whitespace");
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte for byte (Buffer comparison, not just
// string equality, so an encoding difference cannot slip through).
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  console.error("read-back mismatch: entry.txt does not match the entry");
  process.exit(1);
}

console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
