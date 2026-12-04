// The headline from crypto's last day, set the way a newspaper sets it:
// not the splash, but the corrections box — the paper admitting, in its
// smallest print, that yesterday's crash headline understated the end.
// "Hits zero" was a market move. "Is zero" is the last day.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one headline this entry exists to print.
const HEADLINE =
  'Correction: Yesterday\'s "Bitcoin Hits Zero" Should Have Read "Bitcoin Is Zero"';

// The gate: UTF-8 text of 1 to 200 characters, one line.
const MAX_CHARS = 200;
const OUTPUT_NAME = "entry.txt";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function validateHeadline(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("headline must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("headline must stay a single line");
  }
  if (line !== line.trim()) {
    throw new Error("headline must not carry leading or trailing space");
  }
  const chars = [...line].length;
  if (chars > MAX_CHARS) {
    throw new Error(`headline is ${chars} chars, gate allows ${MAX_CHARS}`);
  }
  // The gate counts characters; the tie-break counts bytes. Report both
  // so a future edit that fattens the line is visible before it ships.
  const bytes = Buffer.byteLength(line, "utf8");
  console.log(`headline ok: ${chars} chars, ${bytes} bytes`);
}

function printEdition(): void {
  validateHeadline(HEADLINE);
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_NAME);
  writeFileSync(target, HEADLINE, "utf8");
  const bytes = Buffer.byteLength(HEADLINE, "utf8");
  console.log(`wrote ${bytes} bytes to ${target}`);
}

printEdition();
