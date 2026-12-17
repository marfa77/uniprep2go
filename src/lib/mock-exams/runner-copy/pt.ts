import type { MockRunnerCopy } from "./types";

export const PT: MockRunnerCopy = {
  examBadge: "Exame",
  learnBadge: "Aprender",
  exit: "Sair",
  previous: "Anterior",
  next: "Seguinte",
  seeResults: "Ver resultados",
  seeReport: "Ver relatório",
  answeredProgress: (answered, total) => `${answered} de ${total} respondidas`,
  questionPosition: (index, total) => `Pergunta ${index} de ${total}`,
  timeRemainingTitle: "Tempo restante",
  reviewEyebrow: "Exame · revisão",
  reviewTitle: "Os seus resultados estão prontos",
  reviewLead: (seeResultsLabel) =>
    `Toque em ${seeResultsLabel} para pontuação por tema e plano de revisão. Perguntas por responder contam como incorretas — pode terminar mais cedo a qualquer momento.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} de ${total} respondidas · ${elapsed} decorrido`,
  timeUp: "O tempo acabou — abra o relatório de preparação abaixo.",
  jumpToQuestion: "Ir a uma pergunta (opcional)",
  answeredTag: "Respondida",
  blankTag: "Em branco",
  reviewBarSummary: (answered, total) =>
    `${answered} de ${total} respondidas · em branco conta como incorreto`,
  seeMyResults: "Ver os meus resultados",
  continueExam: "Continuar o exame",
  correct: "Correta",
  incorrect: "Incorreta",
  learnYourAnswerPrefix: "A sua resposta · ",
  correctAnswer: "Resposta correta:",
  whyCorrect: "Porque está correta",
  whyWrong: "Porque a sua resposta está incorreta",
  answerChoicesLabel: "Opções de resposta",
};