import type { MockLandingCopy } from "./types";

export const SV: MockLandingCopy = {
  questionsLabel: "Frågor",
  timingLabel: "Tid",
  learnModeLabel: "Lärläge",
  readinessTargetLabel: "Beredskapsmål",
  timedLearnSubtitle: "Utan tidsgräns · omedelbar återkoppling",
  practiceModeAria: "Övningsläge",
  startPanelAria: "Start av tidsbegränsat övningsprov",
  examModeTitle: "Provläge",
  examModeSubtitle: "Tidstest, återkoppling efter inlämning",
  learnModeTitle: "Lärläge",
  learnModeSubtitle: "Omedelbara förklaringar efter varje svar",
  startingLabel: "Startar…",
  startLearnMode: "Starta lärläge",
  startTimedExam: "Starta tidstest",
  startDiagnostic: (count) => `Starta diagnostik · ${count} frågor`,
  startFreeDiagnostic: (count) => `Starta gratis diagnostik (${count} frågor)`,
  startFullMock: (count) => `Starta simulator (${count} frågor)`,
  examBrief: [
    "Tidsatt diagnostik — tempo som på riktiga provet",
    "Inga rättningar före inlämning",
    "Ämnesrapport och åtgärdsplan i slutet",
  ],
  learnBrief: [
    "Utan tidsgräns — förstå varje fråga",
    "Direkt rätt/fel med förklaringar",
    "Samma fullständiga rapport när du är klar",
  ],
  untimedInstantFeedback: "Utan tidsgräns · omedelbar återkoppling",
  minutesDuration: (minutes) => `${minutes} minuter`,
};