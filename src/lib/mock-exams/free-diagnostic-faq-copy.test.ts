import { describe, expect, it } from "vitest";
import { getMockExamConfig } from "./configs";
import {
  freeDiagnosticFirstQuestionsFaqSnippet,
  freeDiagnosticWhyFaqAnswer,
} from "./free-diagnostic-faq-copy";

describe("freeDiagnosticFaqCopy", () => {
  it("does not claim topic-weight sampling for civic mocks", () => {
    const config = getMockExamConfig("ccse-espana-readiness-check")!;
    const en = freeDiagnosticWhyFaqAnswer(config, "en");
    const es = freeDiagnosticWhyFaqAnswer(config, "es");
    expect(en.toLowerCase()).toContain("first 25 questions");
    expect(en.toLowerCase()).not.toContain("topic weight");
    expect(es.toLowerCase()).toContain("primeras");
    expect(es.toLowerCase()).not.toContain("topic weight");
    expect(freeDiagnosticFirstQuestionsFaqSnippet(config).toLowerCase()).toContain("25 questions from all topics");
  });
});