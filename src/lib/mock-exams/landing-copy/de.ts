import type { MockLandingCopy } from "./types";

export const DE: MockLandingCopy = {
  questionsLabel: "Fragen",
  timingLabel: "Dauer",
  learnModeLabel: "Lernmodus",
  readinessTargetLabel: "Vorbereitungsziel",
  timedLearnSubtitle: "Ohne Zeitlimit · sofortiges Feedback",
  practiceModeAria: "Übungsmodus",
  startPanelAria: "Start des zeitgesteuerten Übungstests",
  examModeTitle: "Prüfungsmodus",
  examModeSubtitle: "Zeitgesteuerter Test, Auswertung nach Abgabe",
  learnModeTitle: "Lernmodus",
  learnModeSubtitle: "Sofortige Erklärungen nach jeder Antwort",
  startingLabel: "Start…",
  startLearnMode: "Lernmodus starten",
  startTimedExam: "Zeitgesteuerten Test starten",
  startDiagnostic: (count) => `Diagnose starten · ${count} Fragen`,
  startFreeDiagnostic: (count) => `Kostenlose Diagnose starten (${count} Fragen)`,
  startFullMock: (count) => `Simulator starten (${count} Fragen)`,
  examBrief: [
    "Zeitgesteuerte Diagnose — Tempo wie in der echten Prüfung",
    "Keine Lösung vor der Abgabe",
    "Themenbericht und Nachholplan am Ende",
  ],
  learnBrief: [
    "Ohne Zeitlimit — jede Frage verstehen",
    "Sofort richtig/falsch mit Erklärungen",
    "Gleicher vollständiger Bericht am Ende",
  ],
  untimedInstantFeedback: "Ohne Zeitlimit · sofortiges Feedback",
  minutesDuration: (minutes) => `${minutes} Minuten`,
};