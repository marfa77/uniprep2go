import type { MockRunnerCopy } from "./types";

export const FI: MockRunnerCopy = {
  examBadge: "Koe",
  learnBadge: "Opi",
  exit: "Poistu",
  previous: "Edellinen",
  next: "Seuraava",
  seeResults: "Näytä tulokset",
  seeReport: "Näytä raportti",
  answeredProgress: (answered, total) => `${answered} / ${total} vastattu`,
  questionPosition: (index, total) => `Kysymys ${index} / ${total}`,
  timeRemainingTitle: "Jäljellä oleva aika",
  reviewEyebrow: "Koe · tarkistus",
  reviewTitle: "Tuloksesi ovat valmiit",
  reviewLead: (seeResultsLabel) =>
    `Napauta ${seeResultsLabel} nähdäksesi aihepisteet ja korjaussuunnitelman. Vastaamattomat lasketaan väärinä — voit lopettaa aikaisemmin milloin tahansa.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} / ${total} vastattu · ${elapsed} kulunut`,
  timeUp: "Aika loppui — avaa valmiusraportti alta.",
  jumpToQuestion: "Siirry kysymykseen (valinnainen)",
  answeredTag: "Vastattu",
  blankTag: "Tyhjä",
  reviewBarSummary: (answered, total) =>
    `${answered} / ${total} vastattu · tyhjät lasketaan väärinä`,
  seeMyResults: "Näytä omat tulokset",
  continueExam: "Jatka koetta",
  correct: "Oikein",
  incorrect: "Väärin",
  learnYourAnswerPrefix: "Vastauksesi · ",
  correctAnswer: "Oikea vastaus:",
  whyCorrect: "Miksi tämä on oikein",
  whyWrong: "Miksi vastauksesi oli väärin",
  answerChoicesLabel: "Vastausvaihtoehdot",
};