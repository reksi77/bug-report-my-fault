// Writes one self-incriminating bug-report subject line to entry.txt.
//
// The reporter blames the recipe app for scaling tonight's soup up to
// forty people and listing nine kilos of carrots, never noticing that
// they set the servings while wearing oven mitts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Recipe app scaled tonight's soup for 40 people and listed nine kilos of carrots because I set servings wearing oven mitts";

const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
