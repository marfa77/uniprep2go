import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import type { DiagnosticTopicLabel } from "./result-upsell";
import { EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import {
  formatExamPassListPriceDisplay,
  formatExamPassListPriceWithTaxHint,
} from "../exam-pass-checkout-pricing";
import { mockPassCheckoutButtonLabel } from "./checkout-cta-labels";
import type { MockPacingAnalysis } from "./types";

export type MockResultCopy = {
  diagnosticTopicLabels: Record<DiagnosticTopicLabel, string>;
  diagnosticSampleNote: (
    topics: Array<{ total: number }>,
    totalCount: number,
    fullQuestionCount: number,
  ) => string;
  gapLineNone: (fullQuestionCount: number) => string;
  gapLineSome: (gaps: string[]) => string;
  headlinePassFree: (score: number, threshold: number, totalCount: number) => string;
  headlinePassFull: (score: number) => string;
  headlineBorderline: (score: number, totalCount: number, isFree: boolean) => string;
  headlineFail: (score: number, threshold: number) => string;
  realityPassFree: (totalCount: number, official: string) => string;
  realityPassFull: (official: string) => string;
  realityFail: (official: string) => string;
  officialPassLine: (examName: string, passingScore: string, questionCount?: number) => string;
  officialFallback: (examBody: string) => string;
  closePackPass: (fullQuestionCount: number, packName: string, packPrice: string, packSavings: string) => string;
  closePackFail: (fullQuestionCount: number, packName: string, packPrice: string, packSavings: string) => string;
  closeExamPassPass: (fullQuestionCount: number) => string;
  closeExamPassFail: (fullQuestionCount: number) => string;
  closeDeckPass: (
    fullQuestionCount: number,
    cards: string,
    price: string,
  ) => string;
  closeDeckFail: (fullQuestionCount: number, cards: string, price: string) => string;
  closeNoDeck: (fullQuestionCount: number) => string;
  deckCtaPass: (cards: string, price: string) => string;
  deckCtaFail: (cards: string, price: string) => string;
  deckOfferNote: (percentOff: number) => string;
  mockCtaRetake: (fullQuestionCount: number) => string;
  mockCtaRetakeFreeSample: (totalCount: number) => string;
  mockCtaUnlimited: (verb: string, fullQuestionCount: number) => string;
  mockCtaAttempts: (verb: string, fullQuestionCount: number, remaining: number) => string;
  mockPathConfirm: string;
  mockPathFull: string;
  studyPathPack: string;
  studyPathFix: string;
  studyPathNext: string;
  samplePhraseFree: (totalCount: number) => string;
  samplePhraseFull: string;
  resultEyebrowFree: string;
  resultEyebrowFull: string;
  /** Results upsell section aria (`mock-result-upsell`). */
  resultSectionAria: string;
  scoringAttempt: string;
  bankCarouselLead: string;
  continueBank: string;
  previewBank: string;
  seeDeckDetails: string;
  startingMock: string;
  verdictAtOrAbove: (threshold: number) => string;
  verdictBelow: (threshold: number) => string;
  freeDiagnosticEyebrow: string;
  examReportEyebrow: (mode: "exam" | "learn") => string;
  scoreSummary: (correct: number, total: number, score: number, threshold: number) => string;
  topicScoresHeading: string;
  topicTableTopic: string;
  topicTableQuestions: string;
  topicTableAccuracy: string;
  topicTableStatus: string;
  repairPlanHeading: string;
  repairPriority: (n: number) => string;
  repairScoreLine: (score: number, target: number, action: string) => string;
  repairPlanFooterBefore: string;
  repairPlanFooterAfter: string;
  pacingHeading: string;
  pacingSummaryLine: (
    averageSeconds: number,
    recommendedSeconds: number,
    status: MockPacingAnalysis["pacingStatus"],
  ) => string;
  pacingDetailNote: (status: MockPacingAnalysis["pacingStatus"], serverNote: string) => string;
  sessionModeHeading: string;
  sessionModeLearnBody: string;
  resultsFooterDisclaimer: string;
  strikethroughWasLabel: string;
  repairCheckoutWithTopics: (topicsShort: string, priceSuffix: string) => string;
  repairCheckoutBeforeRetake: (priceSuffix: string) => string;
  questionReviewHeading: string;
  handoffCloseGaps: (deckShortName: string) => string;
  handoffKeepMomentum: (deckShortName: string) => string;
  handoffGapsBody: string;
  handoffMomentumBody: string;
  handoffFixWeakDeck: string;
  handoffOpenDeck: string;
  handoffViewWeakTopics: string;
  handoffViewDeck: string;
  handoffRetake: string;
  handoffRecommend: (weakLabel: string | null, deckShortName: string) => string;
  fullStudySystemEyebrow: string;
  freeDoneShort: (fullQuestionCount: number) => string;
  freeDoneFull: string;
  freeFinishedShort: (freeCount: number, fullQuestionCount: number, examPassOffer: string) => string;
  freeFinishedFull: (examPassOffer: string) => string;
  topicStatusStrong: string;
  topicStatusOnTrack: string;
  topicStatusWeak: string;
  topicStatusCritical: string;
  reviewCorrectTag: string;
  reviewIncorrectTag: string;
  reviewNoAnswer: string;
  reviewCorrectAnswerLabel: string;
  reviewYourAnswerLabel: string;
};

const EXAM_PASS_CHECKOUT_TEMPLATE_BY_LOCALE: Partial<Record<MockRunnerUiLocale, string>> = {
  fr: "Obtenir l'Exam Pass — {price} à vie",
  es: "Obtener Exam Pass — {price} de por vida",
  de: "Exam Pass holen — {price} lebenslang",
  nl: "Exam Pass halen — {price} levenslang",
  it: "Ottieni Exam Pass — {price} a vita",
  pt: "Obter Exam Pass — {price} vitalício",
  cs: "Získat Exam Pass — {price} navždy",
  pl: "Kup Exam Pass — {price} na zawsze",
  da: "Få Exam Pass — {price} livstid",
  fi: "Hanki Exam Pass — {price} elinikäinen",
  nb: "Skaff Exam Pass — {price} livstid",
  sv: "Skaffa Exam Pass — {price} livstid",
};

/** Checkout CTA when paywall blocks full mock — civic runner locales keep Exam Pass name and price. */
export function examPassCheckoutLabelForLocale(
  locale: MockRunnerUiLocale,
  examSlug?: string,
): string {
  const price = examSlug
    ? formatExamPassListPriceWithTaxHint({ examSlug, locale })
    : `$${EXAM_PASS_PRICE_USD}`;
  const template = EXAM_PASS_CHECKOUT_TEMPLATE_BY_LOCALE[locale];
  if (!template) {
    return `Get Exam Pass — ${price} · lifetime`;
  }
  return template.replace("{price}", price);
}