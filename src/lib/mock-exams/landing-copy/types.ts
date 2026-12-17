export type MockLandingCopy = {
  questionsLabel: string;
  timingLabel: string;
  learnModeLabel: string;
  readinessTargetLabel: string;
  timedLearnSubtitle: string;
  practiceModeAria: string;
  /** Start panel on mock landing (`#start-mock` inner section). */
  startPanelAria: string;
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