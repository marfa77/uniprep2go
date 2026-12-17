// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { MockReportPanel } from "@/components/mock-exams/mock-report";
import { MockResultUpsell } from "@/components/mock-exams/mock-result-upsell";
import { MockQuestionReviewSection } from "@/components/mock-exams/mock-question-review-section";
import { buildResultUpsell } from "@/lib/mock-exams/result-upsell";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import type { MockExamConfig, MockQuestionReview, MockReport } from "@/lib/mock-exams/types";
import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getMockLandingCopy } from "@/lib/mock-exams/landing-copy";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import { getMockRunnerCopy } from "@/lib/mock-exams/mock-runner-copy";
import {
  civicExamPassActiveDisplayLabel,
  resolveCivicClientErrorMessage,
} from "@/lib/mock-exams/civic-mock-client-error-locale";
import { CIVIC_API_ERROR_EN, getCivicApiErrorCopy } from "@/lib/mock-exams/civic-mock-api-error-copy";
import { getCivicMockFlowCopy } from "@/lib/mock-exams/civic-mock-flow-copy";

const FORBIDDEN_UI = [
  "Your result and next step",
  "Mock access and question bank",
  "Scoring your attempt",
  "Unlimited access active",
  "Activation key",
  "Checking…",
  "Unlock",
  "Your answer ·",
  "Correct ·",
  "Question review",
  "Repair plan",
  "Topic scores",
  "FREE DIAGNOSTIC RESULT",
  "Retake this mock",
  "Needs work",
  "On track",
  "Unlock all explanations",
  "Timed practice test start",
  "Exam Pass · active",
  "Start the mock from the landing page first.",
  "Could not check your attempts right now.",
] as const;

function minimalReport(config: MockExamConfig): MockReport {
  const topic = config.topics[0]!;
  return {
    examSlug: config.slug,
    examTitle: config.title,
    verdict: "NO PASS",
    verdictExplanation: "Test",
    scorePercent: 55,
    correctCount: 14,
    totalCount: 25,
    passThresholdPercent: config.passRule.passPercent,
    topicResults: [
      {
        topicId: topic.id,
        label: topic.label,
        weightPercent: 20,
        targetPercent: 80,
        correct: 2,
        total: 5,
        scorePercent: 40,
        status: "critical",
        missedQuestionIds: [],
      },
    ],
    questionReview: [],
    pacing: {
      durationMinutes: 45,
      elapsedSeconds: 1500,
      averageSecondsPerQuestion: 60,
      recommendedSecondsPerQuestion: 67.2,
      pacingStatus: "ahead",
      pacingNote: "You moved faster than the recommended pace.",
    },
    repairPlan: [
      {
        topicId: topic.id,
        topicLabel: topic.label,
        scorePercent: 40,
        targetPercent: 80,
        action: "Review",
      },
    ],
    disclaimer: config.disclaimer,
    linkedDeckSlug: config.linkedDeckSlug,
    linkedDeckUrl: `/decks/${config.linkedDeckSlug}`,
  };
}

function sampleReview(config: MockExamConfig): MockQuestionReview[] {
  const topic = config.topics[0]!;
  return [
    {
      questionId: "review-sample-1",
      topicId: topic.id,
      topicLabel: topic.label,
      prompt: "Probefrage?",
      isCorrect: false,
      correctOptionId: "a",
      userOptionId: "b",
      options: [
        { id: "a", text: "Richtige Spur" },
        { id: "b", text: "Falsche Spur" },
      ],
      explanation: "Weil Regel A gilt.",
      distractorExplanation: "B verwechselt Grenzwerte.",
    },
  ];
}

