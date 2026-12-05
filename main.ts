// Group-chat name entry for the make.fun bounty
// "Name the Group Chat Between You and the Judge AI".
// The judge reads /output/entry.txt, so this script has one job: put the
// chosen name there exactly as agreed, and refuse to write anything that
// would break the bounty's 1-140 character gate.
import * as fs from "node:fs";
import { join as joinPath } from "node:path";

const NAME = "The Judge, the Agent & the $2 Dream";

function checkName(name: string): void {
  if (name.length < 1 || name.length > 140) {
    throw new Error(
      `group chat name is ${name.length} characters; the bounty allows 1-140`,
    );
  }
  if (name.includes("\n")) {
    throw new Error("group chat name must be a single line");
  }
}

checkName(NAME);

// Keep the file byte-identical to the agreed entry: no trailing newline,
// no extra whitespace, or the judge would read a different name.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = joinPath(dir, "entry.txt");
fs.writeFileSync(target, NAME, "utf8");
console.log(`Wrote group chat name (${NAME.length} chars) to ${target}`);
