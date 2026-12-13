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

describe("MockResultUpsell with active post-mock offer", () => {
  afterEach(() => {
    vi.restoreAllMocks();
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