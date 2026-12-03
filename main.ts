// Late Line, Big Laugh — make.fun
// Program (harness program/v1): writes one funny late-to-work excuse to
// /output/entry.txt. The text is the whole entry: a single short line.
// No network, no dependencies, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse: the lift behaves like an estate agent giving a tour.
// Tightened in revision: "on every floor" reads more idiomatic than "at",
// and "like" lands punchier than "as if" — the joke must hit in one read.
const ENTRY =
  "Sorry I'm late — the lift stopped on every floor except mine, like it was showing the building to a buyer.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-140 characters,
// not only whitespace. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-140`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars)`);
