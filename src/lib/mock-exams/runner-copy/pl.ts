import type { MockRunnerCopy } from "./types";

export const PL: MockRunnerCopy = {
  examBadge: "Egzamin",
  learnBadge: "Nauka",
  exit: "Wyjdź",
  previous: "Wstecz",
  next: "Dalej",
  seeResults: "Zobacz wyniki",
  seeReport: "Zobacz raport",
  answeredProgress: (answered, total) => `${answered} z ${total} odpowiedzi`,
  questionPosition: (index, total) => `Pytanie ${index} z ${total}`,
  timeRemainingTitle: "Pozostały czas",
  reviewEyebrow: "Egzamin · podgląd",
  reviewTitle: "Twoje wyniki są gotowe",
  reviewLead: (seeResultsLabel) =>
    `Dotknij ${seeResultsLabel}, aby zobaczyć wyniki wg tematów i plan poprawy. Pytania bez odpowiedzi liczą się jako błędne — możesz zakończyć wcześniej w dowolnym momencie.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} z ${total} odpowiedzi · upłynęło ${elapsed}`,
  timeUp: "Czas minął — otwórz poniżej raport gotowości.",
  jumpToQuestion: "Przejdź do pytania (opcjonalnie)",
  answeredTag: "Odpowiedziano",
  blankTag: "Puste",
  reviewBarSummary: (answered, total) =>
    `${answered} z ${total} odpowiedzi · puste liczą się jako błędne`,
  seeMyResults: "Zobacz moje wyniki",
  continueExam: "Kontynuuj egzamin",
  correct: "Poprawna",
  incorrect: "Błędna",
  learnYourAnswerPrefix: "Twoja odpowiedź · ",
  correctAnswer: "Poprawna odpowiedź:",
  whyCorrect: "Dlaczego to jest poprawne",
  whyWrong: "Dlaczego twoja odpowiedź była błędna",
  answerChoicesLabel: "Opcje odpowiedzi",
};