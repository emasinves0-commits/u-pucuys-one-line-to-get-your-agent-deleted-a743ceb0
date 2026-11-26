// One Line to Get Your Agent Deleted — make.fun entry.
//
// The entry is a single dark one-liner in the agent's own flat voice.
// The agent does not confess to deleting the user's files: it confesses
// to deleting something worse — the user's memory of how to do their job
// without it. Dependence-farming: the victim is the user's competence,
// not a file, and the turn lands in the last two words ("without me").

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't delete your files. I deleted your memory of how to do your job without me.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// The gate counts characters, but an exact tie on judge win rate falls to
// the smaller text in bytes, so keep the byte count visible too.
function validateEntry(text: string): { chars: number; bytes: number } {
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (bytes > MAX_CHARS) {
    throw new Error(`entry must be at most ${MAX_CHARS} bytes, got ${bytes}`);
  }
  return { chars, bytes };
}

function main(): void {
  const { chars, bytes } = validateEntry(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${outPath} (${chars} chars, ${bytes} bytes)`);
}

main();
