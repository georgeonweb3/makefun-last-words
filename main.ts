// Last Words at One Percent — make.fun program/v1 entry (Node 22).
// Tournament winner (blind pairwise 5-0), extra-mile H2H winner: the
// Low Power Mode dignity-share line with screen-dimming anchor.
// Writes the battery's last words to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Gate-safe: one line, 103 characters, ASCII.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Screen dimming, 1%, Low Power Mode on: your flashlight, your maps, and your dignity are now sharing me.";

const MAX_CHARS = 140;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`gate: ${chars} characters, max ${MAX_CHARS}`);
  if (!text.includes("1%")) throw new Error("brief: last words must anchor to 1%");
  // Dying-battery truth: screen dimming + Low Power Mode are the 1% ritual.
  if (!text.includes("Screen dimming")) throw new Error("brief: missing dying-battery detail");
  if (!text.endsWith("sharing me.")) throw new Error("brief: punch must land last");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
