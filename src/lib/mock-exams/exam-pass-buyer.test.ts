import { describe, expect, it } from "vitest";
import {
  examPassAnswerBlockTail,
  examPassOfferFor,
  examPassWhatYouGetFaqAnswer,
} from "./exam-pass-buyer";

describe("examPassOfferFor", () => {
  it("uses EUR TTC for France civique and USD for CFA", () => {
    expect(examPassOfferFor({ examSlug: "naturalisation-francaise-readiness-check" })).toBe(
      "25 € TTC Exam Pass (lifetime, this exam)",
    );
    expect(examPassOfferFor({ examSlug: "belgium-flanders-mo-readiness-check" })).toBe(
      "25 € incl. btw Exam Pass (lifetime, this exam)",
    );
    expect(examPassOfferFor({ examSlug: "cfa-level-1-readiness-check" })).toBe(
      "$25 Exam Pass (lifetime, this exam)",
    );
  });
});

describe("examPassWhatYouGetFaqAnswer", () => {
  it("embeds eurozone list price for Belgium Flanders", () => {
    const answer = examPassWhatYouGetFaqAnswer({
      slug: "belgium-flanders-mo-readiness-check",
      questionCount: 60,
      shortTitle: "Flanders MO",
    });
    expect(answer).toContain("25 € incl. btw");
    expect(answer).not.toContain("$25");
  });
});

describe("examPassAnswerBlockTail", () => {
  it("embeds EUR for French civique mock", () => {
    const tail = examPassAnswerBlockTail({
      slug: "naturalisation-francaise-readiness-check",
      questionCount: 40,
      durationMinutes: 45,
    });
    expect(tail).toContain("25 € TTC");
  });
});