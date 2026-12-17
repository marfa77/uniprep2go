import type { MockLandingCopy } from "./types";

export const NB: MockLandingCopy = {
  questionsLabel: "Spørsmål",
  timingLabel: "Varighet",
  learnModeLabel: "Læremodus",
  readinessTargetLabel: "Beredskapsmål",
  timedLearnSubtitle: "Uten tidsbegrensning · umiddelbar tilbakemelding",
  practiceModeAria: "Øvingsmodus",
  startPanelAria: "Start av tidsbegrenset øvelsesprøve",
  examModeTitle: "Eksamensmodus",
  examModeSubtitle: "Timet test, tilbakemelding etter innsending",
  learnModeTitle: "Læremodus",
  learnModeSubtitle: "Umiddelbare forklaringer etter hvert svar",
  startingLabel: "Starter…",
  startLearnMode: "Start læremodus",
  startTimedExam: "Start timet test",
  startDiagnostic: (count) => `Start diagnose · ${count} spørsmål`,
  startFreeDiagnostic: (count) => `Start gratis diagnose (${count} spørsmål)`,
  startFullMock: (count) => `Start simulator (${count} spørsmål)`,
  examBrief: [
    "Timet diagnose — tempo som på den ekte prøven",
    "Ingen rettelser før innsending",
    "Emnerapport og utbedringsplan til slutt",
  ],
  learnBrief: [
    "Uten tidsbegrensning — forstå hvert spørsmål",
    "Straks riktig/feil med forklaringer",
    "Samme fulle rapport når du er ferdig",
  ],
  untimedInstantFeedback: "Uten tidsbegrensning · umiddelbar tilbakemelding",
  minutesDuration: (minutes) => `${minutes} minutter`,
};