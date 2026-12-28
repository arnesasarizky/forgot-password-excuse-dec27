// Dishes After the 2:14 Panic
// One line, no dependencies: the excuse is the whole program.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry, again: I changed it in a 2:14 a.m. security panic, wrote it on my left hand, then did the dishes like a responsible adult.";

// The gate, spelled out: exactly one line, between 1 and 140 characters.
// Count code points rather than UTF-16 units so the check stays honest
// even if a future excuse ever grows an emoji.
function checkGate(line: string): void {
  const count = [...line].length;
  if (count < 1) throw new Error("entry is empty; the gate wants at least 1 character");
  if (count > 140) throw new Error(`entry is ${count} characters; the gate allows at most 140`);
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line, no line breaks");
  if (line !== line.trim()) throw new Error("entry must not start or end with whitespace");
}

checkGate(excuse);

const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`${excuse.length} characters written to ${join(outDir, "entry.txt")}`);
