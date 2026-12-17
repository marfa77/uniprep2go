import type { MockRunnerCopy } from "./types";

export const ES: MockRunnerCopy = {
  examBadge: "Examen",
  learnBadge: "Aprender",
  exit: "Salir",
  previous: "Anterior",
  next: "Siguiente",
  seeResults: "Ver resultados",
  seeReport: "Ver informe",
  answeredProgress: (answered, total) => `${answered} de ${total} respondidas`,
  questionPosition: (index, total) => `Pregunta ${index} de ${total}`,
  timeRemainingTitle: "Tiempo restante",
  reviewEyebrow: "Examen · revisión",
  reviewTitle: "Tus resultados están listos",
  reviewLead: (seeResultsLabel) =>
    `Pulsa ${seeResultsLabel} para ver puntuación por tema y plan de repaso. Las preguntas sin respuesta cuentan como incorrectas — puedes terminar antes cuando quieras.`,
  reviewProgress: (answered, total, elapsed) =>
    `${answered} de ${total} respondidas · ${elapsed} transcurrido`,
  timeUp: "Se acabó el tiempo — abre tu informe de preparación abajo.",
  jumpToQuestion: "Ir a una pregunta (opcional)",
  answeredTag: "Respondida",
  blankTag: "En blanco",
  reviewBarSummary: (answered, total) =>
    `${answered} de ${total} respondidas · los blancos cuentan como incorrectos`,
  seeMyResults: "Ver mis resultados",
  continueExam: "Continuar el examen",
  correct: "Correcta",
  incorrect: "Incorrecta",
  learnYourAnswerPrefix: "Tu respuesta · ",
  correctAnswer: "Respuesta correcta:",
  whyCorrect: "Por qué es correcta",
  whyWrong: "Por qué tu respuesta es incorrecta",
  answerChoicesLabel: "Opciones de respuesta",
};