import type { MockRunnerCopy } from "./types";

export const CS: MockRunnerCopy = {
  examBadge: "Zkouška",
  learnBadge: "Učení",
  exit: "Ukončit",
  previous: "Předchozí",
  next: "Další",
  seeResults: "Zobrazit výsledky",
  seeReport: "Zobrazit zprávu",
  answeredProgress: (answered, total) => `${answered} z ${total} zodpovězeno`,
  questionPosition: (index, total) => `Otázka ${index} z ${total}`,
  timeRemainingTitle: "Zbývající čas",
  reviewEyebrow: "Zkouška · přehled",
  reviewTitle: "Vaše výsledky jsou připraveny",
  reviewLead: (seeResultsLabel) =>
    `Klepněte na ${seeResultsLabel} pro skóre podle témat a plán oprav. Nezodpovězené otázky se počítají jako špatně — můžete kdykoli skončit dříve.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} z ${total} zodpovězeno · uplynulo ${elapsed}`,
  timeUp: "Čas vypršel — otevřete níže zprávu o připravenosti.",
  jumpToQuestion: "Přejít na otázku (volitelné)",
  answeredTag: "Zodpovězeno",
  blankTag: "Prázdné",
  reviewBarSummary: (answered, total) =>
    `${answered} z ${total} zodpovězeno · prázdné se počítají jako špatně`,
  seeMyResults: "Zobrazit mé výsledky",
  continueExam: "Pokračovat ve zkoušce",
  correct: "Správně",
  incorrect: "Špatně",
  learnYourAnswerPrefix: "Vaše odpověď · ",
  correctAnswer: "Správná odpověď:",
  whyCorrect: "Proč je to správně",
  whyWrong: "Proč byla vaše odpověď špatně",
  answerChoicesLabel: "Možnosti odpovědi",
};