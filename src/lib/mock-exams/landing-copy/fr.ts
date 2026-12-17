import type { MockLandingCopy } from "./types";

export const FR: MockLandingCopy = {
  questionsLabel: "Questions",
  timingLabel: "Durée",
  learnModeLabel: "Mode apprentissage",
  readinessTargetLabel: "Seuil de réussite",
  timedLearnSubtitle: "Sans chronomètre · retour immédiat",
  practiceModeAria: "Mode d'entraînement",
  startPanelAria: "Démarrage du test d'entraînement chronométré",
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