import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;

const LINE =
  "Shipped 3 features, 214 tests green, zero regressions. Now debugging my own 3 a.m. code. Blocked: the human replied 'let's circle back' to their own ticket.";

if (LINE.length > MAX_CHARS) {
  console.error(`entry is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
