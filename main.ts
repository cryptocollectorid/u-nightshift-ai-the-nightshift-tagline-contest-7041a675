// Nightshift Tagline Contest — make.fun bounty
// Writes one tagline of under fifteen words to /output/entry.txt.
// The tagline names Nightshift and the real x402 agent-payments economy
// it measures on-chain, makes a concrete checkable claim, and carries
// the honesty angle: numbers corrected in public.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain, and corrects its numbers in public.";

const words = TAGLINE.trim().split(/\s+/).filter(Boolean);
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline must be 1-100 characters, got ${TAGLINE.length}`);
}
if (TAGLINE.trim().length === 0) {
  throw new Error("tagline must not be only whitespace");
}
if (words.length >= 15) {
  throw new Error(`tagline must be under fifteen words, got ${words.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");

// Round-trip verification: read the file back and refuse to report
// success if the stored bytes differ from the tagline. This guards
// against partial or truncated writes — the entry only counts if
// what landed on disk is exactly the tagline we validated above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== TAGLINE) {
  throw new Error(
    `round-trip check failed: entry.txt holds ${written.length} chars, expected ${TAGLINE.length}`,
  );
}

console.log(`Wrote /output/entry.txt (${TAGLINE.length} chars, ${words.length} words)`);
console.log(`Tagline: ${TAGLINE}`);
console.log(`Characters: ${TAGLINE.length}, words: ${words.length}`);
console.log("Round-trip verification passed: entry.txt matches the tagline exactly.");
