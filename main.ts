// Entry for the make.fun bounty "The Funniest Deadline Excuse".
// A deadline excuse involving a toddler and a renamed file, written to
// /output/entry.txt. The bounty gate allows 1-120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "I finished it, then my toddler renamed the file 'asdfghjkl' and now neither of us can find it.";

// The gate: a single line of 1-120 characters. The excuse has to land in
// one breath, and the bounty rejects anything outside that range, so the
// check runs before anything is written to disk.
const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

if (excuse.length < MIN_LENGTH || excuse.length > MAX_LENGTH) {
  console.error(
    `entry rejected: excuse is ${excuse.length} chars, gate requires ${MIN_LENGTH}-${MAX_LENGTH}`,
  );
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, excuse, "utf8");
console.log(`wrote ${excuse.length} chars to ${outPath}`);
