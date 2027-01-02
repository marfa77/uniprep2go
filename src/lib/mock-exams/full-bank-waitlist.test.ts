import { describe, expect, it } from "vitest";
import { getMockAccessState } from "./access";
import { gulfMockExamConfigs } from "./gulf-configs";
import {
  fullBankWaitlistPricingNote,
  isFullBankWaitlistMock,
  isMockPaywallEnabledForConfig,
} from "./full-bank-waitlist";

describe("fullBankWaitlist demand-test mocks", () => {
  it("flags gulf SKUs and disables paywall", () => {
    for (const config of gulfMockExamConfigs) {
      expect(isFullBankWaitlistMock(config)).toBe(true);
      expect(config.questionCount).toBe(25);
      expect(config.freeQuestionCount).toBe(25);
      expect(isMockPaywallEnabledForConfig(config)).toBe(false);
    }
  });

  it("enables mock interest capture with full-bank copy", () => {
    for (const config of gulfMockExamConfigs) {
      const access = getMockAccessState(config.slug);
      expect(access?.interestCaptureEnabled).toBe(true);
      expect(access?.fullReportUnlocked).toBe(true);
      expect(access?.ctaLabel.toLowerCase()).toContain("full question bank");
      expect(fullBankWaitlistPricingNote(config).toLowerCase()).not.toContain("exam pass");
    }
  });
});