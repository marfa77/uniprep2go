import type { MockLandingCopy } from "./types";

export const DA: MockLandingCopy = {
  questionsLabel: "Spørgsmål",
  timingLabel: "Varighed",
  learnModeLabel: "Læretilstand",
  readinessTargetLabel: "Beredskabsmål",
  timedLearnSubtitle: "Uden tidslimit · øjeblikkelig feedback",
  practiceModeAria: "Øvetilstand",
  startPanelAria: "Start af tidsbegrænset øvelsesprøve",
  examModeTitle: "Eksamentilstand",
  examModeSubtitle: "Timet test, feedback efter indsendelse",
  learnModeTitle: "Læretilstand",
  learnModeSubtitle: "Øjeblikkelige forklaringer efter hvert svar",
  startingLabel: "Starter…",
  startLearnMode: "Start læretilstand",
  startTimedExam: "Start timet test",
  startDiagnostic: (count) => `Start diagnose · ${count} spørgsmål`,
  startFreeDiagnostic: (count) => `Start gratis diagnose (${count} spørgsmål)`,
  startFullMock: (count) => `Start simulator (${count} spørgsmål)`,
  examBrief: [
    "Timet diagnose — tempo som ved den rigtige prøve",
    "Ingen rettelser før indsendelse",
    "Emnerapport og genopretningsplan til sidst",
  ],
  learnBrief: [
    "Uden tidslimit — forstå hvert spørgsmål",
    "Straks rigtigt/forkert med forklaringer",
    "Samme fulde rapport når du er færdig",
  ],
  untimedInstantFeedback: "Uden tidslimit · øjeblikkelig feedback",
  minutesDuration: (minutes) => `${minutes} minutter`,
};