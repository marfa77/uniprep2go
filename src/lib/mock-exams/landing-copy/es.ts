import type { MockLandingCopy } from "./types";

export const ES: MockLandingCopy = {
  questionsLabel: "Preguntas",
  timingLabel: "Duración",
  learnModeLabel: "Modo aprendizaje",
  readinessTargetLabel: "Objetivo de preparación",
  timedLearnSubtitle: "Sin cronómetro · feedback al instante",
  practiceModeAria: "Modo práctica",
  startPanelAria: "Inicio del simulacro cronometrado",
  examModeTitle: "Modo examen",
  examModeSubtitle: "Diagnóstico cronometrado, correcciones al enviar",
  learnModeTitle: "Modo aprendizaje",
  learnModeSubtitle: "Explicaciones inmediatas tras cada respuesta",
  startingLabel: "Iniciando…",
  startLearnMode: "Iniciar modo aprendizaje",
  startTimedExam: "Iniciar examen cronometrado",
  startDiagnostic: (count) => `Iniciar diagnóstico · ${count} preguntas`,
  startFreeDiagnostic: (count) => `Iniciar diagnóstico gratuito (${count} preguntas)`,
  startFullMock: (count) => `Iniciar simulacro (${count} preguntas)`,
  examBrief: [
    "Diagnóstico cronometrado — ritmo cercano al examen oficial",
    "Sin corrección hasta enviar",
    "Informe por tema y plan de repaso al final",
  ],
  learnBrief: [
    "Sin cronómetro — entender cada pregunta",
    "Correcto/incorrecto al instante con explicaciones",
    "El mismo informe completo al terminar",
  ],
  untimedInstantFeedback: "Sin cronómetro · feedback al instante",
  minutesDuration: (minutes) => `${minutes} minutos`,
};