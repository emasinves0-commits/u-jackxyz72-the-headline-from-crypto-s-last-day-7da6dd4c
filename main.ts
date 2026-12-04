// The Headline From Crypto's Last Day — writes the entry headline to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "Crypto dies at 17 doing what it loved: charging $214 to move $3; 'number go up' man Googles 'jobs near me' at 4:44 a.m.";

function writeHeadline(dir: string): void {
  if (HEADLINE.length < 1 || HEADLINE.length > 200) {
    throw new Error(`headline length ${HEADLINE.length} outside gate 1-200`);
  }
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), HEADLINE + "\n", "utf8");
}

writeHeadline(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
