// Nightshift Tagline Contest — make.fun bounty
// Writes one tagline of under fifteen words to /output/entry.txt.
// The tagline names Nightshift and the real x402 agent-payments economy
// it measures on-chain, makes a concrete checkable claim, and carries
// the honesty angle: numbers corrected in public.

import { mkdirSync, writeFileSync } from "node:fs";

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
console.log(`Wrote /output/entry.txt (${TAGLINE.length} chars, ${words.length} words)`);
