import { describe, expect, it } from "vitest";
import {
  isAnalyticsGranted,
  mayLoadAnalyticsScripts,
} from "./analytics-consent";

describe("analytics-consent", () => {
  it("loads analytics scripts unless the visitor opted out", () => {
    expect(mayLoadAnalyticsScripts({ storedConsent: null, privacyOptOut: false })).toBe(true);
    expect(mayLoadAnalyticsScripts({ storedConsent: "accepted", privacyOptOut: false })).toBe(true);
    expect(mayLoadAnalyticsScripts({ storedConsent: "rejected", privacyOptOut: false })).toBe(false);
    expect(mayLoadAnalyticsScripts({ storedConsent: null, privacyOptOut: true })).toBe(false);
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
  });
});