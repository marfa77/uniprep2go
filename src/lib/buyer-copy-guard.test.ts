import { describe, expect, it } from "vitest";
import { getHubIntro, HUB_PATHS } from "./hub-intros";
import { siteConfig } from "./site";
import { publicSiteCheckoutFooterLine } from "./public-buy-surfaces";
import { buildResultUpsell } from "./mock-exams/result-upsell";
import { EXAM_PASS_CHECKOUT_BUTTON } from "./mock-exams/exam-pass-buyer";
import { getPricedDeckBySlug } from "./checkout-pricing";

const FORBIDDEN = [/Mock Pass/i, /\$19\b/, /Lemon Squeezy/i, /\bGumroad\b/i, /separate purchase/i] as const;

function assertBuyerClean(label: string, text: string) {
  for (const re of FORBIDDEN) {
    expect(text, `${label} must not match ${re}`).not.toMatch(re);
  }
}

describe("buyer-visible copy guard (Exam Pass $25)", () => {
  it("scrubs hub intros shown on catalog pages", () => {
    for (const path of HUB_PATHS) {
      const { intro, faqs } = getHubIntro(path);
      assertBuyerClean(path, intro);
      for (const faq of faqs ?? []) {
        assertBuyerClean(`${path} FAQ Q`, faq.question);
        assertBuyerClean(`${path} FAQ A`, faq.answer);
      }
    }
  });

  it("keeps site footer and checkout lines provider-neutral", () => {
    assertBuyerClean("site footer independence", siteConfig.footerDisclaimer.independence);
    assertBuyerClean("checkout footer line", publicSiteCheckoutFooterLine());
  });

  it("uses Exam Pass on paywalled result upsell close", () => {
    const upsell = buildResultUpsell({
      report: {
        verdict: "FAIL",
        scorePercent: 50,
        passThresholdPercent: 70,
        totalCount: 25,
        topicResults: [{ topicLabel: "Ethics", total: 5, scorePercent: 40, targetPercent: 70 }],
        repairPlan: [{ topicLabel: "Ethics", scorePercent: 40, targetPercent: 70 }],
      },
      isFreeDiagnostic: true,
      fullQuestionCount: 60,
      examBody: "CFA Institute",
      deck: { available: true, cardCount: 348, priceLabel: "$25" },
      passRemaining: 0,
      paywallEnabled: true,
    });
    assertBuyerClean("result upsell close", upsell.close);
    expect(EXAM_PASS_CHECKOUT_BUTTON).toContain("$25");
  });

  it("scrubs priced SIE deck buyer surfaces", async () => {
    const deck = await getPricedDeckBySlug("sie-exam-anki-deck");
    expect(deck).toBeTruthy();
    const blob = [deck!.directAnswer, deck!.facts.delivery, ...deck!.faqs.map((f) => f.answer)].join("\n");
    assertBuyerClean("sie deck surfaces", blob);
  });
});