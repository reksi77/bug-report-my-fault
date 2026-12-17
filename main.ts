// Writes one self-incriminating bug-report subject line to entry.txt.
//
// The reporter blames the recipe app for scaling tonight's soup up to
// forty people and listing nine kilos of carrots, never noticing that
// they set the servings while wearing oven mitts.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Recipe app scaled tonight's soup for 40 people and listed nine kilos of carrots because I set servings wearing oven mitts";

// The gate accepts UTF-8 text of 1 to 200 characters, not only whitespace.
const characters = [...line].length;
if (characters < 1 || characters > 200 || line.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${characters} characters`);
}

const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");

// Read the file back so a short or garbled write fails loudly here
// instead of reaching the grader.
const written = readFileSync(outputPath, "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt does not match the line that was written");
}
