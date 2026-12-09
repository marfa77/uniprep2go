import { describe, expect, it } from "vitest";
import {
  filterServeableMockQuestions,
  isServeableMockQuestion,
  questionSkipServeabilityReason,
} from "./serveable-mock-questions";
import type { MockQuestion } from "./types";

function q(partial: Partial<MockQuestion> & Pick<MockQuestion, "id" | "prompt">): MockQuestion {
  return {
    examSlug: "demo-readiness-check",
    topicId: "general",
    options: [
      { id: "a", text: "Wrong A" },
      { id: "b", text: "Correct fact" },
      { id: "c", text: "Wrong C" },
      { id: "d", text: "Wrong D" },
    ],
    correctOptionId: "b",
    explanation: "Because the handbook says so with enough detail for tests.",
    distractorExplanations: { a: "No", c: "No", d: "No" },
    difficulty: "medium",
    sourceNote: "",
    ...partial,
  };
}

describe("serveable mock question filter", () => {
  it("drops placeholder distractor options", () => {
    const bad = q({
      id: "bad-1",
      prompt: "Qu'est-ce que la laïcité?",
      options: [
        { id: "a", text: "(Not this fact.) variant 1 for item -001" },
        { id: "b", text: "La séparation de l'État et des religions" },
        { id: "c", text: "Wrong" },
        { id: "d", text: "Also wrong" },
      ],
    });
    expect(questionSkipServeabilityReason(bad)).toBe("placeholder-option");
    expect(isServeableMockQuestion(bad)).toBe(false);
  });

  it("drops personal / interview-style items", () => {
    const bad = q({
      id: "bad-2",
      prompt: "Participez-vous à des activités associatives ou culturelles?",
      options: [
        { id: "a", text: "No" },
        { id: "b", text: "Réponse personnelle — valorisez toute participation" },
        { id: "c", text: "No" },
        { id: "d", text: "No" },
      ],
      correctOptionId: "b",
      explanation: "Réponse personnelle — valorisez toute participation",
    });
    expect(questionSkipServeabilityReason(bad)).toBe("personal-interview");
  });

  it("keeps factual civic stems", () => {
    const placeholder = q({
      id: "bad-1",
      prompt: "Qu'est-ce que la laïcité?",
      options: [
        { id: "a", text: "(Not this fact.) variant 1 for item -001" },
        { id: "b", text: "La séparation de l'État et des religions" },
        { id: "c", text: "Wrong" },
        { id: "d", text: "Also wrong" },
      ],
    });
    const ok = q({
      id: "ok-1",
      prompt: "Quelle est la devise de la République française?",
      options: [
        { id: "a", text: "Liberté / Égalité / Fraternité" },
        { id: "b", text: "Travail / Famille / Patrie" },
        { id: "c", text: "Paix / Unité / Justice" },
        { id: "d", text: "Ordre / Progrès / Travail" },
      ],
      correctOptionId: "a",
    });
    expect(isServeableMockQuestion(ok)).toBe(true);
    expect(filterServeableMockQuestions([placeholder, ok]).map((item) => item.id)).toEqual(["ok-1"]);
  });
});