// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { MockQuestionReviewSection } from "./mock-question-review-section";
import type { MockQuestionReview } from "@/lib/mock-exams/types";
import * as postmockClient from "@/lib/postmock-offer/client";
import * as mockAnalytics from "./mock-analytics";
import * as clarityMock from "@/lib/clarity-mock";

function item(id: string, isCorrect: boolean): MockQuestionReview {
  return {
    questionId: id,
    topicId: "ethics",
    topicLabel: "Ethics",
    prompt: `Question ${id}`,
    formula: null,
    options: [
      { id: "a", text: "Alpha" },
      { id: "b", text: "Beta" },
    ],
    correctOptionId: "a",
    userOptionId: isCorrect ? "a" : "b",
    isCorrect,
    explanation: `Explanation ${id}`,
    distractorExplanation: isCorrect ? null : `Wrong because ${id}`,
  };
}

const review = ["q1", "q2", "q3", "q4", "q5"].map((id, index) => item(id, index === 0));

describe("MockQuestionReviewSection", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("shows three unlocked explanations and FR paywall copy for unpaid free users", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        createElement(MockQuestionReviewSection, {
          mockSlug: "naturalisation-suisse-readiness-check",
          deckSlug: "naturalisation-suisse-anki-deck",
          locale: "fr",
          paywallEnabled: true,
          examPassUnlocked: false,
          sessionWasFree: true,
          questionReview: review,
        }),
      );
    });

    const text = container.textContent ?? "";
    expect(text).toContain("corrections détaillées");
    expect(text).toContain("2 corrections supplémentaires verrouillées");
    expect(text.match(/Explanation q/g)?.length).toBe(3);
    expect(text).not.toContain("Explanation q5");
  });

  it("shows all explanations for entitled users", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        createElement(MockQuestionReviewSection, {
          mockSlug: "cfa-level-1-readiness-check",
          deckSlug: "cfa-level-1-anki-deck",
          locale: "en",
          paywallEnabled: true,
          examPassUnlocked: true,
          sessionWasFree: true,
          questionReview: review,
        }),
      );
    });

    const text = container.textContent ?? "";
    expect(text.match(/Explanation q/g)?.length).toBe(5);
    expect(text).not.toContain("more error explanations locked");
  });

  it("starts postmock checkout from the unlock CTA", async () => {
    vi.spyOn(mockAnalytics, "trackMockEvent").mockImplementation(() => undefined);
    vi.spyOn(clarityMock, "trackClarityMockFunnelEvent").mockImplementation(() => undefined);
    const checkout = vi
      .spyOn(postmockClient, "postPostmockOfferCheckout")
      .mockResolvedValue("https://pay.stripe.test/session");
    const assign = vi.fn();
    vi.stubGlobal("location", { assign, search: "", href: "https://uniprep2go.study/" });

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        createElement(MockQuestionReviewSection, {
          mockSlug: "cfa-level-1-readiness-check",
          deckSlug: "cfa-level-1-anki-deck",
          locale: "en",
          paywallEnabled: true,
          examPassUnlocked: false,
          sessionWasFree: true,
          questionReview: review,
          activePostmockOffer: {
            token: "tok",
            expiresAt: new Date(Date.now() + 3600000).toISOString(),
            listPriceUsd: 25,
            discountedPriceUsd: 18.75,
            heading: "Offer",
            body: "Body",
            hasDeck: true,
          },
        }),
      );
    });

    const unlock = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Unlock all explanations"),
    );
    expect(unlock).toBeTruthy();
    await act(async () => {
      unlock!.click();
    });
    expect(checkout).toHaveBeenCalledWith("tok", { attemptSeed: undefined });
    expect(assign).toHaveBeenCalledWith("https://pay.stripe.test/session");
  });
});