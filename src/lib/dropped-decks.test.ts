import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { getDeckBySlug } from "./decks";
import { DROPPED_DECK_REDIRECTS } from "./dropped-decks";
import { buildMockDataLlmCommercial } from "./exam-llm-layer";
import { buildMockExamSkuFacts } from "./llm-docs";
import { getMockExamConfig } from "./mock-exams/configs";
import { buildMockExamMarkdown } from "./mock-exams/llm";
import { buildMockExamFaqs } from "./mock-exams/seo";

describe.each(Object.entries(DROPPED_DECK_REDIRECTS))("dropped deck %s", (deckSlug, mockPath) => {
  const config = getMockExamConfig(mockPath.replace("/mock-exams/", ""))!;

  it("is out of the catalog and its page redirects to the practice test", async () => {
    expect(config.linkedDeckSlug).toBe(deckSlug);
    expect(getDeckBySlug(deckSlug)).toBeUndefined();
    expect(await nextConfig.redirects!()).toContainEqual({
      source: `/decks/${deckSlug}`,
      destination: mockPath,
      permanent: true,
    });
  });

  it("leaves no waitlist or deck link in the exam's copy", () => {
    const copy = [
      JSON.stringify(buildMockExamFaqs(config)),
      buildMockDataLlmCommercial(config),
      buildMockExamMarkdown(config),
      JSON.stringify(buildMockExamSkuFacts(config)),
    ].join("\n");
    expect(copy).not.toMatch(/waitlist|notify on|when the \.apkg ships/i);
    expect(copy).not.toContain(deckSlug);
  });
});
