import type { MockRunnerCopy } from "./types";

export const EN: MockRunnerCopy = {
  examBadge: "Exam",
  learnBadge: "Learn",
  exit: "Exit",
  previous: "Previous",
  next: "Next",
  seeResults: "See results",
  seeReport: "See report",
  answeredProgress: (answered, total) => `${answered} of ${total} answered`,
  questionPosition: (index, total) => `Question ${index} of ${total}`,
  timeRemainingTitle: "Time remaining",
  reviewEyebrow: "Exam · review",
  reviewTitle: "Your results are ready",
  reviewLead: (seeResultsLabel) =>
    `Tap ${seeResultsLabel} for your topic scores and repair plan. Unanswered items count as incorrect — you can finish early anytime.`,
  reviewProgress: (answered, total, elapsed) => `${answered} of ${total} answered · ${elapsed} elapsed`,
  timeUp: "Time is up — open your readiness report below.",
  jumpToQuestion: "Jump to a question (optional)",
  answeredTag: "Answered",
  blankTag: "Blank",
  reviewBarSummary: (answered, total) =>
    `${answered} of ${total} answered · blanks score as incorrect`,
  seeMyResults: "See my results",
  continueExam: "Continue exam",
  correct: "Correct",
  incorrect: "Incorrect",
  learnYourAnswerPrefix: "Your answer · ",
  correctAnswer: "Correct answer:",
  whyCorrect: "Why this is correct",
  whyWrong: "Why your answer was wrong",
  answerChoicesLabel: "Answer choices",
};