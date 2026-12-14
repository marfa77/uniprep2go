import { describe, expect, it } from "vitest";
import { getMockExamConfig } from "./configs";
import {
  buildMockOfficialSourceTrustBody,
  isPlaceholderOfficialFormat,
  mockSessionMatchesOfficialFormat,
  officialSpecsFromExamFacts,
} from "./mock-format-honesty";

describe("mock-format-honesty", () => {
  it("detects wave placeholder official format", () => {
    expect(
      isPlaceholderOfficialFormat(
        "Timed multiple-choice knowledge assessment; verify the current official outline with NCSBN.",
      ),
    ).toBe(true);
    expect(isPlaceholderOfficialFormat("41 digital MCQ / 120 minutes")).toBe(false);
  });

  it("marks SIE mock as unofficial vs 80Q official facts", () => {
    const sie = getMockExamConfig("sie-full-mock");
    expect(sie).toBeTruthy();
    const specs = officialSpecsFromExamFacts({
      exam_name: "SIE",
      administered_by: "FINRA",
      question_count: "80 items (75 scored + 5 pretest)",
      time_limit: "105 minutes",
      passing_score: "70",
      verify_at_url: "https://example.com",
    });
    expect(specs?.questionCount).toBe(80);
    expect(mockSessionMatchesOfficialFormat(sie!, specs!)).toBe(false);
    const body = buildMockOfficialSourceTrustBody({
      config: sie!,
      examFacts: {
        exam_name: "SIE",
        administered_by: "FINRA",
        question_count: "80 items (75 scored + 5 pretest)",
        time_limit: "105 minutes",
        passing_score: "70",
        verify_at_url: "https://example.com",
      },
      certifier: "FINRA",
    });
    expect(body).toContain("Unofficial practice");
    expect(body).toContain("80 questions");
    expect(body).toContain("105 minutes");
  });

  it("uses total PTCE question count when pretest items are listed", () => {
    const ptcb = getMockExamConfig("ptcb-pharmacy-technician-mock");
    expect(ptcb).toBeTruthy();
    const specs = officialSpecsFromExamFacts({
      exam_name: "PTCE",
      administered_by: "Pharmacy Technician Certification Board (PTCB)",
      question_count: "90 multiple-choice (80 scored + 10 unscored pretest)",
      scored_count: "80",
      time_limit:
        "1 hour 50 minutes exam time (~2 hours total with 5-minute tutorial and 5-minute post-exam survey)",
      passing_score: "1,400 scaled score",
      verify_at_url: "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
    });
    expect(specs?.questionCount).toBe(90);
    expect(specs?.durationMinutes).toBe(110);
    expect(mockSessionMatchesOfficialFormat(ptcb!, specs!)).toBe(true);
    const body = buildMockOfficialSourceTrustBody({
      config: ptcb!,
      examFacts: {
        exam_name: "PTCE",
        administered_by: "Pharmacy Technician Certification Board (PTCB)",
        question_count: "90 multiple-choice (80 scored + 10 unscored pretest)",
        scored_count: "80",
        time_limit:
          "1 hour 50 minutes exam time (~2 hours total with 5-minute tutorial and 5-minute post-exam survey)",
        passing_score: "1,400 scaled score",
        verify_at_url: "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
      },
      certifier: "PTCB",
    });
    expect(body).toContain("Matches the official format");
    expect(body).not.toContain("80 questions");
  });

  it("uses not verified yet when format is placeholder and no facts", () => {
    const az = getMockExamConfig("al-real-estate-readiness-check");
    expect(az).toBeTruthy();
    const body = buildMockOfficialSourceTrustBody({
      config: az!,
      officialFormat:
        "Timed multiple-choice knowledge assessment; verify the current official outline with Arizona Department of Real Estate.",
      certifier: "Arizona DRE",
    });
    expect(body).toContain("Official format: not verified yet");
  });
});