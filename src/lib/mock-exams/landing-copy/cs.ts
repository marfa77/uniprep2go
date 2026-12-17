import type { MockLandingCopy } from "./types";

export const CS: MockLandingCopy = {
  questionsLabel: "Otázky",
  timingLabel: "Délka",
  learnModeLabel: "Režim učení",
  readinessTargetLabel: "Cíl připravenosti",
  timedLearnSubtitle: "Bez časového limitu · okamžitá zpětná vazba",
  practiceModeAria: "Režim procvičování",
  startPanelAria: "Spuštění časovaného testu",
  examModeTitle: "Režim zkoušky",
  examModeSubtitle: "Test na čas, vyhodnocení po odeslání",
  learnModeTitle: "Režim učení",
  learnModeSubtitle: "Okamžité vysvětlení po každé odpovědi",
  startingLabel: "Spouštění…",
  startLearnMode: "Spustit režim učení",
  startTimedExam: "Spustit test na čas",
  startDiagnostic: (count) => `Spustit diagnostiku · ${count} otázek`,
  startFreeDiagnostic: (count) => `Spustit bezplatnou diagnostiku (${count} otázek)`,
  startFullMock: (count) => `Spustit simulátor (${count} otázek)`,
  examBrief: [
    "Diagnostika na čas — tempo jako u oficiální zkoušky",
    "Žádné opravy před odesláním",
    "Zpráva podle témat a plán oprav na konci",
  ],
  learnBrief: [
    "Bez časového limitu — pochopit každou otázku",
    "Okamžitě správně/špatně s vysvětlením",
    "Stejná úplná zpráva na konci",
  ],
  untimedInstantFeedback: "Bez časového limitu · okamžitá zpětná vazba",
  minutesDuration: (minutes) => `${minutes} minut`,
};