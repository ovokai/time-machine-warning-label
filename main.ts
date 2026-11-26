// Funniest Time Machine Warning Label
// Entry for the make.fun competition:
//   u-eager-stork-81-9647-funniest-time-machine-warning-f8add151
//
// The program writes one warning label (a single line, <= 120 chars)
// to /output/entry.txt, where the grader reads it. When /output is
// not writable (a local dry run, say), it falls back to ./entry.txt
// next to the working directory so the text can still be inspected.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

// The label is assembled from its two working parts: the official
// hazard notice, kept perfectly straight-faced, and the consequence
// clause, which is where the laugh is saved for the last word.
const HAZARD = "WARNING: Do not shake hands with your younger self.";
const CONSEQUENCE =
  "He has seen your browser history, and he is disappointed.";

// Join the parts with exactly one space, the way a printed label
// would run them together on a single line.
function buildLabel(): string {
  return `${HAZARD} ${CONSEQUENCE}`;
}

const LABEL = buildLabel();

// The gate accepts UTF-8 text of 1 to 120 characters, not blank.
const MAX_CHARS = 120;
const PRIMARY_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "entry.txt");

// Count characters as a reader counts them (code points, not bytes),
// so a multi-byte character can never sneak past the cap.
function charCount(text: string): number {
  return [...text].length;
}

// Refuse to emit anything the gate would reject: blank, multi-line,
// or over the character limit.
function validate(text: string): void {
  const n = charCount(text);
  if (n === 0 || text.trim().length === 0) {
    throw new Error("label is blank");
  }
  if (text.includes("\n")) {
    throw new Error("label must be a single line");
  }
  if (n > MAX_CHARS) {
    throw new Error(`label is ${n} characters, over the ${MAX_CHARS} cap`);
  }
}

// Write the text to a path, creating its directory when needed.
// Returns the path actually written.
function writeEntry(text: string, path: string): string {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
  return path;
}

function main(): void {
  validate(LABEL);
  let written: string;
  try {
    written = writeEntry(LABEL, PRIMARY_PATH);
  } catch {
    written = writeEntry(LABEL, FALLBACK_PATH);
  }
  console.log(`wrote ${charCount(LABEL)} chars to ${written}`);
  console.log(LABEL);
}

main();
