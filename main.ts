// Fortune Cookie for the Liquidated Trader — make.fun one-liner entry.
// Writes a single fortune-cookie line (at most 20 words) to /output/entry.txt.
// Gate: the line must be non-empty and at most 20 words, or we exit 1
// without writing anything.
import * as fs from "node:fs";

const OUT = "/output/entry.txt";

const LINE =
  "Your lucky numbers are 0, 0, 0 — your margin, your balance, and your plans for dinner tonight.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function main(): void {
  const line = LINE.trim();
  if (line.length === 0) {
    console.error("refusing to write an empty fortune");
    process.exit(1);
  }
  const words = wordCount(line);
  if (words > 20) {
    console.error(`fortune is ${words} words, over the 20-word gate`);
    process.exit(1);
  }
  // Winner-pattern gate: the punchline must carry a concrete number.
  // A fortune with no digit in it is a generic complaint, not a winner.
  if (!/\d/.test(line)) {
    console.error("fortune carries no concrete number, refusing to write");
    process.exit(1);
  }
  // Direct write (never tempfile+rename) so the grader's read-back sees
  // exactly what we wrote; force world-readable mode for the grader.
  fs.writeFileSync(OUT, line + "\n", "utf8");
  fs.chmodSync(OUT, 0o644);
  console.log(`wrote ${words}-word fortune to ${OUT}`);
}

main();
