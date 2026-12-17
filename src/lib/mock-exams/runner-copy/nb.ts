import type { MockRunnerCopy } from "./types";

export const NB: MockRunnerCopy = {
  examBadge: "Eksamen",
  learnBadge: "Lær",
  exit: "Avslutt",
  previous: "Forrige",
  next: "Neste",
  seeResults: "Se resultater",
  seeReport: "Se rapport",
  answeredProgress: (answered, total) => `${answered} av ${total} besvart`,
  questionPosition: (index, total) => `Spørsmål ${index} av ${total}`,
  timeRemainingTitle: "Gjenstående tid",
  reviewEyebrow: "Eksamen · gjennomgang",
  reviewTitle: "Resultatene dine er klare",
  reviewLead: (seeResultsLabel) =>
    `Trykk på ${seeResultsLabel} for emnescore og utbedringsplan. Ubesvarte spørsmål teller som feil — du kan avslutte tidligere når som helst.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} av ${total} besvart · ${elapsed} gått`,
  timeUp: "Tiden er ute — åpne beredskapsrapporten nedenfor.",
  jumpToQuestion: "Gå til et spørsmål (valgfritt)",
  answeredTag: "Besvart",
  blankTag: "Tom",
  reviewBarSummary: (answered, total) =>
    `${answered} av ${total} besvart · tomme teller som feil`,
  seeMyResults: "Se mine resultater",
  continueExam: "Fortsett eksamen",
  correct: "Riktig",
  incorrect: "Feil",
  learnYourAnswerPrefix: "Svaret ditt · ",
  correctAnswer: "Riktig svar:",
  whyCorrect: "Hvorfor dette er riktig",
  whyWrong: "Hvorfor svaret ditt var feil",
  answerChoicesLabel: "Svaralternativer",
};