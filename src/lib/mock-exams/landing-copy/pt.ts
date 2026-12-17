import type { MockLandingCopy } from "./types";

export const PT: MockLandingCopy = {
  questionsLabel: "Perguntas",
  timingLabel: "Duração",
  learnModeLabel: "Modo aprendizagem",
  readinessTargetLabel: "Objetivo de preparação",
  timedLearnSubtitle: "Sem cronómetro · feedback imediato",
  practiceModeAria: "Modo de prática",
  startPanelAria: "Início do teste cronometrado",
  examModeTitle: "Modo exame",
  examModeSubtitle: "Teste cronometrado, correções após envio",
  learnModeTitle: "Modo aprendizagem",
  learnModeSubtitle: "Explicações imediatas após cada resposta",
  startingLabel: "A iniciar…",
  startLearnMode: "Iniciar modo aprendizagem",
  startTimedExam: "Iniciar teste cronometrado",
  startDiagnostic: (count) => `Iniciar diagnóstico · ${count} perguntas`,
  startFreeDiagnostic: (count) => `Iniciar teste gratuito (${count} perguntas)`,
  startFullMock: (count) => `Iniciar simulador (${count} perguntas)`,
  examBrief: [
    "Diagnóstico cronometrado — ritmo próximo do exame oficial",
    "Sem correção antes de enviar",
    "Relatório por tema e plano de revisão no final",
  ],
  learnBrief: [
    "Sem cronómetro — compreender cada pergunta",
    "Certo/errado imediato com explicações",
    "O mesmo relatório completo no final",
  ],
  untimedInstantFeedback: "Sem cronómetro · feedback imediato",
  minutesDuration: (minutes) => `${minutes} minutos`,
};