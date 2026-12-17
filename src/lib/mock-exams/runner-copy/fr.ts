import type { MockRunnerCopy } from "./types";

export const FR: MockRunnerCopy = {
  examBadge: "Examen",
  learnBadge: "Apprendre",
  exit: "Quitter",
  previous: "Précédent",
  next: "Suivant",
  seeResults: "Voir les résultats",
  seeReport: "Voir le rapport",
  answeredProgress: (answered, total) => `${answered} sur ${total} répondues`,
  questionPosition: (index, total) => `Question ${index} sur ${total}`,
  timeRemainingTitle: "Temps restant",
  reviewEyebrow: "Examen · révision",
  reviewTitle: "Vos résultats sont prêts",
  reviewLead: (seeResultsLabel) =>
    `Appuyez sur ${seeResultsLabel} pour vos scores par thème et votre plan de révision. Les questions sans réponse comptent comme incorrectes — vous pouvez terminer plus tôt à tout moment.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} sur ${total} répondues · ${elapsed} écoulées`,
  timeUp: "Le temps est écoulé — ouvrez votre rapport de préparation ci-dessous.",
  jumpToQuestion: "Aller à une question (facultatif)",
  answeredTag: "Répondue",
  blankTag: "Vide",
  reviewBarSummary: (answered, total) =>
    `${answered} sur ${total} répondues · les vides comptent comme incorrectes`,
  seeMyResults: "Voir mes résultats",
  continueExam: "Poursuivre l'examen",
  correct: "Correct",
  incorrect: "Incorrect",
  learnYourAnswerPrefix: "Votre réponse · ",
  whyCorrect: "Pourquoi c'est correct",
  whyWrong: "Pourquoi votre réponse est incorrecte",
  correctAnswer: "Bonne réponse :",
  answerChoicesLabel: "Choix de réponse",
};