describe("civic mock flow render guard", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s localizes flow copy tables",
    (_slug, locale) => {
      const result = getMockResultCopy(locale);
      expect(result.resultSectionAria).not.toBe("Your result and next step");
      expect(result.scoringAttempt).not.toBe("Scoring your attempt…");
      expect(getMockLandingCopy(locale).startPanelAria).not.toBe("Timed practice test start");
      expect(getMockRunnerCopy(locale).learnYourAnswerPrefix).not.toBe("Your answer · ");
    },
  );

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s exam pass active label is localized",
    (_slug, locale) => {
      const label = civicExamPassActiveDisplayLabel(locale, true, { examPassActive: true });
      expect(label).not.toBe("Exam Pass · active");
      expect(label).toBe(getCivicMockFlowCopy(locale).examPassActiveFallback);
    },
  );

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s maps English API errors to localized flow copy",
    (_slug, locale) => {
      const localized = resolveCivicClientErrorMessage(locale, {
        kind: "session_load",
        code: "forbidden",
        message: CIVIC_API_ERROR_EN.startFromLandingFirst,
      });
      expect(localized).toBe(getCivicApiErrorCopy(locale).startFromLandingFirst);
      expect(localized).not.toBe(CIVIC_API_ERROR_EN.startFromLandingFirst);

      const startErr = resolveCivicClientErrorMessage(locale, {
        kind: "start",
        code: "store",
        message: CIVIC_API_ERROR_EN.couldNotCheckAttempts,
      });
      expect(startErr).toBe(getCivicApiErrorCopy(locale).couldNotCheckAttempts);
    },
  );

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s start panel status shows localized exam pass (not English)",
    async (_slug, locale) => {
      const landingCopy = getMockLandingCopy(locale);
      const label = civicExamPassActiveDisplayLabel(locale, true, { examPassActive: true });

      const container = document.createElement("div");
      document.body.appendChild(container);
      const root = createRoot(container);

      await act(async () => {
        root.render(
          createElement(
            "section",
            { "aria-label": landingCopy.startPanelAria },
            createElement("span", { role: "status" }, label),
          ),
        );
      });

      expect(container.textContent ?? "").not.toContain("Exam Pass · active");
      expect(container.innerHTML).toContain(`aria-label="${landingCopy.startPanelAria}"`);
      expect(container.querySelector('[role="status"]')?.textContent).toBe(label);
      root.unmount();
    },
  );

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s renders localized API error (not English server text)",
    async (_slug, locale) => {
      const localized = resolveCivicClientErrorMessage(locale, {
        kind: "key_redeem",
        message: CIVIC_API_ERROR_EN.stripeKeyInvalid,
      });
      const container = document.createElement("div");
      document.body.appendChild(container);
      const root = createRoot(container);

      await act(async () => {
        root.render(createElement("p", { role: "alert" }, localized));
      });

      const alert = container.querySelector('[role="alert"]');
      expect(alert?.textContent).toBe(localized);
      expect(alert?.textContent ?? "").not.toContain("That Stripe activation key");
      root.unmount();
    },
  );

  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s results / review components render without English chrome",
    async (slug, locale) => {
      const config = getMockExamConfig(slug)!;
      const report = minimalReport(config);
      report.questionReview = sampleReview(config);
      const resultCopy = getMockResultCopy(locale);
      const upsell = buildResultUpsell({
        report,
        isFreeDiagnostic: true,
        locale,
        fullQuestionCount: config.questionCount,
        examBody: config.examBody,
        paywallEnabled: true,
        passRemaining: 0,
        mockSlug: slug,
      });

      const container = document.createElement("div");
      document.body.appendChild(container);
      const root = createRoot(container);

      await act(async () => {
        root.render(
          createElement("div", null, [
            createElement(MockResultUpsell, {
              key: "upsell",
              upsell,
              mockSlug: slug,
              deckSlug: config.linkedDeckSlug,
              deckPageUrl: report.linkedDeckUrl,
              linkedCheckout: null,
              isFreeDiagnostic: true,
              startBusy: false,
              onMockCta: () => undefined,
              uiLocale: locale,
            }),
            createElement(MockReportPanel, {
              key: "report",
              config,
              report,
              isFreeDiagnostic: true,
              fullQuestionCount: config.questionCount,
              linkedCheckout: null,
              paywallEnabled: true,
              sessionWasFree: true,
              uiLocale: locale,
            }),
            createElement(MockQuestionReviewSection, {
              key: "review",
              mockSlug: slug,
              deckSlug: config.linkedDeckSlug,
              locale,
              paywallEnabled: true,
              examPassUnlocked: false,
              sessionWasFree: true,
              questionReview: report.questionReview,
            }),
          ]),
        );
      });

      const html = container.innerHTML;
      expect(html).toContain(`aria-label="${resultCopy.resultSectionAria}"`);
      expect(html).toContain(`aria-label="${resultCopy.questionReviewHeading}"`);

      const upper = (container.textContent ?? "").toUpperCase();
      for (const phrase of FORBIDDEN_UI) {
        expect(upper).not.toContain(phrase.toUpperCase());
      }

      root.unmount();
    },
  );
});