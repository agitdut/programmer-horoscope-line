// programmer-horoscope-line — entry for the Funniest One-Line Programmer
// Horoscope bounty on make.fun.
// Writes one fixed horoscope line (at most 159 characters) to
// /output/entry.txt. Node 22, stdlib only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mercury retrograde brings a surprise this week: the senior engineer who never approves anything will approve your pull request — the one fixing only a typo.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

// Gate self-check (mirrors the sealed scorer): 1–159 UTF-8 characters,
// not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 159 || LINE.trim().length === 0) {
  throw new Error(`line is ${chars} characters, must be 1–159`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${chars} characters to ${outPath}`);
