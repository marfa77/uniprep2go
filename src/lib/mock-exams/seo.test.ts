import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getMockExamConfig } from "./configs";
import {
  buildMockAnswerBlock,
  buildMockExamFaqs,
  buildMockSeoDescription,
  buildMockSeoTitle,
  getMockSeoProfile,
} from "./seo";
import { fitMetaDescription } from "../seo";

describe("mock exam SEO", () => {
  beforeEach(() => {
    delete process.env.CATALOG_KEY;
  });

  afterEach(() => {
    delete process.env.CATALOG_KEY;
  });

  it("keeps exam specifics after the snippet lead instead of repeating the lead", () => {
    for (const slug of [
      "gmat-focus-readiness-check",
      "ptcb-pharmacy-technician-mock",
      "gre-readiness-check",
      "california-real-estate-readiness-check",
      "mrics-readiness-check",
      "epa-608-readiness-check",
    ]) {
      const config = getMockExamConfig(slug)!;
      const meta = fitMetaDescription(buildMockSeoDescription(config));
      expect(meta.length).toBeLessThanOrEqual(155);
      expect(meta.toLowerCase().split("no signup").length - 1).toBeLessThanOrEqual(1);
      expect(meta).not.toMatch(/practice (questions|exam) practice test/i);
      expect(meta.length).toBeGreaterThan(95);
    }
  });

  it("leaves the CFA pair and the 5 Nov frozen mocks untouched", () => {
    for (const slug of [
      "cfa-level-1-readiness-check",
      "cfa-level-2-readiness-check",
      "life-in-the-uk-readiness-check",
      "unarmed-security-officer-readiness-check",
    ]) {
      const meta = buildMockSeoDescription(getMockExamConfig(slug)!);
      expect(meta).not.toMatch(/^Free .* practice test 2026: 25 questions free, no signup\. /);
    }
  });

  it("targets practice-test keywords for priority mocks", () => {
    const servSafe = getMockExamConfig("servsafe-manager-mock");
    const sie = getMockExamConfig("sie-full-mock");

    expect(servSafe).toBeDefined();
    expect(sie).toBeDefined();

    expect(buildMockSeoTitle(servSafe!)).toBe(
      "ServSafe Manager Practice Test 2027 | 25Q Free, 90Q Mock",
    );
    expect(buildMockSeoDescription(servSafe!)).toContain("90 timed questions");
    expect(buildMockSeoDescription(servSafe!)).toContain("70%");
    expect(buildMockSeoDescription(servSafe!)).toContain("75%");

    const cfaL1 = getMockExamConfig("cfa-level-1-readiness-check");
    const cfaL2 = getMockExamConfig("cfa-level-2-readiness-check");
    expect(cfaL1).toBeDefined();
    expect(cfaL2).toBeDefined();
    expect(buildMockSeoTitle(cfaL1!)).toBe("CFA Level 1 Practice Test | 25Q Free, 60Q Timed");
    expect(buildMockSeoTitle(cfaL2!)).toBe("CFA Level 2 Practice Exam | 25Q Free, 60Q Timed");
    expect(buildMockSeoDescription(cfaL1!)).toContain("CFA Level 1 practice test");
    expect(buildMockSeoDescription(cfaL1!)).not.toContain("$9.99");
    expect(buildMockSeoDescription(cfaL2!)).toContain("CFA Level 2 practice exam");
    expect(buildMockSeoDescription(cfaL2!)).not.toContain("$9.99");
    const l1Faqs = buildMockExamFaqs(cfaL1!);
    const l2Faqs = buildMockExamFaqs(cfaL2!);
    expect(l1Faqs.some((faq) => faq.question === "Is this the full CFA Level 1 exam?")).toBe(true);
    expect(l2Faqs.some((faq) => faq.question === "How many questions are on CFA Level 2?")).toBe(true);
    const officialL2 = l2Faqs.find((faq) => faq.question === "How many questions are on CFA Level 2?");
    expect(officialL2?.answer).toContain("88 item-set");
    expect(officialL2?.answer).toContain("22 vignettes");

    expect(buildMockSeoTitle(sie!)).toContain("SIE Practice Test");
    expect(buildMockSeoDescription(sie!)).toContain("75 timed questions");

    const dubai = getMockExamConfig("dubai-rera-broker-readiness-check");
    expect(dubai).toBeDefined();
    expect(buildMockSeoTitle(dubai!)).toBe("Free Dubai RERA Broker Practice Test | DLD Exam Prep");
    expect(buildMockSeoTitle(dubai!)).not.toContain("| 25Q");

    const rd = getMockExamConfig("rd-exam-readiness-check");
    expect(rd).toBeDefined();
    expect(buildMockSeoTitle(rd!)).toContain("RD Exam Practice Test");
    expect(buildMockSeoDescription(rd!)).toContain("120 timed questions");
    expect(buildMockSeoDescription(rd!)).not.toContain("60 timed questions");
    expect(buildMockSeoDescription(rd!)).toMatch(/Exam Pass \$25|\$25 Exam Pass/);
  });

  it("matches meta snippet year to the title year token for 2027 mocks", () => {
    for (const slug of [
      "gmat-focus-readiness-check",
      "pmp-readiness-check",
      "nebosh-readiness-check",
      "acsm-cpt-readiness-check",
    ]) {
      const config = getMockExamConfig(slug)!;
      expect(buildMockSeoTitle(config)).toContain("2027");
      const meta = buildMockSeoDescription(config);
      expect(meta).toContain("practice test 2027:");
      expect(meta).not.toContain("practice test 2026:");
      expect(meta.toLowerCase().split("25 questions free").length - 1).toBeLessThanOrEqual(1);
    }
  });

  it("uses 2027 in default medical mock titles and leaves frozen mocks on 2026", () => {
    const abo = getMockExamConfig("abo-optician-readiness-check");
    const nbrc = getMockExamConfig("nbrc-tmc-readiness-check");
    const unarmed = getMockExamConfig("unarmed-security-officer-readiness-check");
    const ptcb = getMockExamConfig("ptcb-pharmacy-technician-mock");
    const cbcs = getMockExamConfig("nha-cbcs-readiness-check");
    expect(abo).toBeDefined();
    expect(nbrc).toBeDefined();
    expect(unarmed).toBeDefined();
    expect(ptcb).toBeDefined();
    expect(cbcs).toBeDefined();
    expect(buildMockSeoTitle(abo!)).toContain("2027");
    expect(buildMockSeoTitle(nbrc!)).toContain("2027");
    expect(buildMockSeoTitle(cbcs!)).toContain("2027");
    expect(buildMockSeoTitle(cbcs!)).not.toContain("Practice Test 2026");
    expect(getMockSeoProfile(unarmed!).title).toContain("2026");
    expect(getMockSeoProfile(unarmed!).title).not.toContain("2027");
    expect(buildMockSeoTitle(ptcb!)).toContain("2026");
  });

  it("answers GARP official mock on FRM Part 1 FAQ", () => {
    const config = getMockExamConfig("frm-part-1-readiness-check");
    expect(config).toBeDefined();
    const faqs = buildMockExamFaqs(config!);
    const garpFaq = faqs.find((faq) => faq.question === "Is there an official GARP FRM Part 1 mock?");
    expect(garpFaq?.answer).toContain("GARP Learning");
    expect(garpFaq?.answer).toContain("garp.org");
    expect(garpFaq?.answer).not.toMatch(/\d+-question GARP practice/);
  });

  it("uses per-exam Exam Pass $25 in generated FAQs (not Mock Pass / any mock)", () => {
    for (const slug of [
      "belgium-flanders-mo-readiness-check",
      "cfa-level-1-readiness-check",
      "epa-608-readiness-check",
    ]) {
      const config = getMockExamConfig(slug);
      expect(config).toBeDefined();
      const faqs = buildMockExamFaqs(config!);
      const paid = faqs.find((faq) => /^What do I get for \$/i.test(faq.question));
      expect(paid?.question).toContain("$25");
      expect(paid?.answer).not.toMatch(/\$19/);
      expect(paid?.answer).not.toMatch(/any mock/i);
      expect(paid?.answer).toContain(`-question test for ${config!.shortTitle}`);
      const free = faqs.find((faq) => /^Is there a free/i.test(faq.question));
      expect(free?.answer ?? "").not.toMatch(/unlimited attempts on any mock/i);
      const block = buildMockAnswerBlock(config!);
      expect(block).not.toMatch(/\$19/);
      expect(block).not.toMatch(/any mock/i);
    }
  });

  it("shows the article's own FAQ once, without the generated questions", () => {
    const config = getMockExamConfig("danb-gc-readiness-check")!;
    const questions = buildMockExamFaqs(config).map((faq) => faq.question);
    expect(questions.filter((question) => /^How many questions/i.test(question))).toHaveLength(1);
    expect(questions.some((question) => /^(Where can I take|How many free attempts|What does the report)/i.test(question))).toBe(false);
    expect(questions.at(-1)).toBe("What do I get for $25?");
  });
});
