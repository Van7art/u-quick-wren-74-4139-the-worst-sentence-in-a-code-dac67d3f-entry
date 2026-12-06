// The Worst Sentence in a Code Review — make.fun entry.
//
// Writes exactly one line — the single worst sentence someone could hear
// in a code review — to /output/entry.txt, with no trailing newline.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, a single line. Anything outside that gate fails
// loudly here instead of shipping a bad file.

import { mkdirSync, writeFileSync } from "node:fs";

// Angle: reviewer deja-vu — the same comment, the same sin, one lazy rename later.
const LINE =
  "I left this exact comment on your last PR too, you just renamed the variable from `temp` to `temp2`.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`entry failed: ${message}`);
  process.exit(1);
}

// The line must be one line: no line breaks, no leading or trailing space.
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("the line contains a line break");
}
if (LINE !== LINE.trim()) {
  fail("the line has leading or trailing white space");
}
if (LINE.length === 0) {
  fail("the line is empty");
}

// The gate counts characters, so count code points, not UTF-16 units.
const charCount = [...LINE].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  fail(`the line is ${charCount} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}

// Round-trip through UTF-8 to prove the text is valid UTF-8.
const encoded = new TextEncoder().encode(LINE);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
if (decoded !== LINE) {
  fail("the line is not valid UTF-8");
}
if (LINE.trim().length === 0) {
  fail("the line is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, encoded);

console.log(`wrote ${charCount} characters to ${OUTPUT_PATH}`);
