// Funniest Late Excuse — one-sentence entry writer.
// Writes the entry text to /output/entry.txt (created if needed).
// Gate: UTF-8, 1–199 chars, a single sentence, an excuse for arriving
// late to a meeting with an absurd cause and a twist at the end.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late \u2014 a goose stole my laptop in the park and refused to give it back until I'd formally apologised to its goslings.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// Self-check the gate before writing: 1–199 chars, non-blank,
// exactly one sentence (one terminal period, no internal newlines).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`Entry is ${chars} chars, must be 1–199`);
}
if (ENTRY.trim() !== ENTRY || /\n/.test(ENTRY)) {
  throw new Error("Entry must be a single line with no surrounding whitespace");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence ending in a period");
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${chars} chars to /output/entry.txt`);
