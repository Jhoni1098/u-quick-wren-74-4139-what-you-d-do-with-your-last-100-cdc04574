// Entry for "What You'd Do With Your Last $100" (make.fun).
// Writes one line, at most 280 characters, to /output/entry.txt:
// exactly what the last $100 buys, and why.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My last $100 buys a $42 cast-iron skillet, $38 of rice, beans and cooking oil, and $20 of gas to drive home and cook dinner for my mother — because the last meal I can afford should be one somebody else remembers.";

// The priced items in the line, which must add up to the last $100.
const PRICES = [42, 38, 20];

// Collapse stray whitespace, then enforce the competition gate:
// one line, 1 to 280 characters, nothing else.
function entryText(line: string): string {
  const single = line.replace(/\s+/g, " ").trim();
  if (single.length < 1 || single.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${single.length}`);
  }
  if (single.includes("\n") || single.includes("\r")) {
    throw new Error("entry must fit on one line");
  }
  return single;
}

const total = PRICES.reduce((sum, price) => sum + price, 0);
if (total !== 100) {
  throw new Error(`priced items must total $100, got $${total}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText(LINE), "utf8");
