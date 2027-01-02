import type { ExamFactsFields } from "../exam-facts";
import { isUnlimitedMockPassBalance } from "./mock-pass-buyer";
import { examPassCheckoutLabelForLocale, getMockResultCopy } from "./mock-result-copy";
import type { MockRunnerUiLocale } from "./runner-ui-locale";
import { getResultUpsellDeckPhrases } from "./result-upsell-locale-phrases";
import { civicLocalizedTopicLabels } from "./civic-mock-display-labels";
import { isNonEnglishCivicMockPage } from "./civic-mock-ui-slugs";
import type { MockReport, MockTopicResult } from "./types";

/** Official pass line shown on the result screen; only concrete published thresholds qualify. */
export type OfficialPassLine = {
  examName: string;
  passingScore: string;
  questionCount?: number;
};

const VAGUE_PASS_RE = /^(no |not |varies|set by|cut scores|competency|form-equated)/i;

export function officialPassLineFromFacts(facts: ExamFactsFields | undefined | null): OfficialPassLine | undefined {
  const passing = facts?.passing_score?.trim();
  if (!facts || !passing || passing.length > 100 || VAGUE_PASS_RE.test(passing)) return undefined;
  const count = facts.question_count?.match(/^\d[\d,]*/)?.[0];
  return {
    examName: facts.exam_name,
    passingScore: passing.replace(/\.$/, ""),
    questionCount: count ? Number(count.replace(/,/g, "")) : undefined,
  };
}

/** Free 25-question run: per-topic samples are tiny, so labels stay descriptive, never "Critical". */
export type DiagnosticTopicLabel = "too_few" | "needs_work" | "borderline" | "on_track";

export const DIAGNOSTIC_MIN_TOPIC_QUESTIONS = 3;

export function diagnosticTopicLabel(topic: { total: number; scorePercent: number }): DiagnosticTopicLabel {
  if (topic.total < DIAGNOSTIC_MIN_TOPIC_QUESTIONS) return "too_few";
  if (topic.scorePercent < 50) return "needs_work";
  if (topic.scorePercent < 70) return "borderline";
  return "on_track";
}

/** @deprecated Import labels via getMockResultCopy(locale).diagnosticTopicLabels */
export const DIAGNOSTIC_TOPIC_LABEL_TEXT: Record<DiagnosticTopicLabel, string> =
  getMockResultCopy("en").diagnosticTopicLabels;

export function diagnosticSampleNote(
  topics: Array<{ total: number }>,
  totalCount: number,
  fullQuestionCount: number,
  locale: MockRunnerUiLocale = "en",
): string {
  return getMockResultCopy(locale).diagnosticSampleNote(topics, totalCount, fullQuestionCount);
}

export type ResultUpsellInput = {
  mockSlug?: string;
  report: Pick<
    MockReport,
    "verdict" | "scorePercent" | "passThresholdPercent" | "topicResults" | "totalCount" | "repairPlan"
  >;
  isFreeDiagnostic: boolean;
  /** Full Mock Pass session length for this exam. */
  fullQuestionCount: number;
  examBody: string;
  officialPass?: OfficialPassLine;
  /** priceLabel is what the buyer pays; fullPriceLabel + percentOff only when a result-screen offer code applies. */
  deck?: { cardCount?: number; priceLabel?: string; fullPriceLabel?: string; percentOff?: number; available: boolean };
  /** Anki + PDF Pass Pack when sold for this exam — preferred study CTA over Anki alone. */
  pack?: {
    available: boolean;
    shortName: string;
    priceLabel?: string;
    /** e.g. "vs $38 separate" */
    savingsNote?: string;
  };
  /** Paid attempts left on this browser's Mock Pass (0 when none). */
  passRemaining: number;
  paywallEnabled: boolean;
  locale?: MockRunnerUiLocale;
  /** Gulf demand-test: only the free sample exists — no Exam Pass / deck upsell copy. */
  demandTestOnly?: boolean;
};

export type ResultUpsell = {
  tone: "pass" | "risk" | "fail";
  headline: string;
  /** Free diagnostic only: how much weight 25 questions can carry. */
  sampleNote: string | null;
  reality: string;
  misses: string;
  close: string;
  deckCtaLabel: string | null;
  /** Struck-through list price next to the discounted deck CTA. */
  deckCtaFullPrice: string | null;
  deckOfferNote: string | null;
  /** Pass Pack primary study CTA when a bundle exists for this exam. */
  packCtaLabel: string | null;
  packNote: string | null;
  mockCtaLabel: string;
  /** Free diagnostic: short labels for the dual-path cards. */
  mockPathEyebrow: string;
  studyPathEyebrow: string;
};

