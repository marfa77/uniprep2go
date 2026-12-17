import { describe, expect, it } from "vitest";
import { htmlLangForPathname } from "./html-lang";
import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG } from "./mock-exams/civic-mock-ui-slugs";

describe("htmlLangForPathname", () => {
  it("maps civic mock pages to document lang", () => {
    expect(htmlLangForPathname("/mock-exams/ccse-espana-readiness-check")).toBe("es");
    expect(htmlLangForPathname("/mock-exams/leben-in-deutschland-readiness-check")).toBe("de");
    expect(htmlLangForPathname("/mock-exams/belgium-flanders-mo-readiness-check")).toBe("nl-BE");
    expect(htmlLangForPathname("/mock-exams/naturalisation-francaise-readiness-check")).toBe("fr");
  });

  it("registers every civic slug mock path", () => {
    for (const slug of Object.keys(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG)) {
      expect(htmlLangForPathname(`/mock-exams/${slug}`)).not.toBe("en");
    }
  });

  it("defaults to English for finance mocks", () => {
    expect(htmlLangForPathname("/mock-exams/cfa-level-1-readiness-check")).toBe("en");
  });
});