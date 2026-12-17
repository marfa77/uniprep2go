import { describe, expect, it } from "vitest";
import { mockRunnerUiLocale } from "./runner-ui-locale";
import { getMockRunnerCopy } from "./mock-runner-copy";
import { getMockLandingCopy } from "./mock-landing-copy";
import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG } from "./civic-mock-ui-slugs";

describe("mockRunnerUiLocale", () => {
  it("uses French chrome for civic and regional French mocks", () => {
    for (const slug of [
      "naturalisation-francaise-readiness-check",
      "naturalisation-suisse-readiness-check",
      "belgium-wallonie-citoyennete-readiness-check",
      "luxembourg-vivre-ensemble-readiness-check",
    ]) {
      expect(mockRunnerUiLocale(slug)).toBe("fr");
      expect(getMockRunnerCopy(mockRunnerUiLocale(slug)).next).toBe("Suivant");
    }
  });

  it("keeps English chrome for US mocks", () => {
    expect(mockRunnerUiLocale("ptcb-pharmacy-technician-mock")).toBe("en");
    expect(getMockRunnerCopy(mockRunnerUiLocale("ptcb-pharmacy-technician-mock")).next).toBe(
      "Next",
    );
  });

  it("maps each civic slug to localized runner and landing chrome", () => {
    const expectedNext: Partial<Record<string, string>> = {
      es: "Siguiente",
      de: "Weiter",
      nl: "Volgende",
      it: "Successivo",
      pt: "Seguinte",
      cs: "Další",
      pl: "Dalej",
      da: "Næste",
      fi: "Seuraava",
      nb: "Neste",
      sv: "Nästa",
    };

    for (const [slug, locale] of Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG)) {
      if (locale === "fr") continue;
      expect(mockRunnerUiLocale(slug)).toBe(locale);
      const next = expectedNext[locale];
      expect(getMockRunnerCopy(locale).next).toBe(next);
      expect(getMockLandingCopy(locale).examModeTitle).not.toBe("Exam mode");
    }
  });
});