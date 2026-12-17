import type { MockLandingCopy } from "./types";

export const FI: MockLandingCopy = {
  questionsLabel: "Kysymykset",
  timingLabel: "Kesto",
  learnModeLabel: "Oppimistila",
  readinessTargetLabel: "Valmiustavoite",
  timedLearnSubtitle: "Ei aikarajaa · välitön palaute",
  practiceModeAria: "Harjoittelutila",
  startPanelAria: "Ajastetun harjoituskokeen aloitus",
  examModeTitle: "Koetila",
  examModeSubtitle: "Aikatesti, palaute lähetyksen jälkeen",
  learnModeTitle: "Oppimistila",
  learnModeSubtitle: "Välittömät selitykset jokaisen vastauksen jälkeen",
  startingLabel: "Käynnistyy…",
  startLearnMode: "Käynnistä oppimistila",
  startTimedExam: "Käynnistä aikatesti",
  startDiagnostic: (count) => `Käynnistä diagnostiikka · ${count} kysymystä`,
  startFreeDiagnostic: (count) => `Käynnistä ilmainen diagnostiikka (${count} kysymystä)`,
  startFullMock: (count) => `Käynnistä simulaattori (${count} kysymystä)`,
  examBrief: [
    "Ajoitettu diagnostiikka — tempo kuten virallisessa kokeessa",
    "Ei oikaisuja ennen lähetystä",
    "Aiheraportti ja korjaussuunnitelma lopussa",
  ],
  learnBrief: [
    "Ei aikarajaa — ymmärrä jokainen kysymys",
    "Heti oikein/väärin selityksineen",
    "Sama täysi raportti lopussa",
  ],
  untimedInstantFeedback: "Ei aikarajaa · välitön palaute",
  minutesDuration: (minutes) => `${minutes} minuuttia`,
};