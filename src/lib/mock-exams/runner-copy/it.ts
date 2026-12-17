import type { MockRunnerCopy } from "./types";

export const IT: MockRunnerCopy = {
  examBadge: "Esame",
  learnBadge: "Impara",
  exit: "Esci",
  previous: "Precedente",
  next: "Successivo",
  seeResults: "Vedi risultati",
  seeReport: "Vedi rapporto",
  answeredProgress: (answered, total) => `${answered} su ${total} risposte`,
  questionPosition: (index, total) => `Domanda ${index} su ${total}`,
  timeRemainingTitle: "Tempo rimanente",
  reviewEyebrow: "Esame · revisione",
  reviewTitle: "I tuoi risultati sono pronti",
  reviewLead: (seeResultsLabel) =>
    `Tocca ${seeResultsLabel} per punteggi per argomento e piano di ripasso. Le domande senza risposta contano come errate — puoi terminare prima in qualsiasi momento.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} su ${total} risposte · ${elapsed} trascorsi`,
  timeUp: "Il tempo è scaduto — apri il rapporto di preparazione qui sotto.",
  jumpToQuestion: "Vai a una domanda (facoltativo)",
  answeredTag: "Risposta data",
  blankTag: "Vuota",
  reviewBarSummary: (answered, total) =>
    `${answered} su ${total} risposte · le vuote contano come errate`,
  seeMyResults: "Vedi i miei risultati",
  continueExam: "Continua l'esame",
  correct: "Corretta",
  incorrect: "Errata",
  learnYourAnswerPrefix: "La tua risposta · ",
  correctAnswer: "Risposta corretta:",
  whyCorrect: "Perché è corretta",
  whyWrong: "Perché la tua risposta è errata",
  answerChoicesLabel: "Scelte di risposta",
};