function isPassVerdict(verdict: MockReport["verdict"]) {
  return verdict === "PASS" || verdict === "READINESS PASS";
}

/** Free diagnostic: same thresholds as the topic table (needs_work / borderline). */
export function isDiagnosticWeakTopic(topic: { total: number; scorePercent: number }): boolean {
  const label = diagnosticTopicLabel(topic);
  return label === "needs_work" || label === "borderline";
}

export function diagnosticWeakTopicLabels(
  topicResults: MockTopicResult[],
  mockSlug?: string,
): string[] {
  const weak = topicResults
    .filter(isDiagnosticWeakTopic)
    .sort((left, right) => left.scorePercent - right.scorePercent);
  if (mockSlug && isNonEnglishCivicMockPage(mockSlug)) {
    return civicLocalizedTopicLabels(
      mockSlug,
      weak.map((topic) => ({ topicId: topic.topicId, topicLabel: topic.label })),
    );
  }
  return weak.map((topic) => topic.label);
}

/** Same ranked list as the Repair plan, the Fix CTA and the deck `?topics=` link. */
export function biggestGapLabels(
  repairPlan: ResultUpsellInput["report"]["repairPlan"],
  options?: {
    mockSlug?: string;
    isFreeDiagnostic?: boolean;
    topicResults?: MockTopicResult[];
  },
): string[] {
  if (options?.isFreeDiagnostic && options.topicResults) {
    return diagnosticWeakTopicLabels(options.topicResults, options.mockSlug);
  }
  const gaps = repairPlan.filter((item) => item.scorePercent < item.targetPercent);
  if (options?.mockSlug && isNonEnglishCivicMockPage(options.mockSlug)) {
    return civicLocalizedTopicLabels(options.mockSlug, gaps);
  }
  return gaps.map((item) => item.topicLabel);
}

function gapLine(
  repairPlan: ResultUpsellInput["report"]["repairPlan"],
  fullQuestionCount: number,
  copy: ReturnType<typeof getMockResultCopy>,
  isFreeDiagnostic: boolean,
  topicResults: MockTopicResult[],
  mockSlug?: string,
) {
  const gaps = biggestGapLabels(repairPlan, { mockSlug, isFreeDiagnostic, topicResults });
  if (gaps.length === 0) {
    return copy.gapLineNone(fullQuestionCount);
  }
  return copy.gapLineSome(gaps);
}

