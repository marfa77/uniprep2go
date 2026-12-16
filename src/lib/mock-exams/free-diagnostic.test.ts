import { describe, expect, it } from "vitest";
import { getAllMockExams, getMockExamConfig } from "./configs";
import {
  FREE_DIAGNOSTIC_QUESTIONS,
  allocateByWeight,
  freeAccessClause,
  freeDiagnosticConfig,
  freeVersionLine,
  hasShortFreeDiagnostic,
  resolveFreeQuestionCount,
} from "./free-diagnostic";
import { buildMockExamFacts, buildMockExamMarkdown } from "./llm";
import { getCatalogDeckBySlug } from "../decks";
import { getPricedDecks, resolveDeckPriceForRender } from "../checkout-pricing";
import { buildLlmsFullTxt, buildLlmsTxt } from "../llm-docs";
import { buildSessionQuestionSet } from "./mock-session-server";
import { getQuestionBank } from "./question-bank";
import { buildMockReport } from "./scoring";

describe("free diagnostic", () => {
  it("splits 25 questions by blueprint weight", () => {
    expect(allocateByWeight([15, 15, 15, 15], 25)).toEqual([7, 6, 6, 6]);
    expect(allocateByWeight([40, 20], 25).reduce((a, b) => a + b, 0)).toBe(25);
    expect(allocateByWeight([1, 1, 98], 25)).toEqual([1, 1, 23]);
  });

  it("scales every long mock to its free question count at the same pace", () => {
    for (const config of getAllMockExams()) {
      const freeCount = resolveFreeQuestionCount(config);
      const free = freeDiagnosticConfig(config);
      if (!hasShortFreeDiagnostic(config)) {
        expect(free).toBe(config);
        continue;
      }
      expect(free.questionCount).toBe(freeCount);
      expect(free.durationMinutes).toBeGreaterThanOrEqual(10);
      if (freeCount <= config.questionCount) {
        expect(free.durationMinutes).toBeLessThanOrEqual(config.durationMinutes);
      }
      if (config.topics.every((topic) => typeof topic.questionCount === "number")) {
        expect(free.topics.reduce((sum, topic) => sum + (topic.questionCount ?? 0), 0)).toBe(
          freeCount,
        );
      }
    }
  });

  it("serves 25 topic-weighted PTCB questions on free sessions", () => {
    const config = getMockExamConfig("ptcb-pharmacy-technician-mock")!;
    const bank = getQuestionBank(config.slug);
    const session = buildSessionQuestionSet(bank, config, "ignored", true);
    expect(session).toHaveLength(25);
    expect(freeAccessClause(config)).toMatch(/^first 25 questions free in bank order, unlimited retakes$/);
    const freeCfg = freeDiagnosticConfig(config);
    const byTopic = new Map<string, number>();
    for (const q of session) byTopic.set(q.topicId, (byTopic.get(q.topicId) ?? 0) + 1);
    expect(byTopic.size).toBeGreaterThan(1);
    for (const topic of freeCfg.topics) {
      const served = byTopic.get(topic.id) ?? 0;
      const quota = topic.questionCount ?? 0;
      if (quota > 0) expect(served).toBeLessThanOrEqual(quota);
    }
    const report = buildMockReport(
      freeCfg,
      {
        examSlug: config.slug,
        attemptSeed: "test",
        answers: Object.fromEntries(session.map((q) => [q.id, "wrong"])),
        elapsedSeconds: 0,
        startedAt: "",
        completedAt: "",
      },
      session,
    );
    for (const row of report.topicResults.filter((t) => t.total > 0)) {
      expect(row.total).toBe(byTopic.get(row.topicId));
      expect(row.total).toBeLessThan(25);
    }
  });

  it("exposes free session facts on every mock in the API and markdown", () => {
    for (const config of getAllMockExams()) {
      const facts = buildMockExamFacts(config);
      expect(facts.free_question_count).toBe(resolveFreeQuestionCount(config));
      expect(facts.free_duration_minutes).toBe(freeDiagnosticConfig(config).durationMinutes);
      expect(buildMockExamMarkdown(config)).toContain(`- Free version: ${freeVersionLine(config)}`);
    }
    expect(buildMockExamFacts(getMockExamConfig("cfa-level-1-readiness-check")!).free_question_count).toBe(25);
    expect(buildMockExamFacts(getMockExamConfig("cfa-level-1-readiness-check")!).free_duration_minutes).toBe(38);
    expect(buildMockExamFacts(getMockExamConfig("sie-full-mock")!).free_duration_minutes).toBe(35);
  });

  it("serves the first 25 CFA Level 1 questions in bank order for free sessions", () => {
    const config = getMockExamConfig("cfa-level-1-readiness-check")!;
    const bank = getQuestionBank(config.slug);
    const a = buildSessionQuestionSet(bank, config, "seed-a", true);
    const b = buildSessionQuestionSet(bank, config, "seed-b", true);
    expect(a).toHaveLength(FREE_DIAGNOSTIC_QUESTIONS);
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id));
  });

  it("keeps hard-coded deck prices in mock copy equal to the linked deck price", () => {
    for (const config of getAllMockExams()) {
      const deck = getCatalogDeckBySlug(config.linkedDeckSlug);
      if (!deck || deck.status !== "available") continue;
      const amount = resolveDeckPriceForRender(deck as never).price.amount;
      for (const match of buildMockExamMarkdown(config).matchAll(/\$(\d+) \/ \d+[- ]card/g)) {
        expect(`${config.slug}: ${match[0]}`).toBe(`${config.slug}: $${amount}${match[0].slice(match[1]!.length + 1)}`);
      }
    }
  });

  it("never calls a long mock a free N-question test in LLM docs", async () => {
    const decks = await getPricedDecks();
    const longFree =
      /free[^.\n]{0,25}\b(3[0-9]|4[0-9]|[5-9][0-9]|1[0-9]{2})[- ]?(Q\b|question)/i;
    const isBenignFreeLine = (line: string) =>
      /25-question/.test(line) || /25 questions free/.test(line) || /25Q free/.test(line);
    const freeNq = /free \[?[0-9]+Q/i;
    const lines = [buildLlmsTxt(decks), buildLlmsFullTxt(decks)]
      .flatMap((doc) => doc.split("\n"))
      .filter((line) => !/official/i.test(line));
    expect(
      lines.filter(
        (line) =>
          !isBenignFreeLine(line) && (longFree.test(line) || freeNq.test(line)),
      ),
    ).toEqual([]);
  });
});
