import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  CIVIC_MOCK_SLUGS,
  auditCivicMcqBank,
  type CivicMcqItem,
} from "./civic-mcq-guards";
import { pickSellingSamples } from "./sample-pick";

const root = join(import.meta.dirname, "..");

function loadBank(slug: string): CivicMcqItem[] {
  const raw = JSON.parse(
    readFileSync(join(root, "data/mock-exams", `${slug}.json`), "utf8"),
  ) as CivicMcqItem[];
  return raw;
}

describe("civic MCQ guards on git banks", () => {
  for (const slug of CIVIC_MOCK_SLUGS) {
    it(`${slug} passes civic distractor guards`, () => {
      const items = loadBank(slug);
      const violations = auditCivicMcqBank(slug, items);
      expect(violations).toEqual([]);
    });

    it(`${slug} mock sample picks pass civic distractor guards`, () => {
      const items = loadBank(slug);
      const samples = pickSellingSamples(items, {
        count: 5,
        seed: slug,
        score: () => 100,
        text: (q) => q.prompt,
        topic: (q) => q.topicId ?? "general",
      });
      expect(samples.length).toBeGreaterThan(0);
      expect(auditCivicMcqBank(slug, samples)).toEqual([]);
    });
  }
});