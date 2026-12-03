import { describe, expect, it } from "vitest";
import { UNLIMITED_MOCK_PASS_ATTEMPTS } from "./mock-pass";
import { bankPassBadgeLabel, mockPassBadgeLabel, mockPassIsActive } from "./client-access";

describe("client-access badges", () => {
  it("shows unlimited mock pass label when balance is unlimited", () => {
    expect(
      mockPassBadgeLabel({
        mockPassRemaining: UNLIMITED_MOCK_PASS_ATTEMPTS,
        mockPassGranted: UNLIMITED_MOCK_PASS_ATTEMPTS,
        mockPassHasSession: true,
      }),
    ).toBe("Mock Pass · unlimited · active");
  });

  it("shows bank pass label when unlocked", () => {
    expect(bankPassBadgeLabel({ bankPassUnlocked: true })).toBe("Bank Pass · active");
    expect(bankPassBadgeLabel({ bankPassUnlocked: false })).toBeNull();
  });

  it("treats granted unlimited as active even when remaining reads zero", () => {
    expect(
      mockPassIsActive({
        mockPassRemaining: 0,
        mockPassGranted: UNLIMITED_MOCK_PASS_ATTEMPTS,
        mockPassHasSession: true,
      }),
    ).toBe(true);
  });
});