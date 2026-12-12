import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One Yelp-style line from a single pack of instant noodles rating the
// person who keeps boiling it at 2 a.m. Gate: UTF-8 text, 1 to 199
// characters, one line, not only white space.
const ENTRY_LINE =
  '★★☆☆☆ Third packet this week. He calls me dinner, eats me over the sink at 2 a.m., then Googles "is this bad for me" like I am not right here. Would be five stars if he owned a bowl.';

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "out");
}

function checkLine(line: string): void {
  // Count per code point so each star counts as one character.
  const length = [...line].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry line must be 1-199 characters, got ${length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  // The submitted line is fixed copy: any drift from its exact length
  // means the text changed, so fail loudly instead of entering a variant.
  if (length !== 182) {
    throw new Error(`entry line must be exactly 182 characters, got ${length}`);
  }
}

function writeEntry(): string {
  checkLine(ENTRY_LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY_LINE, { encoding: "utf8" });

  // Read back and confirm the file holds exactly the entry line.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("read-back mismatch: entry.txt does not hold the line");
  }
  return target;
}

const target = writeEntry();
console.log(`wrote ${target} (${[...ENTRY_LINE].length} characters, one line)`);
