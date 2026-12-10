import type { MockRunnerUiLocale } from "./runner-ui-locale";

export type MockRunnerCopy = {
  examBadge: string;
  learnBadge: string;
  exit: string;
  previous: string;
  next: string;
  seeResults: string;
  seeReport: string;
  answeredProgress: (answered: number, total: number) => string;
  questionPosition: (index: number, total: number) => string;
  timeRemainingTitle: string;
  reviewEyebrow: string;
  reviewTitle: string;
  reviewLead: (seeResultsLabel: string) => string;
  reviewProgress: (answered: number, total: number, elapsed: string) => string;
  timeUp: string;
  jumpToQuestion: string;
  answeredTag: string;
  blankTag: string;
  reviewBarSummary: (answered: number, total: number) => string;
  seeMyResults: string;
  continueExam: string;
  correct: string;
  incorrect: string;
  correctAnswer: string;
  whyCorrect: string;
  whyWrong: string;
  answerChoicesLabel: string;
};

const EN: MockRunnerCopy = {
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
  correctAnswer: "Correct answer:",
  whyCorrect: "Why this is correct",
  whyWrong: "Why your answer was wrong",
  answerChoicesLabel: "Answer choices",
};

const FR: MockRunnerCopy = {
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
  whyCorrect: "Pourquoi c'est correct",
  whyWrong: "Pourquoi votre réponse est incorrecte",
  correctAnswer: "Bonne réponse :",
  answerChoicesLabel: "Choix de réponse",
};

export function getMockRunnerCopy(locale: MockRunnerUiLocale): MockRunnerCopy {
  return locale === "fr" ? FR : EN;
}