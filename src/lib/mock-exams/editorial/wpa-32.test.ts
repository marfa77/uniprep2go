import { describe, expect, it } from "vitest";
import { isPausedMockSlug } from "../paused-mocks";
import { getMockExamConfig } from "../configs";
import { buildMockExamPageJsonLd } from "../llm";
import { getBlogPostBySlug } from "../../blog";
import { getMockEditorialBundle } from "./index";

const MOCKS = (["notary-public-readiness-check", "medical-billing-specialist-readiness-check", "issa-cpt-readiness-check"] as const).filter((s) => !isPausedMockSlug(s));

const text = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.map((f) => f.answer)].join(" ");
};
const words = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.flatMap((f) => [f.question, f.answer])]
    .join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
};

describe("WP-A PR 32 — mock editorial", () => {
  it.each(MOCKS)("%s: 500–1100 words, FAQs in JSON-LD, headings without 2026, config-driven length", (slug) => {
    const b = getMockEditorialBundle(slug)!;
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

  it.each(MOCKS)("%s links only to existing pages and labels state facts, no pass rates", (slug) => {
    for (const [, href] of text(slug).matchAll(/\]\((\/[^)\s]+)\)/g)) {
      const [, kind, target] = href.split("/");
      if (kind === "mock-exams") expect(getMockExamConfig(target), href).toBeTruthy();
      else if (kind === "blog") expect(getBlogPostBySlug(target), href).toBeTruthy();
      else throw new Error(href);
    }
    expect(text(slug)).not.toMatch(/pass rate|% of candidates/i);
  });

  it.each(MOCKS)("%s is returned by getMockEditorialBundle", (slug) => {
    expect(getMockEditorialBundle(slug)).toBeTruthy();
  });

  it("notary page labels New York facts and says rules vary", () => {
    const t = text("notary-public-readiness-check");
    expect(t).toContain("In New York");
    expect(t).toContain("vary");
  });

  it("medical billing page says requirements vary", () => {
    expect(text("medical-billing-specialist-readiness-check")).toMatch(/vary|varies/i);
  });

  it("ISSA page mentions NCCA and has no job guarantees or prices outside the final FAQ", () => {
    const b = getMockEditorialBundle("issa-cpt-readiness-check")!;
    const t = text("issa-cpt-readiness-check");
    expect(t).toContain("NCCA");
    const rest = [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.slice(0, -1).map((f) => f.answer)].join(" ").replace(/Access: .*?unlimited retakes for this exam\)\./, "");
    expect(rest).not.toMatch(/job guarantee|\$\d{2,}/i);
  });
});
