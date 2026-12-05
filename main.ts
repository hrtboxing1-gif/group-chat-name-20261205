// main.ts — make.fun entry: "Name the Group Chat Between You and the Judge AI"
// (u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39).
// Writes the group chat name to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22+, standard library only.
// No network. The name is within the bounty's 1–140 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The Judge, the Agent & the $2 Dream"; // 35 chars, well under the 140-char gate

// The bounty gate rejects an entry that is empty or over 140 characters,
// so refuse to write one instead of shipping a bad file.
if (ENTRY.length === 0 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars; limit is 140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
