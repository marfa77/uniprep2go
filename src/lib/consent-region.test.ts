import { describe, expect, it } from "vitest";
import {
  CONSENT_BANNER_COUNTRY_CODES,
  countryCodeToConsentRegion,
  resolveVisitorCountryCode,
} from "./consent-region";

describe("consent-region", () => {
  it("treats EU/EEA, UK, and CH as consent-banner regions", () => {
    expect(countryCodeToConsentRegion("DE")).toBe("eu");
    expect(countryCodeToConsentRegion("gb")).toBe("eu");
    expect(countryCodeToConsentRegion("CH")).toBe("eu");
    expect(countryCodeToConsentRegion("NO")).toBe("eu");
    expect(CONSENT_BANNER_COUNTRY_CODES.size).toBe(32);
  });

  it("treats other known countries as non-eu (implicit analytics consent)", () => {
    expect(countryCodeToConsentRegion("US")).toBe("non-eu");
    expect(countryCodeToConsentRegion("CA")).toBe("non-eu");
    expect(countryCodeToConsentRegion("AU")).toBe("non-eu");
    expect(countryCodeToConsentRegion("SG")).toBe("non-eu");
  });

  it("defaults unknown or missing country to eu", () => {
    expect(countryCodeToConsentRegion(null)).toBe("eu");
    expect(countryCodeToConsentRegion("")).toBe("eu");
    expect(countryCodeToConsentRegion("XX")).toBe("non-eu");
    expect(countryCodeToConsentRegion("INVALID")).toBe("eu");
  });

  it("prefers preview debug geo over vercel header when allowed", () => {
    expect(
      resolveVisitorCountryCode({
        vercelCountry: "US",
        debugCountry: "DE",
        allowDebugGeo: true,
      }),
    ).toBe("DE");
    expect(
      resolveVisitorCountryCode({
        vercelCountry: "DE",
        debugCountry: "US",
        allowDebugGeo: false,
      }),
    ).toBe("DE");
  });
});