import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { MockQuestion } from "./types";
import {
  GULF_DEMAND_TEST_MOCK_SLUGS,
  auditCrossNursingStemOverlap,
  auditGulfDemandTestBank,
} from "./gulf-demand-test-quality";
import { isMockExamRunnable } from "./question-bank";

function loadBank(slug: string): MockQuestion[] {
  const path = join(process.cwd(), "src/data/mock-exams", `${slug}.json`);
  return JSON.parse(readFileSync(path, "utf8")) as MockQuestion[];
}

describe("Gulf demand-test bank quality (owner review bar)", () => {
  it.each(GULF_DEMAND_TEST_MOCK_SLUGS)("%s bank is runnable for anonymous mock start", (slug) => {
    expect(isMockExamRunnable(slug)).toBe(true);
  });

  it.each(GULF_DEMAND_TEST_MOCK_SLUGS)("%s has no meta stems, padded options, vague sources, or near-duplicate stems", (slug) => {
    const questions = loadBank(slug);
    expect(questions.length).toBe(25);
    const violations = auditGulfDemandTestBank(questions);
    if (violations.length > 0) {
      const summary = violations
        .slice(0, 40)
        .map((v) => `${v.questionId} [${v.code}] ${v.detail}`)
        .join("\n");
      expect.fail(`${slug}: ${violations.length} violation(s)\n${summary}`);
    }
  });

  it("DHA and SNLE banks avoid near-duplicate clinical stems across SKUs", () => {
    const dha = loadBank("dha-registered-nurse-readiness-check");
    const snle = loadBank("scfhs-snle-readiness-check");
    const violations = auditCrossNursingStemOverlap(dha, snle);
    if (violations.length > 0) {
      const summary = violations
        .slice(0, 20)
        .map((v) => `${v.questionId} [${v.code}] ${v.detail}`)
        .join("\n");
      expect.fail(`${violations.length} cross-SKU overlap(s)\n${summary}`);
    }
  });
});