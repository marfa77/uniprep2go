import type { MockLandingCopy } from "./types";

export const IT: MockLandingCopy = {
  questionsLabel: "Domande",
  timingLabel: "Durata",
  learnModeLabel: "Modalità apprendimento",
  readinessTargetLabel: "Obiettivo di preparazione",
  timedLearnSubtitle: "Senza timer · feedback immediato",
  practiceModeAria: "Modalità esercizio",
  startPanelAria: "Avvio simulatore a tempo",
  examModeTitle: "Modalità esame",
  examModeSubtitle: "Test a tempo, correzioni dopo l'invio",
  learnModeTitle: "Modalità apprendimento",
  learnModeSubtitle: "Spiegazioni immediate dopo ogni risposta",
  startingLabel: "Avvio…",
  startLearnMode: "Avvia modalità apprendimento",
  startTimedExam: "Avvia test a tempo",
  startDiagnostic: (count) => `Avvia diagnostico · ${count} domande`,
  startFreeDiagnostic: (count) => `Avvia test gratuito (${count} domande)`,
  startFullMock: (count) => `Avvia simulatore (${count} domande)`,
  examBrief: [
    "Diagnostico a tempo — ritmo vicino all'esame ufficiale",
    "Nessuna correzione prima dell'invio",
    "Report per argomento e piano di ripasso alla fine",
  ],
  learnBrief: [
    "Senza timer — capire ogni domanda",
    "Giusto/sbagliato subito con spiegazioni",
    "Stesso report completo alla fine",
  ],
  untimedInstantFeedback: "Senza timer · feedback immediato",
  minutesDuration: (minutes) => `${minutes} minuti`,
};