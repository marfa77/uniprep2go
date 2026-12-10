import type { MockRunnerUiLocale } from "./runner-ui-locale";

export type MockLandingCopy = {
  questionsLabel: string;
  timingLabel: string;
  learnModeLabel: string;
  readinessTargetLabel: string;
  timedLearnSubtitle: string;
  practiceModeAria: string;
  examModeTitle: string;
  examModeSubtitle: string;
  learnModeTitle: string;
  learnModeSubtitle: string;
  startingLabel: string;
  startLearnMode: string;
  startTimedExam: string;
  startDiagnostic: (count: number) => string;
  startFreeDiagnostic: (count: number) => string;
  startFullMock: (count: number) => string;
  examBrief: readonly string[];
  learnBrief: readonly string[];
  untimedInstantFeedback: string;
  minutesDuration: (minutes: number) => string;
};

const EN: MockLandingCopy = {
  questionsLabel: "Questions",
  timingLabel: "Timing",
  learnModeLabel: "Learn mode",
  readinessTargetLabel: "Readiness target",
  timedLearnSubtitle: "Untimed · instant feedback",
  practiceModeAria: "Practice mode",
  examModeTitle: "Exam mode",
  examModeSubtitle: "Timed diagnostic, feedback after submit",
  learnModeTitle: "Learn mode",
  learnModeSubtitle: "Instant explanations after each answer",
  startingLabel: "Starting…",
  startLearnMode: "Start learn mode",
  startTimedExam: "Start timed exam",
  startDiagnostic: (count) => `Start diagnostic · ${count} questions`,
  startFreeDiagnostic: (count) => `Start free ${count}-question diagnostic`,
  startFullMock: (count) => `Start full ${count}-question mock`,
  examBrief: [
    "Timed diagnostic — match real exam pacing",
    "No answers shown until you submit",
    "Full topic report + repair plan at the end",
  ],
  learnBrief: [
    "Untimed — focus on understanding each item",
    "Instant correct/incorrect + explanations",
    "Same full topic report when you finish",
  ],
  untimedInstantFeedback: "Untimed · instant feedback",
  minutesDuration: (minutes) => `${minutes} minutes`,
};

const FR: MockLandingCopy = {
  questionsLabel: "Questions",
  timingLabel: "Durée",
  learnModeLabel: "Mode apprentissage",
  readinessTargetLabel: "Seuil de réussite",
  timedLearnSubtitle: "Sans chronomètre · retour immédiat",
  practiceModeAria: "Mode d'entraînement",
  examModeTitle: "Mode examen",
  examModeSubtitle: "Test chronométré, corrections après envoi",
  learnModeTitle: "Mode apprentissage",
  learnModeSubtitle: "Explications immédiates après chaque réponse",
  startingLabel: "Démarrage…",
  startLearnMode: "Lancer le mode apprentissage",
  startTimedExam: "Lancer le test chronométré",
  startDiagnostic: (count) => `Lancer le diagnostic · ${count} questions`,
  startFreeDiagnostic: (count) => `Lancer le test gratuit (${count} questions)`,
  startFullMock: (count) => `Lancer le simulateur (${count} questions)`,
  examBrief: [
    "Diagnostic chronométré — rythme proche de l'examen officiel",
    "Pas de correction affichée avant l'envoi",
    "Rapport par thème et plan de révision à la fin",
  ],
  learnBrief: [
    "Sans chronomètre — comprendre chaque question",
    "Bon / faux immédiat avec explications",
    "Même rapport complet à la fin",
  ],
  untimedInstantFeedback: "Sans chronomètre · retour immédiat",
  minutesDuration: (minutes) => `${minutes} minutes`,
};

export function getMockLandingCopy(locale: MockRunnerUiLocale): MockLandingCopy {
  return locale === "fr" ? FR : EN;
}