import { describe, expect, it } from "vitest";
import { isPausedMockSlug } from "../paused-mocks";
import { getMockExamConfig } from "../configs";
import { mockAccessLine, requireMockConfig } from "./config-copy";
import { buildMockExamPageJsonLd } from "../llm";
import { getBlogPostBySlug } from "../../blog";
import { getMockEditorialBundle } from "./index";

const MOCKS = ([
  "cosmetology-state-readiness-check",
  "barber-state-readiness-check",
  "esthetician-state-readiness-check",
  "nail-technician-state-readiness-check",
  "nha-ccma-readiness-check",
] as const).filter((s) => !isPausedMockSlug(s));
const BEAUTY = MOCKS.filter((s) => /-state-readiness-check$/.test(s));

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

describe("WP-A PR 20 — mock editorial", () => {
  it.each(MOCKS)("%s is registered", (slug) => {
    expect(getMockEditorialBundle(slug)).toBeTruthy();
  });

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

  it.each(MOCKS)("%s links only to existing pages, no pass rates", (slug) => {
    for (const [, href] of text(slug).matchAll(/\]\((\/[^)\s]+)\)/g)) {
      const [, kind, target] = href.split("/");
      if (kind === "mock-exams") expect(getMockExamConfig(target), href).toBeTruthy();
      else if (kind === "blog") expect(getBlogPostBySlug(target), href).toBeTruthy();
      else throw new Error(href);
    }
    expect(text(slug)).not.toMatch(/pass rate|% of candidates/i);
  });

  it.each(BEAUTY)("%s labels Texas, names NIC and state board, states no national counts", (slug) => {
    const t = text(slug);
    expect(t).toContain("Texas");
    expect(t).toContain("NIC");
    expect(t).toContain("state board");
    const own = text(slug, true).replace(mockAccessLine(requireMockConfig(slug)), "");
    expect(own).not.toMatch(/\b\d{2,3} questions\b/);
  });

  it("nha-ccma states the official practice-test structure", () => {
    expect(text("nha-ccma-readiness-check")).toContain("150 scored");
  });
});
