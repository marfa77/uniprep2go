// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { MockReportPanel } from "./mock-report";
import { MockResultUpsell } from "./mock-result-upsell";
import { buildResultUpsell } from "@/lib/mock-exams/result-upsell";
import type { MockExamConfig, MockReport } from "@/lib/mock-exams/types";
import { getMockExamConfig } from "@/lib/mock-exams/configs";

const FORBIDDEN_EN = [
  "EXCLUSIVE OFFER",
  "FREE DIAGNOSTIC RESULT",
  "Retake this mock",
  "Needs work",
  "Question review",
  "Repair plan",
  "Topic scores",
  "Unlock all explanations",
  "Mock result",
  "Fix weak topics",
  "Fix your weak topics",
  "On track",
  "Borderline",
  "Too few questions to judge",
  "Correct answer:",
  "Your answer:",
  "Average ",
  "status: ahead",
  "independent readiness diagnostic",
  "official exam-board",
  "Was ",
  "retakes illimit",
];

function minimalReport(config: MockExamConfig): MockReport {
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
        topicId: config.topics[0]!.id,
        label: config.topics[0]!.label,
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
        topicId: config.topics[0]!.id,
        topicLabel: config.topics[0]!.label,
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

describe("French mock results UI", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("renders FR civique results without key English chrome strings", async () => {
    const config = getMockExamConfig("naturalisation-francaise-readiness-check")!;
    const report = minimalReport(config);
    const upsell = buildResultUpsell({
      report,
      isFreeDiagnostic: true,
      locale: "fr",
      fullQuestionCount: config.questionCount,
      examBody: config.examBody,
      paywallEnabled: true,
      passRemaining: 0,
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
            mockSlug: config.slug,
            deckSlug: config.linkedDeckSlug,
            deckPageUrl: report.linkedDeckUrl,
            linkedCheckout: null,
            isFreeDiagnostic: true,
            startBusy: false,
            onMockCta: () => undefined,
            uiLocale: "fr",
          }),
          createElement(MockReportPanel, {
            key: "report",
            config,
            report,
            isFreeDiagnostic: true,
            fullQuestionCount: config.questionCount,
            linkedCheckout: {
              deckSlug: config.linkedDeckSlug,
              checkoutUrl: "https://example.test/checkout",
              ctaLabel: "Deck — $25",
            },
            checkoutPrice: { priceLabel: "$25" },
            uiLocale: "fr",
            paywallEnabled: true,
            sessionWasFree: true,
          }),
        ]),
      );
    });

    const text = (container.textContent ?? "").toUpperCase();
    for (const phrase of FORBIDDEN_EN) {
      expect(text).not.toContain(phrase.toUpperCase());
    }
    expect(container.textContent).toMatch(/Résultat du diagnostic gratuit/i);
    expect(container.textContent).toMatch(/À renforcer|Scores par thème/i);
    expect(container.textContent).toMatch(/Moyenne 60 s par question/i);
    expect(container.textContent).toMatch(/statut : en avance/i);
    expect(container.textContent).toMatch(/diagnostic de préparation indépendant/i);
    expect(container.textContent).toMatch(/Travailler Principes et valeurs/i);

    await act(async () => {
      root.unmount();
    });
    container.remove();
  });
});