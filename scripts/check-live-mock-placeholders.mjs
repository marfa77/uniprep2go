#!/usr/bin/env node
/**
 * Fail CI when a live git mock bank has placeholder MCQ options not accounted for in
 * `src/lib/mock-exams/placeholder-option-debt.ts`.
 */
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const runner = `
import { auditAllLiveGitMockBanksForPlaceholderOptions } from "./src/lib/mock-exams/placeholder-option-guard.ts";
const violations = auditAllLiveGitMockBanksForPlaceholderOptions();
if (violations.length) {
  console.error(JSON.stringify(violations, null, 2));
  process.exit(1);
}
console.log("live git mock banks: placeholder guard ok");
`;

const proc = spawnSync("npx", ["tsx", "-e", runner], { cwd: root, encoding: "utf8" });
if (proc.status !== 0) {
  process.stderr.write(proc.stderr || proc.stdout || "placeholder guard failed\\n");
  process.exit(1);
}
process.stdout.write(proc.stdout);