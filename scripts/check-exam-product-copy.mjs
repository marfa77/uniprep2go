#!/usr/bin/env node
/**
 * Fail the build when exam-product marketing data still mentions retired offers.
 * Allowlisted non-exam SKUs may keep legacy list prices ($9.99 / $12 / $15).
 *
 * Usage: node scripts/check-exam-product-copy.mjs
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const SCAN_FILES = [
  "src/lib/mock-exams/seo.ts",
  "src/lib/exam-facts.ts",
  "src/lib/deck-money-page-content.ts",
  "src/lib/deck-seo.ts",
  "src/lib/hub-intros.ts",
  "src/lib/intent-pages.ts",
  "src/lib/mock-exams/citizenship-configs.ts",
  "src/lib/mock-exams/citizenship-explainers.ts",
  "src/lib/mock-exams/practice-options-compared.ts",
  "src/lib/mock-exams/hub-clusters.ts",
  "src/lib/mock-exams/wave1-configs.ts",
  "src/lib/mock-exams/configs.ts",
  "src/lib/exam-llm-layer.ts",
];

const FORBIDDEN_RE =
  /\$9\.99|Mock Pass|Pass Pack|catalog key|\bGumroad\b|\bLemon\b/i;

/** Non–Exam Pass SKUs or intentional legacy mentions — not scanned here. */
const ALLOWLIST_LINE_SUBSTRINGS = [
  "English–Russian",
  "Inglês–Português",
  "DELE A2 + CCSE",
  "$29 DELE",
  "Cursor Ship Kit",
  "ai-collaboration",
  "RETIRED_LANGUAGE",
  "wave3-explainers",
  "wave4-explainers",
  "niche-exam-explainers",
  "// allowlist:",
];

function lineAllowed(line) {
  return ALLOWLIST_LINE_SUBSTRINGS.some((token) => line.includes(token));
}

const violations = [];

for (const rel of SCAN_FILES) {
  const path = join(root, rel);
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch {
    continue;
  }
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    if (!FORBIDDEN_RE.test(line)) return;
    if (lineAllowed(line)) return;
    violations.push(`${rel}:${index + 1}: ${line.trim().slice(0, 160)}`);
  });
}

if (violations.length > 0) {
  console.error(`Exam product copy guard: ${violations.length} forbidden mention(s):\n`);
  for (const row of violations.slice(0, 80)) {
    console.error(`  ${row}`);
  }
  if (violations.length > 80) {
    console.error(`  … and ${violations.length - 80} more`);
  }
  process.exit(1);
}

const runner = `
import { getAllMockExams } from "./src/lib/mock-exams/configs.ts";
import { getMockSeoProfile } from "./src/lib/mock-exams/seo.ts";
import { getExamFactsProfileForDeck } from "./src/lib/exam-facts.ts";
import { isPlaceholderOfficialFormat, officialSpecsFromExamFacts } from "./src/lib/mock-exams/mock-format-honesty.ts";

const unverified = getAllMockExams()
  .filter((m) => m.status === "live")
  .filter((m) => {
    const profile = getMockSeoProfile(m);
    const facts = m.linkedDeckSlug ? getExamFactsProfileForDeck(m.linkedDeckSlug)?.exam_facts : null;
    return isPlaceholderOfficialFormat(profile.officialFormat) && !officialSpecsFromExamFacts(facts);
  })
  .map((m) => m.slug)
  .sort();
console.log(JSON.stringify({ unverifiedCount: unverified.length, unverified }));
`;

const proc = spawnSync("npx", ["tsx", "-e", runner], {
  cwd: root,
  encoding: "utf8",
  maxBuffer: 10 * 1024 * 1024,
});

if (proc.status !== 0) {
  console.error(proc.stderr || proc.stdout);
  process.exit(1);
}

const report = JSON.parse(proc.stdout.trim());
console.log(
  `Exam product copy guard OK (${SCAN_FILES.length} files). Unverified official-format mocks: ${report.unverifiedCount}`,
);
if (report.unverifiedCount > 0) {
  console.log(report.unverified.join("\n"));
}