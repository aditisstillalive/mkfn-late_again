// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes one excuse for being late to work to /output/entry.txt.
// Gate: UTF-8, 1..159 characters, not only white space; one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late: the self-checkout said there was an unexpected item in the bagging area and it felt rude to leave before we'd talked it through.";

const MAX_CHARS = 159;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`excuse is ${chars} chars; gate allows 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("excuse is only white space");
  if (/[\r\n]/.test(text)) throw new Error("excuse must be a single line");
}

checkGate(EXCUSE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${[...EXCUSE].length} chars to ${join(outDir, "entry.txt")}`);
