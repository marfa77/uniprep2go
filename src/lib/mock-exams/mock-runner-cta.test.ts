import { describe, expect, it } from "vitest";
import { mockExamToolbarCtaState } from "./mock-runner-cta";

describe("mockExamToolbarCtaState", () => {
  it("keeps Next primary in the middle of the exam with unanswered items", () => {
    expect(
      mockExamToolbarCtaState({ currentIndex: 0, questionCount: 25, answeredCount: 1 }),
    ).toEqual({ promoteSeeResults: false });
    expect(
      mockExamToolbarCtaState({ currentIndex: 10, questionCount: 25, answeredCount: 5 }),
    ).toEqual({ promoteSeeResults: false });
  });

  it("promotes See results on the last question", () => {
    expect(
      mockExamToolbarCtaState({ currentIndex: 24, questionCount: 25, answeredCount: 1 }),
    ).toEqual({ promoteSeeResults: true });
  });

  it("promotes See results when every question is answered before the last screen", () => {
    expect(
      mockExamToolbarCtaState({ currentIndex: 0, questionCount: 25, answeredCount: 25 }),
    ).toEqual({ promoteSeeResults: true });
  });
});