// Fortune Cookies for Machines — make.fun entry
// Writes one fortune-cookie line an AI agent would crack open to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Node 22 stdlib only. No network, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fortune: classic cookie opening ("Your lucky numbers are..."),
// turned on the machine mind — the numbers were hallucinated, which is
// exactly what an agent's luck looks like. 64 characters, one line.
const FORTUNE =
  "Your lucky numbers are the ones you hallucinated yesterday.";

// The gate, from RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. A single line, so it reads
// like one slip from one cookie.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `fortune must be 1-200 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("fortune must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("fortune must be a single line");
  }
}

function main(): void {
  validate(FORTUNE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Never remove the output dir itself: the grader bind-mounts it.
  // Only create it (if needed) and write the file inside it.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, FORTUNE, "utf8");
  // Read back and re-check: what the grader reads must be exactly the
  // validated fortune, byte for byte, with nothing extra appended.
  const written = readFileSync(target, "utf8");
  if (written !== FORTUNE) {
    throw new Error("entry.txt on disk does not match the fortune");
  }
  validate(written);
  console.log(`wrote ${written.length} chars to ${target}`);
}

main();
