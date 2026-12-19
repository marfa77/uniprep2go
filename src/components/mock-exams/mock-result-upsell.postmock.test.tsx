// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { MockResultUpsell } from "./mock-result-upsell";
import { buildResultUpsell } from "@/lib/mock-exams/result-upsell";
import type { MockReport } from "@/lib/mock-exams/types";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import * as postmockClient from "@/lib/postmock-offer/client";
import * as stripeClient from "@/lib/stripe/start-checkout-client";
import { decideMockStart } from "@/lib/mock-exams/mock-pass-buyer";
import { resultsExamPassCheckout } from "@/lib/postmock-offer/results-exam-pass-cta";
import { trackMockEvent } from "./mock-analytics";

vi.mock("./mock-analytics", () => ({ trackMockEvent: vi.fn() }));

const report = {
  verdict: "BORDERLINE RISK",
  scorePercent: 68,
  passThresholdPercent: 70,
  totalCount: 25,
  topicResults: [{ topicId: "a", topicLabel: "Ethics", total: 5, correct: 3, scorePercent: 60 }],
  repairPlan: [
    { topicId: "a", topicLabel: "Ethics", scorePercent: 60, targetPercent: 70, correct: 3, total: 5 },
  ],
} satisfies Pick<
  MockReport,
  "verdict" | "scorePercent" | "passThresholdPercent" | "topicResults" | "totalCount" | "repairPlan"
>;

const upsell = buildResultUpsell({
  report,
  isFreeDiagnostic: true,
  fullQuestionCount: 60,
  examBody: "CFA Institute",
  paywallEnabled: true,
  passRemaining: 0,
});

const activeOffer: ActivePostmockOffer = {
  token: "offer_tok_abc",
  expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
  listPriceUsd: 25,
  discountedPriceUsd: 18.75,
  heading: "Exclusive",
  body: "Body",
  hasDeck: true,
};

describe("MockResultUpsell checkout", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("starts only the $25 checkout when the next attempt is still free", async () => {
    const next = decideMockStart({ paywallEnabled: true, freeAttemptUsed: true, remaining: 0 });
    const mockSlug = "cfa-level-1-readiness-check";
    const url = `/api/stripe/checkout?kind=exam_pass&examSlug=${mockSlug}`;
    const checkout = vi.spyOn(stripeClient, "postStripeCheckoutAndRedirect").mockResolvedValue();
    const retake = vi.fn();
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      await act(async () => {
        root.render(createElement(MockResultUpsell, {
          upsell, mockSlug,
          deckSlug: "cfa-level-1-anki-deck",
          deckPageUrl: "/decks/cfa-level-1-anki-deck",
          linkedCheckout: null,
          isFreeDiagnostic: true,
          startBusy: false,
          onMockCta: retake,
          mockPassCheckoutUrl: resultsExamPassCheckout(next, false, url),
        }));
      });
      const button = container.querySelector("button");
      expect(button?.textContent).toContain("$25");
      await act(async () => { button?.click(); });
      expect(checkout).toHaveBeenCalledExactlyOnceWith(url);
      expect(retake).not.toHaveBeenCalled();
      expect(trackMockEvent).toHaveBeenCalledWith(expect.objectContaining({
        name: "mock_pass_checkout_click", mockSlug, destinationUrl: url,
      }));
      expect(resultsExamPassCheckout(next, true, url)).toBeNull();
      for (const state of ["paid", "pending", "open"] as const) {
        expect(resultsExamPassCheckout(state, false, url)).toBeNull();
      }
    } finally {
      await act(async () => { root.unmount(); });
    }
  });

  it("shows discounted Exam Pass label with list price struck through and uses postmock checkout", async () => {
    const checkout = vi.spyOn(postmockClient, "postPostmockOfferCheckout").mockResolvedValue("https://pay.stripe.test/session");
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        createElement(MockResultUpsell, {
          upsell,
          mockSlug: "cfa-level-1-readiness-check",
          deckSlug: "cfa-level-1-anki-deck",
          deckPageUrl: "/decks/cfa-level-1-anki-deck",
          linkedCheckout: null,
          isFreeDiagnostic: true,
          startBusy: false,
          onMockCta: () => undefined,
          mockPassCheckoutUrl: null,
          activePostmockOffer: activeOffer,
          attemptSeed: "seed-1",
        }),
      );
    });

    const text = container.textContent ?? "";
    expect(text).toContain("$18.75");
    expect(text).toContain("$25");
    expect(text).toContain("Unlock Exam Pass");
    expect(text).toContain("25% off");
    expect(text).not.toContain("Get Exam Pass — $25 · lifetime");

    const button = container.querySelector("button");
    expect(button).toBeTruthy();

    await act(async () => {
      button?.click();
    });

    expect(checkout).toHaveBeenCalledWith("offer_tok_abc", { attemptSeed: "seed-1" });

    await act(async () => {
      root.unmount();
    });
    container.remove();
  });
});