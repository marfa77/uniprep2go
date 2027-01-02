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

  it("disables email capture but keeps free full report", () => {
    for (const config of gulfMockExamConfigs) {
      const access = getMockAccessState(config.slug);
      expect(access?.interestCaptureEnabled).toBe(false);
      expect(access?.fullReportUnlocked).toBe(true);
      expect(fullBankWaitlistPricingNote(config).toLowerCase()).toContain("free");
    }
  });
});