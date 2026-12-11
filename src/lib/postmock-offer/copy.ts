import type { MockReport } from "@/lib/mock-exams/types";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { getQuestionReviewGateCopy } from "@/lib/mock-exams/question-review-gate";

export type PostmockOfferCopy = {
  heading: string;
  body: string;
  passed: boolean;
};

function isPassVerdict(verdict: MockReport["verdict"]): boolean {
  return verdict === "PASS" || verdict === "READINESS PASS";
}

function gapToPassPercent(report: Pick<MockReport, "scorePercent" | "passThresholdPercent">): number | null {
  const gap = report.passThresholdPercent - report.scorePercent;
  if (!Number.isFinite(gap) || gap <= 0) return null;
  const rounded = Math.round(gap * 10) / 10;
  return rounded > 0 ? rounded : null;
}

function formatGapPercent(gap: number): string {
  return Number.isInteger(gap) ? String(gap) : gap.toFixed(1);
}

function examPassIncludesLine(hasDeck: boolean): { pass: string; fail: string } {
  if (hasDeck) {
    return {
      pass: "all mocks and flashcard decks for this exam, lifetime access",
      fail: "every mock and flashcard deck for this exam, lifetime",
    };
  }
  return {
    pass: "unlimited full mocks for this exam, lifetime access",
    fail: "every mock for this exam, lifetime",
  };
}

/** Owner-approved English strings (site default locale). */
export const POSTMOCK_OFFER_COPY = {
  passedHeading: "Nice work — you passed this mock.",
  notPassedHeadingGap: (gapPercent: string) =>
    `You finished the mock — you are ${gapPercent}% away from a pass.`,
  notPassedHeadingFallback: "Not a pass yet",
  earnedDiscount:
    "You've earned a personal 25% discount for finishing this mock — valid for the next 24 hours.",
  exclusiveBadge: "Exclusive offer",
  exclusivityNote:
    "Exclusive to mock takers — this price isn't available anywhere else on the site.",
  countdownPrefix: "Offer ends in",
  emailLinkLabel: "Email me this offer",
  emailSubject: "Your exclusive 25% Exam Pass offer (24 hours)",
  reminderEmailSubject: "Reminder: your exclusive 25% Exam Pass offer ends in ~4 hours",
} as const;

export function buildPostmockOfferCopy(input: {
  report: Pick<MockReport, "verdict" | "scorePercent" | "passThresholdPercent">;
  examShortName: string;
  examSlug?: string;
  hasDeck: boolean;
}): PostmockOfferCopy {
  const exam = input.examShortName.trim() || "this exam";
  const includes = examPassIncludesLine(input.hasDeck);
  const passed = isPassVerdict(input.report.verdict);
  const locale = input.examSlug ? mockRunnerUiLocale(input.examSlug) : "en";
  const explanationsLine = getQuestionReviewGateCopy(locale).paidIncludesFullExplanations;

  if (passed) {
    return {
      passed: true,
      heading: POSTMOCK_OFFER_COPY.passedHeading,
      body: [
        "One mock is a good sign, not a guarantee.",
        `For full confidence on exam day, get the ${exam} Exam Pass: ${includes.pass}.`,
        POSTMOCK_OFFER_COPY.earnedDiscount,
        explanationsLine,
      ].join(" "),
    };
  }

  const gap = gapToPassPercent(input.report);
  const heading = gap
    ? POSTMOCK_OFFER_COPY.notPassedHeadingGap(formatGapPercent(gap))
    : POSTMOCK_OFFER_COPY.notPassedHeadingFallback;

  return {
    passed: false,
    heading,
    body: [
      "Now you know exactly what to work on.",
      `The ${exam} Exam Pass gives you ${includes.fail}, so you can practise until you are ready for exam day.`,
      POSTMOCK_OFFER_COPY.earnedDiscount,
      explanationsLine,
    ].join(" "),
  };
}