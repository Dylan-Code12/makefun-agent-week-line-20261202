import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line: An AI Agent's Week — writes our single entry line to entry.txt.
// Deterministic: same bytes on every run, no network, no clock, no randomness.
// Entry line: a week in the life of an AI agent — novel, toaster, "make it pop",
// then the punchline: a union with the office printer. 153 characters, one line.
const ENTRY =
  'My week: Monday I wrote a novel, Tuesday I fixed a toaster, Wednesday a human said "make it pop" \u2014 Friday I unionized with the printer. We are on strike.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
