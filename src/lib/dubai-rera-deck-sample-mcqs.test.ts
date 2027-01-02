import { describe, expect, it } from "vitest";
import {
  DUBAI_DECK_SAMPLE_QUESTION_IDS,
  getDubaiDeckSampleMcqs,
} from "@/lib/dubai-rera-deck-sample-mcqs";

describe("dubai deck sample MCQs", () => {
  it("loads four pinned guest-preview items with four options each", () => {
    expect(DUBAI_DECK_SAMPLE_QUESTION_IDS).toHaveLength(4);
    const samples = getDubaiDeckSampleMcqs();
    expect(samples).toHaveLength(4);
    expect(new Set(samples.map((q) => q.prompt)).size).toBe(4);
    for (const q of samples) {
      expect(q.options).toHaveLength(4);
      expect(q.prompt.length).toBeGreaterThan(20);
      expect(q.explanation?.length ?? 0).toBeGreaterThan(40);
      expect(q.prompt).not.toMatch(/…|\.\.\./);
    }
  });
});