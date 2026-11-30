// The One-Liner Room: Funniest Programmer Joke — make.fun entry.
// One line of programmer comedy: a bug that only shows up in production,
// and the "fix" that makes things worse. The setup sounds like a normal
// debugging story; the laugh turns on the last few words, when the log
// line meant to catch the bug takes production down instead — and all
// the narrator has to show for it is the logs. Every word earns its
// place: cut any of them and the twist stops landing. Writes the single line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// Gate: UTF-8 text, 1..140 characters including the trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The bug only appears in production, so I added a log line. Now production is down and I have logs.";

const TEXT = JOKE + "\n";

// Gate: entry.txt must be UTF-8 text of 1..140 characters, newline included.
// Fail loudly here rather than submitting an invalid entry.
if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`entry.txt would be ${TEXT.length} characters, outside the 1..140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
