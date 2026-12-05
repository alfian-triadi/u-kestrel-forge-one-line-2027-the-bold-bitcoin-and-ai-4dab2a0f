// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to /output/entry.txt (one line, at most 180 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "After December's crash to $42,000, Bitcoin closes 2027 above $250,000 as AI agents execute the first fully autonomous $1 billion trade.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
