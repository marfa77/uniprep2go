import { describe, expect, it } from "vitest";
import { isPausedMockSlug } from "../paused-mocks";
import { getMockExamConfig } from "../configs";
import { buildMockExamPageJsonLd } from "../llm";
import { getDeckBySlug } from "../../decks";
import { getBlogPostBySlug } from "../../blog";
import { getMockEditorialBundle } from "./index";
import { getDeckEditorialBundle } from "../../deck-editorial";

const MOCKS = (["fl-real-estate-readiness-check", "first-aid-cpr-readiness-check", "bms-bas-readiness-check"] as const).filter((s) => !isPausedMockSlug(s));
const DECKS = ["fl-real-estate-anki-deck", "bms-building-automation-anki-deck"] as const;

const text = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.map((f) => f.answer)].join(" ");
};
const words = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.flatMap((f) => [f.question, f.answer])]
    .join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
};

describe("WP-A PR 27 — mock editorial", () => {
  it.each(MOCKS)("%s: 500–1100 words, FAQs in JSON-LD, headings without 2026, config-driven length", (slug) => {
    const b = getMockEditorialBundle(slug)!;
    expect(words(slug)).toBeGreaterThanOrEqual(500);
    expect(words(slug)).toBeLessThanOrEqual(1100);
    expect(b.faqs.length).toBeGreaterThanOrEqual(6);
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
      else if (kind === "decks") expect(getDeckBySlug(target), href).toBeTruthy();
      else if (kind === "blog") expect(getBlogPostBySlug(target), href).toBeTruthy();
      else throw new Error(href);
    }
    expect(text(slug)).not.toMatch(/pass rate|% of candidates/i);
  });

  it.each(MOCKS)("%s is returned by getMockEditorialBundle", (slug) => {
    expect(getMockEditorialBundle(slug)?.slug).toBe(slug);
  });

  it("Florida texts carry the Florida only label and the key hour counts", () => {
    expect(text("fl-real-estate-readiness-check")).toContain("Florida only");
    expect(text("fl-real-estate-readiness-check")).toContain("63");
    expect(text("fl-real-estate-readiness-check")).toContain("45");
    const d = getDeckEditorialBundle("fl-real-estate-anki-deck")!;
    expect(d.sections.flatMap((s) => s.paragraphs).join(" ")).toContain("Florida only");
  });

  it("decks are registered", () => {
    for (const d of DECKS) expect(getDeckEditorialBundle(d), d).toBeTruthy();
  });
});
