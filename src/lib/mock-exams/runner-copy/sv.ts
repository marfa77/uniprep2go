import type { MockRunnerCopy } from "./types";

export const SV: MockRunnerCopy = {
  examBadge: "Prov",
  learnBadge: "Lär",
  exit: "Avsluta",
  previous: "Föregående",
  next: "Nästa",
  seeResults: "Se resultat",
  seeReport: "Se rapport",
  answeredProgress: (answered, total) => `${answered} av ${total} besvarade`,
  questionPosition: (index, total) => `Fråga ${index} av ${total}`,
  timeRemainingTitle: "Återstående tid",
  reviewEyebrow: "Prov · genomgång",
  reviewTitle: "Dina resultat är klara",
  reviewLead: (seeResultsLabel) =>
    `Tryck på ${seeResultsLabel} för ämnepoäng och åtgärdsplan. Obesvarade frågor räknas som fel — du kan avsluta tidigare när som helst.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} av ${total} besvarade · ${elapsed} förflutet`,
  timeUp: "Tiden är ute — öppna beredskapsrapporten nedan.",
  jumpToQuestion: "Gå till en fråga (valfritt)",
  answeredTag: "Besvarad",
  blankTag: "Tom",
  reviewBarSummary: (answered, total) =>
    `${answered} av ${total} besvarade · tomma räknas som fel`,
  seeMyResults: "Se mina resultat",
  continueExam: "Fortsätt provet",
  correct: "Rätt",
  incorrect: "Fel",
  learnYourAnswerPrefix: "Ditt svar · ",
  correctAnswer: "Rätt svar:",
  whyCorrect: "Varför det är rätt",
  whyWrong: "Varför ditt svar var fel",
  answerChoicesLabel: "Svarsalternativ",
};