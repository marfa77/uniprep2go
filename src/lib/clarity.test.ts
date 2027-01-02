import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applyClarityConsentUpdate,
  CLARITY_CONSENT_DENIED,
  CLARITY_CONSENT_GRANTED,
  CLARITY_PROJECT_ID,
  safeClarity,
  shouldRecordClaritySession,
  syncClarityUrlCampaignTags,
} from "./clarity";

describe("clarity", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses the public project id fallback", () => {
    expect(CLARITY_PROJECT_ID).toBe("zoszna91ic");
  });

  it("shouldRecordClaritySession skips local development hosts", () => {
    expect(shouldRecordClaritySession("localhost")).toBe(false);
    expect(shouldRecordClaritySession("127.0.0.1")).toBe(false);
    expect(shouldRecordClaritySession("[::1]")).toBe(false);
    expect(shouldRecordClaritySession("MacBook.local")).toBe(false);
    expect(shouldRecordClaritySession("uniprep2go.study")).toBe(true);
  });

  it("safeClarity no-ops when clarity is missing", () => {
    expect(() => safeClarity("set", "utm_campaign", "cfa")).not.toThrow();
  });

  it("applyClarityConsentUpdate calls consentv2", () => {
    const clarity = vi.fn();
    vi.stubGlobal("window", { clarity });

    applyClarityConsentUpdate(true);
    expect(clarity).toHaveBeenCalledWith("consentv2", CLARITY_CONSENT_GRANTED);

    applyClarityConsentUpdate(false);
    expect(clarity).toHaveBeenCalledWith("consentv2", CLARITY_CONSENT_DENIED);
  });

  it("syncClarityUrlCampaignTags sets URL params", () => {
    const clarity = vi.fn();
    vi.stubGlobal("window", {
      clarity,
      location: { search: "?utm_campaign=mock&gclid=abc123" },
    });

    syncClarityUrlCampaignTags();

    expect(clarity).toHaveBeenCalledWith("set", "utm_campaign", "mock");
    expect(clarity).toHaveBeenCalledWith("set", "gclid", "abc123");
  });
});