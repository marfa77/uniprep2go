import { describe, expect, it } from "vitest";
import { isPausedMockSlug } from "../paused-mocks";
import { getMockExamConfig } from "../configs";
import { buildMockExamPageJsonLd } from "../llm";
import { getMockEditorialBundle } from "./index";

const MOCKS = ([
  "water-treatment-operator-1-readiness-check",
  "wastewater-operator-1-readiness-check",
  "medication-aide-readiness-check",
  "medicare-counseling-readiness-check",
  "physical-therapy-aide-readiness-check",
] as const).filter((s) => !isPausedMockSlug(s));

const parts = (slug: string, withLastFaq: boolean) => {
  const b = getMockEditorialBundle(slug)!;
  const faqs = withLastFaq ? b.faqs : b.faqs.slice(0, -1);
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]), ...faqs.map((f) => f.answer)];
};
const text = (slug: string) => parts(slug, true).join(" ");
const words = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.flatMap((f) => [f.question, f.answer])]
    .join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
};

describe("WP-A PR 26 — mock editorial", () => {
  it.each(MOCKS)("%s: registered, 500–1100 words, FAQs in JSON-LD, headings without 2026, config-driven length", (slug) => {
    const b = getMockEditorialBundle(slug)!;
    expect(b).toBeTruthy();
    expect(b.slug).toBe(slug);
    expect(words(slug)).toBeGreaterThanOrEqual(500);
    expect(words(slug)).toBeLessThanOrEqual(1100);
    expect(b.faqs.length).toBeGreaterThanOrEqual(5);
    expect(b.sections.every((s) => !s.heading.includes("2026"))).toBe(true);
    const config = getMockExamConfig(slug)!;
    const ld = buildMockExamPageJsonLd(config);
    const faq = ld["@graph"].find((n) => typeof n === "object" && n !== null && "@type" in n && n["@type"] === "FAQPage") as { mainEntity: Array<{ name: string }> } | undefined;
    for (const f of b.faqs) expect(faq?.mainEntity.map((q) => q.name)).toContain(f.question);
    expect(b.faqs.find((f) => /UniPrep2Go/.test(f.question))!.answer).toContain(`${config.questionCount} questions in ${config.durationMinutes} minutes`);
  });

  it.each(MOCKS)("%s links only to existing mock pages, says requirements vary, has no pass rates or dollar figures", (slug) => {
    for (const [, href] of text(slug).matchAll(/\]\((\/[^)\s]+)\)/g)) {
      const [, kind, target] = href.split("/");
      if (kind === "mock-exams") expect(getMockExamConfig(target), href).toBeTruthy();
      else throw new Error(href);
    }
    const t = text(slug);
    expect(t).toMatch(/vary|varies/i);
    expect(t).not.toMatch(/pass rate|% of candidates/i);
    // The only "$" allowed is the Mock Pass price from the shared access line and the final FAQ.
    const withoutAccess = parts(slug, false)
      .join(" ")
      .replace(/\$25 Exam Pass \(lifetime[^)]*\)/g, "Exam Pass");
    expect(withoutAccess).not.toContain("$");
  });
});
