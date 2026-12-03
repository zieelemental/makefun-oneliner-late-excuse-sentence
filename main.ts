// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: /output).
// Deterministic: the same fixed text on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — a pigeon claimed my head as prime real estate, summoned seven friends for a vote, and I lost 7–2, so here I am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
