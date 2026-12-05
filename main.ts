import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Crypto Dies at 17 Doing What It Loved: Charging $214 to Move $3; 'Have Fun Staying Poor' Man Applies to the Bank He Called a Dinosaur at 4:44 A.M.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${entry.length} characters (${Buffer.byteLength(entry, "utf8")} bytes UTF-8) to entry.txt`);
