import { describe, expect, it } from "vitest";
import { auditCivicMcqBank } from "../civic-mcq-guards";
import { getMockExamConfig } from "./configs";
import { getCuratedPreview } from "./curated-previews.server";
import { freeDiagnosticConfig } from "./free-diagnostic";
import {
  curatedCivicFreeAccessClause,
  curatedPreviewSlugs,
  freePreviewAttemptSeed,
  type CuratedPreviewSlug,
} from "./free-preview";
import { civicMockAccessRuleOneAttempt } from "./civic-mock-access-faq-locale";
import { buildMockExamFacts } from "./llm";
import { buildSessionQuestionSet, revealMockAnswer, toPublicSessionQuestions } from "./mock-session-server";
import { scoreMockAttempt, shuffleSessionOptionsOnly } from "./scoring";
import type { MockQuestion } from "./types";

const minutes: Record<CuratedPreviewSlug, number> = {
  "naturalisation-francaise-readiness-check": 28,
  "belgium-flanders-mo-readiness-check": 19,
  "cfa-level-1-readiness-check": 38,
  "cfa-level-2-readiness-check": 50,
  "frm-part-1-readiness-check": 60,
  "cdcp-readiness-check": 38,
  "parapro-readiness-check": 31,
  "mrics-quantity-surveying-readiness-check": 50,
  "veterinary-assistant-readiness-check": 31,
  "leed-ap-bd-c-readiness-check": 31,
  "unarmed-security-officer-readiness-check": 31,
  "dubai-rera-broker-readiness-check": 31,
};

const civicCounts: Partial<Record<CuratedPreviewSlug, Record<string, number>>> = {
  "naturalisation-francaise-readiness-check": {
    "principes-valeurs": 7,
    "systeme-institutionnel": 4,
    "droits-devoirs": 7,
    "histoire-culture": 5,
    "vivre-societe": 2,
  },
  "belgium-flanders-mo-readiness-check": {
    "institutions-orientation": 6,
    "history-geo-eu": 6,
    "rights-nationality": 6,
    "society-daily": 7,
  },
};

