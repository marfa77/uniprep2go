import type { MockLandingCopy } from "./types";

export const PL: MockLandingCopy = {
  questionsLabel: "Pytania",
  timingLabel: "Czas",
  learnModeLabel: "Tryb nauki",
  readinessTargetLabel: "Cel gotowości",
  timedLearnSubtitle: "Bez limitu czasu · natychmiastowa informacja zwrotna",
  practiceModeAria: "Tryb ćwiczeń",
  startPanelAria: "Start testu na czas",
  examModeTitle: "Tryb egzaminu",
  examModeSubtitle: "Test na czas, wyniki po wysłaniu",
  learnModeTitle: "Tryb nauki",
  learnModeSubtitle: "Natychmiastowe wyjaśnienia po każdej odpowiedzi",
  startingLabel: "Uruchamianie…",
  startLearnMode: "Uruchom tryb nauki",
  startTimedExam: "Uruchom test na czas",
  startDiagnostic: (count) => `Uruchom diagnostykę · ${count} pytań`,
  startFreeDiagnostic: (count) => `Uruchom darmową diagnostykę (${count} pytań)`,
  startFullMock: (count) => `Uruchom symulator (${count} pytań)`,
  examBrief: [
    "Diagnostyka na czas — tempo jak na prawdziwym egzaminie",
    "Brak poprawy przed wysłaniem",
    "Raport wg tematów i plan poprawy na końcu",
  ],
  learnBrief: [
    "Bez limitu czasu — zrozumieć każde pytanie",
    "Od razu dobrze/źle z wyjaśnieniami",
    "Ten sam pełny raport na końcu",
  ],
  untimedInstantFeedback: "Bez limitu czasu · natychmiastowa informacja zwrotna",
  minutesDuration: (minutes) => `${minutes} minut`,
};