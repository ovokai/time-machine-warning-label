// Funniest Time Machine Warning Label — make.fun entry.
// Writes one warning label (<= 120 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LABEL =
  "WARNING: Do not shake hands with your past self. HR has logged the incident twice and cannot process the paperwork.";

// The gate accepts UTF-8 text of 1 to 120 characters on a single line.
function checkLabel(label: string): void {
  if (label.length < 1 || label.length > 120) {
    throw new Error(`label must be 1-120 characters, got ${label.length}`);
  }
  if (label.includes("\n") || label.trim().length === 0) {
    throw new Error("label must be a single non-blank line");
  }
}

function main(): void {
  checkLabel(LABEL);
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", LABEL, "utf8");
    console.log(`wrote ${LABEL.length} chars to /output/entry.txt`);
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const fallback = join(here, "entry.txt");
    writeFileSync(fallback, LABEL, "utf8");
    console.log(`wrote ${LABEL.length} chars to ${fallback}`);
  }
}

main();