describe.each(curatedPreviewSlugs)("%s free practice", (slug) => {
  const config = getMockExamConfig(slug)!;
  const original = getCuratedPreview(slug);
  const cfa = slug.startsWith("cfa-level-");
  const letters = cfa ? ["a", "b", "c"] : ["a", "b", "c", "d"];
  const counts = civicCounts[slug] ?? Object.fromEntries(
    freeDiagnosticConfig(config).topics.map(topic => [topic.id, topic.questionCount]),
  );
  const seed = freePreviewAttemptSeed(slug);
  const sample = buildSessionQuestionSet([], config, seed, true);

  it("shows the same 25 questions across topics without exposing keys", () => {
    expect(original).toHaveLength(25);
    expect(sample).toHaveLength(25);
    expect(new Set(sample.map(q => q.id)).size).toBe(25);
    expect(new Set(sample.map(q => q.prompt)).size).toBe(25);
    expect(sample.every(q => q.examSlug === slug)).toBe(true);
    if (civicCounts[slug]) expect(auditCivicMcqBank(slug, sample)).toEqual([]);
    expect(buildSessionQuestionSet([], config, seed, true)).toEqual(sample);
    expect(buildMockExamFacts(config)).toMatchObject({
      free_questions_order: "fixed_preview",
      free_question_count: 25,
      free_duration_minutes: minutes[slug],
    });
    expect(new Set(sample.slice(0, 5).map(q => q.topicId)).size).toBeGreaterThanOrEqual(4);
    expect(new Set(sample.slice(0, cfa ? 10 : 6).map(q => q.topicId)).size).toBe(config.topics.length);
    expect(Object.fromEntries(config.topics.map(({ id }) =>
      [id, sample.filter(q => q.topicId === id).length],
    ))).toEqual(counts);
    for (const q of toPublicSessionQuestions(sample)) {
      expect(q).not.toHaveProperty("correctOptionId");
      expect(q).not.toHaveProperty("explanation");
      expect(q).not.toHaveProperty("distractorExplanations");
    }
  });

  it("keeps every explanation and key aligned after the visible option shuffle", () => {
    let longest = 0;
    for (const [index, q] of sample.entries()) {
      const source = original[index];
      expect(q.id).toBe(source.id);
      expect(q.id).toBe(`${slug}-preview-${String(index + 1).padStart(3, "0")}`);
      expect(["easy", "medium", "hard"]).toContain(source.difficulty);
      expect(source.sourceNote.trim().length).toBeGreaterThan(5);
      const notes: Partial<Record<string, string>> = source.distractorExplanations;
      expect(Object.keys(notes).sort()).toEqual(letters.filter(id => id !== source.correctOptionId));
      expect(q.options.map(o => o.id)).toEqual(letters);
      expect(new Set(q.options.map(o => o.text.trim().toLowerCase())).size).toBe(letters.length);
      const key = q.options.find(o => o.id === q.correctOptionId)!;
      if (q.options.every(o => o.text.length <= key.text.length)) longest++;
      expect(q.explanation.length).toBeGreaterThanOrEqual(60);
      for (const option of q.options) {
        const result = revealMockAnswer(sample, q.id, option.id)!;
        const originalId = source.options.find(o => o.text === option.text)!.id;
        expect(result.isCorrect).toBe(originalId === source.correctOptionId);
        expect(result.explanation).toBe(source.explanation);
        expect(result.distractorExplanation).toBe(notes[originalId] ?? null);
        if (result.isCorrect) expect(result.distractorExplanation).toBeNull();
        else expect(result.distractorExplanation!.length).toBeGreaterThanOrEqual(25);
      }
    }
    expect(longest).toBeLessThanOrEqual(7);
    for (const letter of letters) {
      const n = sample.filter(q => q.correctOptionId === letter).length;
      expect(n).toBeGreaterThanOrEqual(cfa ? 7 : 5);
      expect(n).toBeLessThanOrEqual(cfa ? 10 : 8);
    }
    const attempt = {
      examSlug: slug,
      attemptSeed: seed,
      answers: Object.fromEntries(sample.map(q => [q.id, q.correctOptionId])),
      elapsedSeconds: 300,
      startedAt: "2026-12-19T12:00:00Z",
      completedAt: "2026-12-19T12:05:00Z",
    };
    const report = scoreMockAttempt(freeDiagnosticConfig(config), sample, attempt);
    expect(report.correctCount).toBe(25);
    expect(report.topicResults.reduce((n, t) => n + t.total, 0)).toBe(25);
    const wrong = scoreMockAttempt(freeDiagnosticConfig(config), sample, {
      ...attempt,
      answers: Object.fromEntries(sample.map(q => [q.id, q.options.find(o => o.id !== q.correctOptionId)!.id])),
    });
    expect(wrong).toMatchObject({ correctCount: 0, totalCount: 25 });
    expect(wrong.questionReview.every(q => q.distractorExplanation)).toBe(true);
  });

  it("resumes old free drafts unchanged and never substitutes the sample in a paid session", () => {
    const bank: MockQuestion[] = config.topics.flatMap(topic =>
      Array.from({ length: topic.questionCount! }, (_, i) => ({
        ...sample[0], id: `original-${topic.id}-${i}`, topicId: topic.id,
      })),
    );
    const oldSeed = `uniprep-free-first25:${slug}`;
    expect(buildSessionQuestionSet(bank, config, oldSeed, true))
      .toEqual(shuffleSessionOptionsOnly(bank.slice(0, 25), oldSeed));
    expect(buildSessionQuestionSet(bank, config, seed, true)).toEqual(sample);
    const full = buildSessionQuestionSet(bank, config, seed, false);
    expect(full).toHaveLength(config.questionCount);
    expect(full.every(q => q.id.startsWith("original-"))).toBe(true);
  });
});

describe("curated civic free-sample copy", () => {
  it("does not describe France or Flanders as the first bank questions", () => {
    expect(curatedCivicFreeAccessClause("fr", 25)).not.toMatch(/premières|ordre fixe|banque/);
    expect(curatedCivicFreeAccessClause("nl", 25)).not.toMatch(/eerste|vaste volgorde/);
    const france = getMockExamConfig("naturalisation-francaise-readiness-check")!;
    const flanders = getMockExamConfig("belgium-flanders-mo-readiness-check")!;
    expect(civicMockAccessRuleOneAttempt(france, "fr")).toContain("tous les thèmes");
    expect(civicMockAccessRuleOneAttempt(france, "fr")).not.toContain("ordre fixe");
    expect(civicMockAccessRuleOneAttempt(flanders, "nl")).toContain("alle thema's");
    expect(civicMockAccessRuleOneAttempt(flanders, "nl")).not.toContain("vaste volgorde");
  });
});
