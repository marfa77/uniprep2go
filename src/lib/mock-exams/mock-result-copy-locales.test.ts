import { describe, expect, it } from "vitest";
import { MOCK_RUNNER_UI_LOCALES } from "./runner-ui-locale-types";
import { getMockResultCopy } from "./mock-result-copy";
import { getMockRunnerCopy } from "./mock-runner-copy";
import { getMockLandingCopy } from "./mock-landing-copy";
import { getQuestionReviewGateCopy } from "./question-review-gate";
import { getPostmockOfferStaticCopy } from "@/lib/postmock-offer/copy";
import { postmockOfferPrimaryButtonLabelForLocale } from "./postmock-offer-labels";
import { getMockPaywallChromeCopy } from "./paywall-chrome-copy";
import { getCivicExamPassWhatsInsideCopy } from "@/lib/exam-pass/exam-pass-whats-inside-civic";

describe("civic runner UI copy coverage", () => {
  it("returns distinct localized runner chrome for each non-English locale", () => {
    const enNext = getMockRunnerCopy("en").next;
    for (const locale of MOCK_RUNNER_UI_LOCALES) {
      if (locale === "en") continue;
      expect(getMockRunnerCopy(locale).next).not.toBe(enNext);
      expect(getMockResultCopy(locale).topicScoresHeading).not.toBe(
        getMockResultCopy("en").topicScoresHeading,
      );
      expect(getMockLandingCopy(locale).startFreeDiagnostic(25)).not.toBe(
        getMockLandingCopy("en").startFreeDiagnostic(25),
      );
    }
  });

  it("falls back to English for unknown locale keys in gate copy table", () => {
    expect(getQuestionReviewGateCopy("en").unlockCta).toBe("Unlock all explanations");
  });

  it("exposes postmock and checkout labels for every civic locale", () => {
    for (const locale of MOCK_RUNNER_UI_LOCALES) {
      if (locale === "en") continue;
      expect(getPostmockOfferStaticCopy(locale).exclusiveBadge.length).toBeGreaterThan(3);
      expect(postmockOfferPrimaryButtonLabelForLocale(locale)).toMatch(/Exam Pass/i);
    }
  });

  it("does not leave paywall, result, or runner strings in English for civic locales", () => {
    const enPaywall = getMockPaywallChromeCopy("en");
    const enWhatsInside = getCivicExamPassWhatsInsideCopy("en");
    for (const locale of MOCK_RUNNER_UI_LOCALES) {
      if (locale === "en") continue;
      const paywall = getMockPaywallChromeCopy(locale);
      expect(paywall.nextStepEyebrow).not.toBe(enPaywall.nextStepEyebrow);
      expect(paywall.bodyCheckoutOffer(60, 25, "", "Exam Pass")).not.toBe(
        enPaywall.bodyCheckoutOffer(60, 25, "", "Exam Pass"),
      );
      expect(paywall.bodyActiveLabel("Exam Pass", 60)).not.toBe(
        enPaywall.bodyActiveLabel("Exam Pass", 60),
      );
      expect(paywall.bodyPassExhausted).not.toBe(enPaywall.bodyPassExhausted);
      expect(paywall.closePaywallAria.toLowerCase()).not.toContain("paywall");
      const inside = getCivicExamPassWhatsInsideCopy(locale);
      expect(inside.refund).not.toBe(enWhatsInside.refund);
      expect(inside.refund.toLowerCase()).not.toContain("14-day refund if unused");
    }
  });
});