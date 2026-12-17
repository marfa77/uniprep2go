import type { MockRunnerCopy } from "./types";

export const NL: MockRunnerCopy = {
  examBadge: "Examen",
  learnBadge: "Leren",
  exit: "Afsluiten",
  previous: "Vorige",
  next: "Volgende",
  seeResults: "Resultaten bekijken",
  seeReport: "Rapport bekijken",
  answeredProgress: (answered, total) => `${answered} van ${total} beantwoord`,
  questionPosition: (index, total) => `Vraag ${index} van ${total}`,
  timeRemainingTitle: "Resterende tijd",
  reviewEyebrow: "Examen · overzicht",
  reviewTitle: "Uw resultaten zijn klaar",
  reviewLead: (seeResultsLabel) =>
    `Tik op ${seeResultsLabel} voor scores per onderwerp en herstelplan. Onbeantwoorde vragen tellen als fout — u kunt altijd eerder stoppen.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} van ${total} beantwoord · ${elapsed} verstreken`,
  timeUp: "De tijd is om — open hieronder uw gereedheidsrapport.",
  jumpToQuestion: "Ga naar een vraag (optioneel)",
  answeredTag: "Beantwoord",
  blankTag: "Leeg",
  reviewBarSummary: (answered, total) =>
    `${answered} van ${total} beantwoord · lege antwoorden tellen als fout`,
  seeMyResults: "Mijn resultaten bekijken",
  continueExam: "Examen voortzetten",
  correct: "Juist",
  incorrect: "Fout",
  learnYourAnswerPrefix: "Uw antwoord · ",
  correctAnswer: "Juiste antwoord:",
  whyCorrect: "Waarom dit juist is",
  whyWrong: "Waarom uw antwoord fout was",
  answerChoicesLabel: "Antwoordkeuzes",
};