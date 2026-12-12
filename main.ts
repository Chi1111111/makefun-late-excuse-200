// One-line excuse for being late, 200 characters or fewer.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sorry I'm late: the bus driver stopped to let a duck family cross, then applauded them, then realised he'd missed his own turn — so we toured the suburb together like a very slow parade.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry);
