import { describe, expect, it } from "vitest";
import {
  examPassAnswerBlockTail,
  examPassOfferFor,
  examPassWhatYouGetFaqAnswer,
} from "./exam-pass-buyer";

describe("examPassOfferFor", () => {
  it("uses USD for France civique, Flanders MO, and CFA", () => {
    expect(examPassOfferFor({ examSlug: "naturalisation-francaise-readiness-check" })).toBe(
      "$25 Exam Pass (lifetime, this exam)",
    );
    expect(examPassOfferFor({ examSlug: "belgium-flanders-mo-readiness-check" })).toBe(
      "$25 Exam Pass (lifetime, this exam)",
    );
    expect(examPassOfferFor({ examSlug: "cfa-level-1-readiness-check" })).toBe(
      "$25 Exam Pass (lifetime, this exam)",
    );
  });
});

describe("examPassWhatYouGetFaqAnswer", () => {
  it("embeds USD list price for Belgium Flanders", () => {
    const answer = examPassWhatYouGetFaqAnswer({
      slug: "belgium-flanders-mo-readiness-check",
      questionCount: 60,
      shortTitle: "Flanders MO",
    });
    expect(answer).toContain("$25");
    expect(answer).not.toContain("€");
  });
});

describe("examPassAnswerBlockTail", () => {
  it("embeds USD for French civique mock", () => {
    const tail = examPassAnswerBlockTail({
      slug: "naturalisation-francaise-readiness-check",
      questionCount: 40,
      durationMinutes: 45,
    });
    expect(tail).toContain("$25");
    expect(tail).not.toContain("€");
  });
});