import { describe, expect, it } from "vitest";
import { isPausedMockSlug } from "../paused-mocks";
import { getMockExamConfig } from "../configs";
import { buildMockExamPageJsonLd } from "../llm";
import { getBlogPostBySlug } from "../../blog";
import { getMockEditorialBundle } from "./index";
import { EXAM_PASS_PRICE_USD } from "./config-copy";

const MOCKS = ([
  "nha-cpt-phlebotomy-readiness-check",
  "nha-cbcs-readiness-check",
  "nha-cmaa-readiness-check",
  "nha-cpct-readiness-check",
] as const).filter((s) => !isPausedMockSlug(s));

const text = (slug: string, skipLastFaq = false) => {
  const b = getMockEditorialBundle(slug)!;
  const faqs = skipLastFaq ? b.faqs.slice(0, -1) : b.faqs;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]), ...faqs.map((f) => f.answer)].join(" ");
};
const words = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.flatMap((f) => [f.question, f.answer])]
    .join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
};

describe("WP-A PR 22 — mock editorial", () => {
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

  it.each(MOCKS)("%s links only to existing pages, states the 390 pass mark, no pass rates or fees", (slug) => {
    for (const [, href] of text(slug).matchAll(/\]\((\/[^)\s]+)\)/g)) {
      const [, kind, target] = href.split("/");
      if (kind === "mock-exams") expect(getMockExamConfig(target), href).toBeTruthy();
      else if (kind === "blog") expect(getBlogPostBySlug(target), href).toBeTruthy();
      else throw new Error(href);
    }
    expect(text(slug)).toContain("390");
    expect(text(slug)).not.toMatch(/pass rate|% of candidates/i);
    // Mock Pass price (from mockAccessLine / final FAQ) is ours; no other dollar amounts (no exam fees).
    const withoutOurPrice = text(slug).split(`$${EXAM_PASS_PRICE_USD}`).join("");
    expect(withoutOurPrice).not.toMatch(/\$\d/);
    expect(
      text(slug, true).replace(/\$25 Exam Pass \(lifetime[^)]*\)/g, "Exam Pass"),
    ).not.toMatch(/\$\d/);
  });
});
