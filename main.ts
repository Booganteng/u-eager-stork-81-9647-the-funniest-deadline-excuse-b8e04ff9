// The Funniest Deadline Excuse — make.fun entry (program/v1).
// Writes a single line, at most 120 characters, to entry.txt:
// the funniest excuse a human gives for missing a deadline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My toddler renamed the file 'poop', so I spent an hour searching for it before the meeting.";

// The gate allows 1 to 120 characters and rejects whitespace-only text.
if (excuse.length < 1 || excuse.length > 120 || excuse.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${excuse.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
console.log(`characters: ${excuse.length}`);
