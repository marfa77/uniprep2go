import { describe, expect, it } from "vitest";
import { getMockAccessState } from "./access";
import { gulfMockExamConfigs } from "./gulf-configs";
import {
  fullBankWaitlistPricingNote,
  isFullBankWaitlistMock,
  isMockPaywallEnabledForConfig,
} from "./full-bank-waitlist";
import { canLoadPaidMockSession } from "./mock-session-server";

describe("fullBankWaitlist demand-test mocks", () => {
  it("flags gulf SKUs and disables paywall", () => {
    for (const config of gulfMockExamConfigs) {
      expect(isFullBankWaitlistMock(config)).toBe(true);
      expect(config.questionCount).toBe(25);
      expect(config.freeQuestionCount).toBe(25);
      expect(isMockPaywallEnabledForConfig(config)).toBe(false);
    }
  });

  it("loads session questions without a paywall grant when global Mock Pass is on", async () => {
    for (const config of gulfMockExamConfigs) {
      await expect(canLoadPaidMockSession(config.slug, undefined)).resolves.toBe(true);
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