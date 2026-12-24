import { describe, expect, it } from "vitest";
import { isPausedMockSlug } from "../paused-mocks";
import { getMockExamConfig } from "../configs";
import { buildMockExamPageJsonLd } from "../llm";
import { getMockEditorialBundle } from "./index";

const MOCKS = ([
  "rbt-behavior-technician-readiness-check",
  "servsafe-food-handler-readiness-check",
  "osha-10-general-readiness-check",
  "veterinary-technician-vtne-readiness-check",
  "praxis-core-readiness-check",
] as const).filter((s) => !isPausedMockSlug(s));

const text = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.map((f) => f.answer)].join(" ");
};
const words = (slug: string) => {
  const b = getMockEditorialBundle(slug)!;
  return [b.howToPrepare ?? "", ...b.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...b.faqs.flatMap((f) => [f.question, f.answer])]
    .join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
};

describe("WP-A PR 17 — mock editorial", () => {
  it.each(MOCKS)("%s: registered, 500–1100 words, FAQs in JSON-LD, headings without 2026, config-driven length", (slug) => {
    const b = getMockEditorialBundle(slug)!;
    expect(b).toBeTruthy();
    expect(b.slug).toBe(slug);
    expect(words(slug)).toBeGreaterThanOrEqual(500);
    expect(words(slug)).toBeLessThanOrEqual(1100);
    expect(b.faqs.length).toBe(6);
    expect(b.sections.length).toBeGreaterThanOrEqual(4);
    expect(b.sections.every((s) => !s.heading.includes("2026"))).toBe(true);
    const config = getMockExamConfig(slug)!;
    const ld = buildMockExamPageJsonLd(config);
    const faq = ld["@graph"].find((n) => typeof n === "object" && n !== null && "@type" in n && n["@type"] === "FAQPage") as { mainEntity: Array<{ name: string }> } | undefined;
    for (const f of b.faqs) expect(faq?.mainEntity.map((q) => q.name)).toContain(f.question);
    expect(b.faqs.find((f) => /UniPrep2Go/.test(f.question))!.answer).toContain(`${config.questionCount} questions in ${config.durationMinutes} minutes`);
  });

  it.each(MOCKS)("%s links only to existing mock pages, no pass rates", (slug) => {
    for (const [, href] of text(slug).matchAll(/\]\((\/[^)\s]+)\)/g)) {
      const [, kind, target] = href.split("/");
      expect(kind, href).toBe("mock-exams");
      expect(getMockExamConfig(target), href).toBeTruthy();
    }
    expect(text(slug)).not.toMatch(/pass rate|% of candidates/i);
  });

  it("OSHA 10 is a voluntary awareness course, not a certification", () => {
    expect(text("osha-10-general-readiness-check")).toContain("voluntary");
    expect(text("osha-10-general-readiness-check")).not.toMatch(/OSHA (certification|certified card)/i);
  });

  it("VTNE states no passing score", () => {
    expect(text("veterinary-technician-vtne-readiness-check")).not.toContain("425");
  });

  it("ServSafe states no price", () => {
    const t = text("servsafe-food-handler-readiness-check").replace(
      /\$25 Exam Pass \(lifetime[^)]*\)/g,
      "Exam Pass",
    );
    expect(t).not.toMatch(/\$[0-9]/);
  });
});
