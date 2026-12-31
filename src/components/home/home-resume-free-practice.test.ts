import { describe, expect, it } from "vitest";
import { homeResumeFreePracticeHref } from "./home-resume-free-practice";

describe("homeResumeFreePracticeHref", () => {
  it("returns the mock URL for an in-progress free attempt", () => {
    expect(
      homeResumeFreePracticeHref({
        slug: "cfa-level-1-readiness-check",
        mode: "exam",
        at: new Date().toISOString(),
        completed: false,
      }),
    ).toBe("/mock-exams/cfa-level-1-readiness-check");
  });

  it("returns null when the attempt is completed or expired", () => {
    expect(
      homeResumeFreePracticeHref({
        slug: "cfa-level-1-readiness-check",
        mode: "exam",
        at: new Date().toISOString(),
        completed: true,
      }),
    ).toBeNull();
  });
});