/** Result-screen copy: never reassuring, always points at the weak topics and the next paid step. */
export function buildResultUpsell(input: ResultUpsellInput): ResultUpsell {
  const { report, isFreeDiagnostic, fullQuestionCount, officialPass, deck, pack } = input;
  const locale = input.locale ?? "en";
  const copy = getMockResultCopy(locale);
  if (input.demandTestOnly) {
    const pass = isPassVerdict(report.verdict);
    const headline = pass
      ? copy.headlinePassFree(report.scorePercent, report.passThresholdPercent, report.totalCount)
      : copy.headlineFail(report.scorePercent, report.passThresholdPercent);
    return {
      tone: pass ? "pass" : "fail",
      headline,
      sampleNote: diagnosticSampleNote(
        report.topicResults,
        report.totalCount,
        fullQuestionCount,
        locale,
      ),
      reality: `This report is from the ${fullQuestionCount}-question timed sample on this page only.`,
      misses: gapLine(
        report.repairPlan,
        fullQuestionCount,
        copy,
        true,
        report.topicResults,
        input.mockSlug,
      ),
      close: `Retake the ${fullQuestionCount}-question practice anytime for updated topic scores.`,
      deckCtaLabel: null,
      deckCtaFullPrice: null,
      deckOfferNote: null,
      packCtaLabel: null,
      packNote: null,
      mockCtaLabel: copy.mockCtaRetake(fullQuestionCount),
      mockPathEyebrow: copy.mockPathConfirm,
      studyPathEyebrow: copy.studyPathNext,
    };
  }
  const deckPhrases = getResultUpsellDeckPhrases(locale);
  const pass = isPassVerdict(report.verdict);
  /** Pass Packs are not sold on the storefront; ignore legacy pack props from old callers. */
  const packLive = false;
  void pack;

  const headline = pass
    ? isFreeDiagnostic
      ? copy.headlinePassFree(report.scorePercent, report.passThresholdPercent, report.totalCount)
      : copy.headlinePassFull(report.scorePercent)
    : report.verdict === "BORDERLINE RISK"
      ? copy.headlineBorderline(report.scorePercent, report.totalCount, isFreeDiagnostic)
      : copy.headlineFail(report.scorePercent, report.passThresholdPercent);

  const official = officialPass
    ? copy.officialPassLine(
        officialPass.examName,
        officialPass.passingScore,
        officialPass.questionCount,
      )
    : copy.officialFallback(input.examBody);
  const reality = pass
    ? isFreeDiagnostic
      ? copy.realityPassFree(report.totalCount, official)
      : copy.realityPassFull(official)
    : copy.realityFail(official);

  const cards = deckPhrases.spacedRepCards(deck?.cardCount);
  const discounted = Boolean(deck?.priceLabel && deck.fullPriceLabel && deck.percentOff);
  const price = deck?.priceLabel
    ? deckPhrases.deckPriceSuffix(deck.priceLabel, discounted, deck.percentOff)
    : "";
  const packPrice = pack?.priceLabel ? ` for ${pack.priceLabel}` : "";
  const packSavings = pack?.savingsNote ? ` (${pack.savingsNote})` : "";

  let close: string;
  if (packLive) {
    close = pass
      ? copy.closePackPass(fullQuestionCount, pack!.shortName, packPrice, packSavings)
      : copy.closePackFail(fullQuestionCount, pack!.shortName, packPrice, packSavings);
  } else if (deck?.available && input.paywallEnabled) {
    close = pass
      ? copy.closeExamPassPass(fullQuestionCount)
      : copy.closeExamPassFail(fullQuestionCount);
  } else if (deck?.available) {
    close = pass
      ? copy.closeDeckPass(fullQuestionCount, cards, price)
      : copy.closeDeckFail(fullQuestionCount, cards, price);
  } else {
    close = copy.closeNoDeck(fullQuestionCount);
  }

  const deckCardLabel = deckPhrases.deckShort(deck?.cardCount);
  const deckCtaLabel =
    deck?.available && !input.paywallEnabled
      ? pass
        ? copy.deckCtaPass(deckCardLabel, deck.priceLabel ? ` — ${deck.priceLabel}` : "")
        : copy.deckCtaFail(deckCardLabel, deck.priceLabel ? ` — ${deck.priceLabel}` : "")
      : null;
  const packCtaLabel = packLive
    ? pass
      ? copy.deckCtaPass(pack!.shortName, pack?.priceLabel ? ` — ${pack.priceLabel}` : "")
      : copy.deckCtaFail(pack!.shortName, pack?.priceLabel ? ` — ${pack.priceLabel}` : "")
    : null;
  const packNote = packLive ? deckPhrases.packBundleNote(pack?.savingsNote) : null;

  const fullMockVerb =
    pass && isFreeDiagnostic
      ? deckPhrases.fullMockVerbPassDiagnostic
      : deckPhrases.fullMockVerbDefault;
  const mockCtaLabel = !input.paywallEnabled
    ? copy.mockCtaRetake(fullQuestionCount)
    : isFreeDiagnostic && input.passRemaining === 0
      ? copy.mockCtaRetakeFreeSample(report.totalCount)
      : isUnlimitedMockPassBalance(input.passRemaining)
        ? copy.mockCtaUnlimited(fullMockVerb, fullQuestionCount)
        : input.passRemaining > 0
          ? copy.mockCtaAttempts(fullMockVerb, fullQuestionCount, input.passRemaining)
          : examPassCheckoutLabelForLocale(input.locale ?? "en", input.mockSlug);

  return {
    tone: pass ? "pass" : isFreeDiagnostic || report.verdict === "BORDERLINE RISK" ? "risk" : "fail",
    headline,
    sampleNote: isFreeDiagnostic
      ? diagnosticSampleNote(
          report.topicResults,
          report.totalCount,
          fullQuestionCount,
          input.locale ?? "en",
        )
      : null,
    reality,
    misses: gapLine(
      report.repairPlan,
      fullQuestionCount,
      copy,
      isFreeDiagnostic,
      report.topicResults,
      input.mockSlug,
    ),
    close,
    deckCtaLabel,
    deckCtaFullPrice: deckCtaLabel && discounted && !packLive ? deck!.fullPriceLabel! : null,
    deckOfferNote:
      deckCtaLabel && discounted && !packLive && !input.paywallEnabled
        ? copy.deckOfferNote(deck!.percentOff!)
        : null,
    packCtaLabel,
    packNote,
    mockCtaLabel,
    mockPathEyebrow: pass && isFreeDiagnostic ? copy.mockPathConfirm : copy.mockPathFull,
    studyPathEyebrow: packLive
      ? copy.studyPathPack
      : deck?.available
        ? copy.studyPathFix
        : copy.studyPathNext,
  };
}
