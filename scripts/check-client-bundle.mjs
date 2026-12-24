// Runs after `next build`: question banks must never reach the browser.
// On 19 Dec 2026 one import chain put every bank, answers included, into the practice page (33 MB).
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const MAX_CHUNK_BYTES = 1_500_000;
const root = path.resolve(".next/static");
const problems = [];

for (const entry of readdirSync(root, { recursive: true })) {
  const file = path.join(root, String(entry));
  if (!file.endsWith(".js") || !statSync(file).isFile()) continue;
  const source = readFileSync(file, "utf8");
  const answers = source.split('"correctOptionId":"').length - 1;
  if (answers > 0) problems.push(`${entry}: ${answers} questions with their answers`);
  if (source.length > MAX_CHUNK_BYTES) {
    problems.push(`${entry}: ${(source.length / 1e6).toFixed(1)} MB, limit is ${MAX_CHUNK_BYTES / 1e6} MB`);
  }
}

if (problems.length > 0) {
  console.error("Client bundle check failed. A client component imports server data:");
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log("Client bundle OK: no question banks, no oversized chunks.");
