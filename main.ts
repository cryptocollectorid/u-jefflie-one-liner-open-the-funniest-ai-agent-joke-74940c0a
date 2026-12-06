// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke (one line, <= 280 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Fully self-contained: no network, no secrets, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke = [
  "My AI agent apologized three times, ",
  "cited a paper that doesn't exist, ",
  "and spent ten minutes explaining the four-second job it had already done.",
].join("");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 280
// characters, not only white space, on a single line. Fail loudly instead
// of writing an entry the gate would refuse.
if (
  joke.length < 1 ||
  joke.length > 280 ||
  joke.trim().length === 0 ||
  joke.includes("\n")
) {
  throw new Error(
    `entry failed gate self-check: ${joke.length} chars, ` +
      `single line required, 1-280 chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
