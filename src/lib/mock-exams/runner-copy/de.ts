import type { MockRunnerCopy } from "./types";

export const DE: MockRunnerCopy = {
  examBadge: "Prüfung",
  learnBadge: "Lernen",
  exit: "Beenden",
  previous: "Zurück",
  next: "Weiter",
  seeResults: "Ergebnisse ansehen",
  seeReport: "Bericht ansehen",
  answeredProgress: (answered, total) => `${answered} von ${total} beantwortet`,
  questionPosition: (index, total) => `Frage ${index} von ${total}`,
  timeRemainingTitle: "Verbleibende Zeit",
  reviewEyebrow: "Prüfung · Überblick",
  reviewTitle: "Ihre Ergebnisse sind bereit",
  reviewLead: (seeResultsLabel) =>
    `Tippen Sie auf ${seeResultsLabel} für Themenergebnisse und Nachholplan. Unbeantwortete Fragen zählen als falsch — Sie können jederzeit früher beenden.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} von ${total} beantwortet · ${elapsed} vergangen`,
  timeUp: "Die Zeit ist um — öffnen Sie unten Ihren Vorbereitungsbericht.",
  jumpToQuestion: "Zu einer Frage springen (optional)",
  answeredTag: "Beantwortet",
  blankTag: "Leer",
  reviewBarSummary: (answered, total) =>
    `${answered} von ${total} beantwortet · Leerfelder zählen als falsch`,
  seeMyResults: "Meine Ergebnisse ansehen",
  continueExam: "Prüfung fortsetzen",
  correct: "Richtig",
  incorrect: "Falsch",
  learnYourAnswerPrefix: "Ihre Antwort · ",
  correctAnswer: "Richtige Antwort:",
  whyCorrect: "Warum das richtig ist",
  whyWrong: "Warum Ihre Antwort falsch war",
  answerChoicesLabel: "Antwortmöglichkeiten",
};