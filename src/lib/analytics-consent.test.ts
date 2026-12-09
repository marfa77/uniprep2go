import { describe, expect, it } from "vitest";
import {
  isAnalyticsGranted,
  isAwaitingEuConsentChoice,
  shouldShowCookieConsentBanner,
} from "./analytics-consent";

describe("analytics-consent", () => {
  it("shows the banner only in eu when no choice yet", () => {
    expect(
      shouldShowCookieConsentBanner({
        region: "eu",
        storedConsent: null,
        privacyOptOut: false,
      }),
    ).toBe(true);
    expect(
      shouldShowCookieConsentBanner({
        region: "non-eu",
        storedConsent: null,
        privacyOptOut: false,
      }),
    ).toBe(false);
    expect(
      shouldShowCookieConsentBanner({
        region: "eu",
        storedConsent: "accepted",
        privacyOptOut: false,
      }),
    ).toBe(false);
  });

  it("grants analytics by default outside eu", () => {
    expect(
      isAnalyticsGranted({
        region: "non-eu",
        storedConsent: null,
        privacyOptOut: false,
      }),
    ).toBe(true);
    expect(
      isAnalyticsGranted({
        region: "eu",
        storedConsent: null,
        privacyOptOut: false,
      }),
    ).toBe(false);
    expect(
      isAnalyticsGranted({
        region: "non-eu",
        storedConsent: "rejected",
        privacyOptOut: false,
      }),
    ).toBe(false);
  });

  it("honours explicit accept and privacy opt-out signals", () => {
    expect(
      isAnalyticsGranted({
        region: "eu",
        storedConsent: "accepted",
        privacyOptOut: false,
      }),
    ).toBe(true);
    expect(
      isAnalyticsGranted({
        region: "non-eu",
        storedConsent: null,
        privacyOptOut: true,
      }),
    ).toBe(false);
    expect(
      isAwaitingEuConsentChoice({
        region: "eu",
        storedConsent: null,
        privacyOptOut: true,
      }),
    ).toBe(false);
  });
});