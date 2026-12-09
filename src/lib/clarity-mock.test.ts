import { describe, expect, it, vi } from "vitest";
import {
  isClarityMockTrackingAllowed,
  trackClarityMockFunnelEvent,
} from "./clarity-mock";

describe("clarity-mock", () => {
  it("requires consent and a loaded clarity stub", () => {
    expect(
      isClarityMockTrackingAllowed({
        region: "eu",
        storedConsent: null,
        privacyOptOut: false,
        clarityLoaded: true,
      }),
    ).toBe(false);
    expect(
      isClarityMockTrackingAllowed({
        region: "non-eu",
        storedConsent: null,
        privacyOptOut: false,
        clarityLoaded: false,
      }),
    ).toBe(false);
    expect(
      isClarityMockTrackingAllowed({
        region: "non-eu",
        storedConsent: null,
        privacyOptOut: false,
        clarityLoaded: true,
      }),
    ).toBe(true);
  });

  it("sends funnel events and upgrades results sessions", () => {
    const clarity = vi.fn();
    const storage = { getItem: () => null, setItem: vi.fn() };
    vi.stubGlobal("window", {
      clarity,
      localStorage: storage,
      document: {
        cookie: "",
        documentElement: { dataset: { consentRegion: "non-eu" } },
      },
    });
    vi.stubGlobal("document", {
      cookie: "",
      documentElement: { dataset: { consentRegion: "non-eu" } },
    });
    vi.stubGlobal("navigator", { doNotTrack: "0" });

    trackClarityMockFunnelEvent("results_shown");

    expect(clarity).toHaveBeenCalledWith("event", "results_shown");
    expect(clarity).toHaveBeenCalledWith("upgrade", "results");
  });
});