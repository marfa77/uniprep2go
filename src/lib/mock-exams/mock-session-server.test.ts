import { describe, expect, it, vi } from "vitest";
import { freePreviewAttemptSeed } from "./free-preview";
import { buildSessionQuestionSet } from "./mock-session-server";
import type { MockExamConfig, MockQuestion } from "./types";

function factual(id: string, topicId: string): MockQuestion {
  return {
    id,
    examSlug: "naturalisation-francaise-readiness-check",
    topicId,
    prompt: `Question factuelle ${id} avec assez de texte pour un examen civique sérieux?`,
    options: [
      { id: "a", text: "Réponse correcte factuelle pour l'item" },
      { id: "b", text: "Idée plausible mais fausse sur le même thème" },
      { id: "c", text: "Autre idée plausible mais incorrecte" },
      { id: "d", text: "Encore une option incorrecte plausible" },
    ],
    correctOptionId: "a",
    explanation: "Explication pédagogique avec au moins quarante caractères minimum requis.",
    distractorExplanations: {
      b: "Confusion fréquente.",
      c: "Mauvaise lecture.",
      d: "Hors sujet.",
    },
    difficulty: "medium",
    sourceNote: "",
  };
}

const frConfig: MockExamConfig = {
  slug: "naturalisation-francaise-readiness-check",
  title: "Examen civique",
  shortTitle: "Examen civique",
  status: "live",
  durationMinutes: 45,
  questionCount: 40,
  passPercent: 80,
  freeQuestionCount: 25,
  topics: [
    { id: "principes-valeurs", label: "P", questionCount: 8, weightPercent: 20, targetPercent: 80 },
    { id: "systeme-institutionnel", label: "S", questionCount: 8, weightPercent: 20, targetPercent: 80 },
    { id: "droits-devoirs", label: "D", questionCount: 8, weightPercent: 20, targetPercent: 80 },
    { id: "histoire-culture", label: "H", questionCount: 8, weightPercent: 20, targetPercent: 80 },
    { id: "vivre-societe", label: "V", questionCount: 8, weightPercent: 20, targetPercent: 80 },
  ],
  linkedDeckSlug: "naturalisation-francaise-anki-deck",
  description: "",
  examBody: "",
  questionSourceNote: "",
  lastUpdated: "2026-12-09",
  searchAliases: [],
};

describe("buildSessionQuestionSet", () => {
  it("never includes placeholder-option questions from the bank", () => {
    const junk: MockQuestion = {
      ...factual("junk", "principes-valeurs"),
      options: [
        { id: "a", text: "(Not this fact.) variant 1 for item -001" },
        { id: "b", text: "Bon" },
        { id: "c", text: "Mauvais" },
        { id: "d", text: "Mauvais 2" },
      ],
    };
    const bank = [
      junk,
      ...Array.from({ length: 30 }, (_, i) => factual(`ok-${i}`, "principes-valeurs")),
    ];
    const session = buildSessionQuestionSet(bank, frConfig, "seed-a", true);
    for (const question of session) {
      const texts = question.options.map((o) => o.text).join(" ");
      expect(texts).not.toMatch(/Not this fact/i);
    }
  });

  it("balances free preview questions across topics in deterministic order", () => {
    const topicIds = frConfig.topics.map((topic) => topic.id);
    const bank: MockQuestion[] = [];
    for (const topicId of topicIds) {
      for (let i = 0; i < 12; i += 1) {
        bank.push(factual(`${topicId}-${i}`, topicId));
      }
    }
    const a = buildSessionQuestionSet(bank, frConfig, "random-seed-a", true);
    const b = buildSessionQuestionSet(bank, frConfig, "random-seed-b", true);
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id));
    expect(a).toHaveLength(25);
    const topicsHit = new Set(a.map((q) => q.topicId));
    expect(topicsHit.size).toBe(5);
    for (const topicId of topicIds) {
      expect(a.filter((q) => q.topicId === topicId)).toHaveLength(5);
    }
    expect(freePreviewAttemptSeed(frConfig.slug)).toContain(frConfig.slug);
  });

  it("serves a shorter free session when the clean pool is smaller than 25", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const bank = Array.from({ length: 12 }, (_, i) => factual(`short-${i}`, "histoire-culture"));
    const session = buildSessionQuestionSet(bank, frConfig, "seed-b", true);
    expect(session.length).toBe(12);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});