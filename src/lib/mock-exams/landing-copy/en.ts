import type { MockLandingCopy } from "./types";

export const EN: MockLandingCopy = {
  questionsLabel: "Questions",
  timingLabel: "Timing",
  learnModeLabel: "Learn mode",
  readinessTargetLabel: "Readiness target",
  timedLearnSubtitle: "Untimed · instant feedback",
  practiceModeAria: "Practice mode",
  startPanelAria: "Timed practice test start",
  examModeTitle: "Exam mode",
  examModeSubtitle: "Timed diagnostic, feedback after submit",
  learnModeTitle: "Learn mode",
  learnModeSubtitle: "Instant explanations after each answer",
  startingLabel: "Starting…",
  startLearnMode: "Start learn mode",
  startTimedExam: "Start timed exam",
  startDiagnostic: (count) => `Start diagnostic · ${count} questions`,
  startFreeDiagnostic: (count) => `Start free ${count}-question diagnostic`,
  startFullMock: (count) => `Start full ${count}-question mock`,
  examBrief: [
    "Timed diagnostic — match real exam pacing",
    "No answers shown until you submit",
    "Full topic report and study plan at the end",
  ],
  learnBrief: [
    "Untimed — focus on understanding each item",
    "Instant correct/incorrect + explanations",
    "Same full topic report when you finish",
  ],
  untimedInstantFeedback: "Untimed · instant feedback",
  minutesDuration: (minutes) => `${minutes} minutes`,
};