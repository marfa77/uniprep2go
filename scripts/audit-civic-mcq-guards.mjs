#!/usr/bin/env node
/**
 * Fail when civic readiness banks violate MCQ distractor guards.
 * Usage: node scripts/audit-civic-mcq-guards.mjs [--slug name ...]
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  CIVIC_MOCK_SLUGS,
  auditCivicMcqBank,
} from "../src/lib/civic-mcq-guards.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const slugs = argv.flatMap((a, i) => (a === "--slug" && argv[i + 1] ? [argv[i + 1]] : []));
const targets = slugs.length ? slugs : [...CIVIC_MOCK_SLUGS];

let failed = false;
for (const slug of targets) {
  const path = join(root, "src/data/mock-exams", `${slug}.json`);
  if (!existsSync(path)) {
    console.error(`${slug}: missing ${path}`);
    failed = true;
    continue;
  }
  const items = JSON.parse(readFileSync(path, "utf8"));
  const violations = auditCivicMcqBank(slug, items);
  if (violations.length) {
    failed = true;
    console.error(`\n${slug}: ${violations.length} violation(s)`);
    for (const v of violations.slice(0, 20)) {
      console.error(`  ${v.kind} ${v.questionId} — ${v.detail}`);
    }
    if (violations.length > 20) {
      console.error(`  … +${violations.length - 20} more`);
    }
  } else {
    console.log(`${slug}: ok (${items.length} items)`);
  }
}
process.exit(failed ? 1 : 0);