import type { MockLandingCopy } from "./types";

export const NL: MockLandingCopy = {
  questionsLabel: "Vragen",
  timingLabel: "Duur",
  learnModeLabel: "Leermodus",
  readinessTargetLabel: "Gereedheidsdoel",
  timedLearnSubtitle: "Zonder tijdslimiet · directe feedback",
  practiceModeAria: "Oefenmodus",
  startPanelAria: "Start van de getimede oefentest",
  examModeTitle: "Examenmodus",
  examModeSubtitle: "Getimede test, feedback na inzenden",
  learnModeTitle: "Leermodus",
  learnModeSubtitle: "Directe uitleg na elk antwoord",
  startingLabel: "Starten…",
  startLearnMode: "Leermodus starten",
  startTimedExam: "Getimede test starten",
  startDiagnostic: (count) => `Diagnostiek starten · ${count} vragen`,
  startFreeDiagnostic: (count) => `Gratis diagnostiek starten (${count} vragen)`,
  startFullMock: (count) => `Simulator starten (${count} vragen)`,
  examBrief: [
    "Getimede diagnostiek — tempo zoals het echte examen",
    "Geen uitleg vóór inzenden",
    "Rapport per onderwerp en herstelplan aan het einde",
  ],
  learnBrief: [
    "Zonder tijdslimiet — elke vraag begrijpen",
    "Direct goed/fout met uitleg",
    "Hetzelfde volledige rapport aan het einde",
  ],
  untimedInstantFeedback: "Zonder tijdslimiet · directe feedback",
  minutesDuration: (minutes) => `${minutes} minuten`,
};