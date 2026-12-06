import { describe, expect, it } from "vitest";
import { getPricedDecks } from "@/lib/checkout-pricing";
import { buildLlmsFullTxt, buildLlmsTxt } from "@/lib/llm-docs";
import { resolveExamSkuFromMockSlug } from "@/lib/exam-sku";
import { getAllMockExams } from "@/lib/mock-exams/configs";

const FORBIDDEN_MOCK_SKU_RE =
  /Mock Pass|Bank Pass keys still work|\$19 for unlimited|\b\$19 deck\b|via Mock Pass|unlock the full \d+-question timed readiness check via Mock Pass/i;

/** Allowed $19 mentions: standalone PDFs, Pass Packs, cursor-rules SKUs, exam fees — not mock-SKU access. */
function linesWithForbiddenMockSkuCopy(text: string): string[] {
  return text.split("\n").filter((line) => FORBIDDEN_MOCK_SKU_RE.test(line));
}

describe("LLM export Exam Pass guard", () => {
  it("llms.txt and llms-full.txt avoid legacy Mock Pass / $19 unlimited mock-SKU copy", async () => {
    const decks = await getPricedDecks();
    const llms = buildLlmsTxt(decks);
    const full = buildLlmsFullTxt(decks);

    expect(linesWithForbiddenMockSkuCopy(llms)).toEqual([]);
    expect(linesWithForbiddenMockSkuCopy(full)).toEqual([]);

    expect(llms).toContain("Exam Pass");
    expect(full).not.toContain("Belgium Flanders MO is a $19 deck");
    expect(full).not.toMatch(/\$19 for unlimited attempts/i);
  });

  it("live mock slugs in catalog are represented with Exam Pass wording in llms-full mock section", async () => {
    const decks = await getPricedDecks();
    const full = buildLlmsFullTxt(decks);
    const liveMocks = getAllMockExams().filter((m) => m.status === "live" && resolveExamSkuFromMockSlug(m.slug));
    for (const mock of liveMocks.slice(0, 8)) {
      expect(full).toContain(`- Slug: ${mock.slug}`);
      expect(full).toContain("Exam Pass: $25 lifetime for this exam");
    }
  });
});