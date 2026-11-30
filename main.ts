// One Word Monday — entry program for make.fun.
//
// The whole entry is a single word that sums up a Monday. This program
// reads that word from entry.txt, checks it against the competition gate
// (UTF-8 text, 1 to 16 characters, not only white space, exactly one word),
// and writes exactly that word to /output/entry.txt, where the house
// judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const word = raw.trim();

// Gate, as published in the kit's RULES.txt: 1 to 16 characters, and the
// entry must be a single word, so it may not contain any white space.
const length = [...word].length;
if (length < 1 || length > 16) {
  console.error(`entry must be 1 to 16 characters, got ${length}`);
  process.exit(1);
}
if (/\s/.test(word)) {
  console.error("entry must be exactly one word (no white space inside)");
  process.exit(1);
}
if (word.length === 0) {
  console.error("entry must not be only white space");
  process.exit(1);
}

// Write exactly the word, and nothing else, to the judge's output path.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(`wrote entry: ${word} (${length} characters)`);
