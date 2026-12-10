import { describe, expect, it } from "vitest";
import { getMockLandingCopy } from "./mock-landing-copy";
import { mockRunnerUiLocale } from "./runner-ui-locale";

describe("mock landing copy", () => {
  it("keeps English start-card strings for US mocks", () => {
    const copy = getMockLandingCopy(mockRunnerUiLocale("cfa-level-1-readiness-check"));
    expect(copy.examModeTitle).toBe("Exam mode");
    expect(copy.startTimedExam).toBe("Start timed exam");
  });

  it("localizes French civique and Wallonie start-card strings", () => {
    for (const slug of [
      "naturalisation-francaise-readiness-check",
      "belgium-wallonie-citoyennete-readiness-check",
    ] as const) {
      const copy = getMockLandingCopy(mockRunnerUiLocale(slug));
      expect(copy.examModeTitle).toBe("Mode examen");
      expect(copy.startTimedExam).toBe("Lancer le test chronométré");
      expect(copy.examModeSubtitle).toMatch(/chronométré/i);
    }
  });
});