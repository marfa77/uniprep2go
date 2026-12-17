import type { MockRunnerCopy } from "./types";

export const DA: MockRunnerCopy = {
  examBadge: "Eksamen",
  learnBadge: "Lær",
  exit: "Afslut",
  previous: "Forrige",
  next: "Næste",
  seeResults: "Se resultater",
  seeReport: "Se rapport",
  answeredProgress: (answered, total) => `${answered} af ${total} besvaret`,
  questionPosition: (index, total) => `Spørgsmål ${index} af ${total}`,
  timeRemainingTitle: "Resterende tid",
  reviewEyebrow: "Eksamen · gennemgang",
  reviewTitle: "Dine resultater er klar",
  reviewLead: (seeResultsLabel) =>
    `Tryk på ${seeResultsLabel} for emnescores og genopretningsplan. Ubesvarede spørgsmål tæller som forkerte — du kan afslutte tidligere når som helst.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} af ${total} besvaret · ${elapsed} forløbet`,
  timeUp: "Tiden er ude — åbn din beredskabsrapport nedenfor.",
  jumpToQuestion: "Gå til et spørgsmål (valgfrit)",
  answeredTag: "Besvaret",
  blankTag: "Tom",
  reviewBarSummary: (answered, total) =>
    `${answered} af ${total} besvaret · tomme tæller som forkerte`,
  seeMyResults: "Se mine resultater",
  continueExam: "Fortsæt eksamen",
  correct: "Korrekt",
  incorrect: "Forkert",
  learnYourAnswerPrefix: "Dit svar · ",
  correctAnswer: "Korrekt svar:",
  whyCorrect: "Hvorfor det er korrekt",
  whyWrong: "Hvorfor dit svar var forkert",
  answerChoicesLabel: "Svarmuligheder",
};