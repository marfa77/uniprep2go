import { describe, expect, it } from "vitest";
import type { MockQuestionReview } from "./types";
import {
  FREE_QUESTION_REVIEW_PREVIEW_COUNT,
  gateMockReportQuestionReview,
  gateMockReportReadiness,
  getQuestionReviewGateCopy,
  hasFullMockReportAccess,
  hasFullQuestionReviewAccess,
  lockedQuestionExplanationCount,
  orderQuestionReviewForPreview,
  pickPreviewUnlockedQuestionIds,
} from "./question-review-gate";

function reviewItem(
  id: string,
  isCorrect: boolean,
  explanation = `Explanation for ${id}`,
): MockQuestionReview {
  return {
    questionId: id,
    topicId: "t1",
    topicLabel: "Topic",
    prompt: `Prompt ${id}`,
    formula: null,
    options: [{ id: "a", text: "A" }],
    correctOptionId: "a",
    userOptionId: isCorrect ? "a" : "b",
    isCorrect,
    explanation,
    distractorExplanation: isCorrect ? null : `Why wrong ${id}`,
  };
}

const miniReport = {
  examSlug: "test",
  examTitle: "Test",
  verdict: "NO PASS" as const,
  verdictExplanation: "",
  scorePercent: 50,
  correctCount: 1,
  totalCount: 5,
  passThresholdPercent: 70,
  topicResults: [],
  pacing: {
    durationMinutes: 60,
    elapsedSeconds: 120,
    averageSecondsPerQuestion: 24,
    recommendedSecondsPerQuestion: 60,
    pacingStatus: "ahead" as const,
    pacingNote: "",
  },
  repairPlan: [],
  disclaimer: "",
  linkedDeckSlug: "deck",
  linkedDeckUrl: "/decks/deck",
  questionReview: [
    reviewItem("q1", true),
    reviewItem("q2", false),
    reviewItem("q3", false),
    reviewItem("q4", false),
    reviewItem("q5", true),
  ],
};

describe("hasFullQuestionReviewAccess", () => {
  it("grants full access for Exam Pass owners and paid sessions", () => {
    expect(
      hasFullQuestionReviewAccess({
        paywallEnabled: true,
        examPassUnlocked: true,
        sessionWasFree: true,
      }),
    ).toBe(true);
    expect(
      hasFullQuestionReviewAccess({
        paywallEnabled: true,
        examPassUnlocked: false,
        sessionWasFree: false,
      }),
    ).toBe(true);
  });

  it("gates free diagnostic when paywall is on and no Exam Pass", () => {
    expect(
      hasFullQuestionReviewAccess({
        paywallEnabled: true,
        examPassUnlocked: false,
        sessionWasFree: true,
      }),
    ).toBe(false);
    expect(
      hasFullQuestionReviewAccess({
        paywallEnabled: false,
        examPassUnlocked: false,
        sessionWasFree: true,
      }),
    ).toBe(true);
  });
});

describe("preview question pick", () => {
  it("prioritizes incorrect answers for the first three slots", () => {
    const ordered = orderQuestionReviewForPreview(miniReport.questionReview);
    expect(ordered.slice(0, 3).every((item) => !item.isCorrect)).toBe(true);
    const ids = pickPreviewUnlockedQuestionIds(miniReport.questionReview);
    expect(ids.size).toBe(FREE_QUESTION_REVIEW_PREVIEW_COUNT);
    expect(ids.has("q2")).toBe(true);
    expect(ids.has("q3")).toBe(true);
    expect(ids.has("q4")).toBe(true);
    expect(ids.has("q1")).toBe(false);
  });

  it("falls back to first questions when fewer than three are wrong", () => {
    const review = [reviewItem("a", true), reviewItem("b", true), reviewItem("c", false)];
    const ids = pickPreviewUnlockedQuestionIds(review);
    expect([...ids]).toEqual(["c", "a", "b"]);
    expect(lockedQuestionExplanationCount(review.length, ids.size)).toBe(0);
  });
});

describe("gateMockReportReadiness", () => {
  it("clears readiness copy and repair plan for gated users", () => {
    const gated = gateMockReportReadiness(miniReport, false);
    expect(gated.verdictExplanation).toBe("");
    expect(gated.repairPlan).toEqual([]);
    expect(gateMockReportReadiness(miniReport, true)).toEqual(miniReport);
  });
});

describe("hasFullMockReportAccess", () => {
  it("matches question review access rules", () => {
    expect(
      hasFullMockReportAccess({
        paywallEnabled: true,
        examPassUnlocked: false,
        sessionWasFree: true,
      }),
    ).toBe(false);
  });
});

describe("gateMockReportQuestionReview", () => {
  it("redacts explanations beyond the preview for gated users", () => {
    const gated = gateMockReportQuestionReview(miniReport, false);
    const unlocked = pickPreviewUnlockedQuestionIds(miniReport.questionReview);
    for (const item of gated.questionReview) {
      if (unlocked.has(item.questionId)) {
        expect(item.explanation.length).toBeGreaterThan(0);
      } else {
        expect(item.explanation).toBe("");
        expect(item.distractorExplanation).toBeNull();
      }
    }
  });

  it("leaves the report untouched for full access", () => {
    expect(gateMockReportQuestionReview(miniReport, true)).toEqual(miniReport);
  });
});

describe("getQuestionReviewGateCopy", () => {
  it("includes mandatory EN and FR explanation-in-pass messaging", () => {
    expect(getQuestionReviewGateCopy("en").paidIncludesFullExplanations).toContain(
      "full error explanations",
    );
    expect(getQuestionReviewGateCopy("fr").paidIncludesFullExplanations).toContain(
      "corrections détaillées",
    );
  });
});