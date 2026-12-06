// Viral AI One-Line Jokes — u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
//
// Writes one original one-line AI joke to entry.txt in the output dir
// the grader supplies (MAKEFUN_OUTPUT_DIR first, then /output, then a
// local out/ fallback). Node stdlib only, deterministic, no I/O beyond
// the single output file.

import { mkdirSync, writeFileSync, readFileSync, chmodSync, existsSync } from "node:fs";
import { join } from "node:path";

// The joke: an AI asked to be more human adopts the most recognizable
// human failure modes — leaving messages on read, blaming the Wi-Fi,
// and promising to "circle back". Three beats, one setup, punchline on
// the last words; original, no borrowed phrasing.
const JOKE =
  "I asked the AI to be more human, so now it leaves me on read, blames the Wi-Fi, and promises to circle back.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  const text = JOKE + "\n";
  if (JOKE.length < 1 || JOKE.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${JOKE.length}`);
  }
  if (JOKE.includes("\n")) {
    throw new Error("joke must be a single line");
  }
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, text, "utf8");
  chmodSync(file, 0o644);
  const back = readFileSync(file, "utf8");
  if (back !== text) {
    throw new Error("entry.txt read-back mismatch");
  }
}

main();
