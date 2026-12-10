import { describe, expect, it } from "vitest";
import { mockRunnerUiLocale } from "./runner-ui-locale";
import { getMockRunnerCopy } from "./mock-runner-copy";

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
});