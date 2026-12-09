export const CONSENT_REGION_COOKIE = "uniprep2go_consent_region";
export const CONSENT_GEO_DEBUG_COOKIE = "uniprep2go_consent_geo_debug";
export const CONSENT_REGION_REQUEST_HEADER = "x-uniprep-consent-region";

export type ConsentRegionMode = "eu" | "non-eu";

/** EU-27, EEA (IS, LI, NO), UK (GB), and Switzerland — consent banner required. */
export const CONSENT_BANNER_COUNTRY_CODES = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
  "GB",
  "CH",
]);

const COUNTRY_CODE_RE = /^[A-Z]{2}$/;

export function normalizeCountryCode(input: string | null | undefined): string | null {
  if (!input) {
    return null;
  }
  const normalized = input.trim().toUpperCase();
  return COUNTRY_CODE_RE.test(normalized) ? normalized : null;
}

/** Unknown or invalid country codes use the EU-safe default (banner + opt-in). */
export function countryCodeToConsentRegion(countryCode: string | null | undefined): ConsentRegionMode {
  const code = normalizeCountryCode(countryCode);
  if (!code) {
    return "eu";
  }
  return CONSENT_BANNER_COUNTRY_CODES.has(code) ? "eu" : "non-eu";
}

export function parseConsentRegionMode(value: string | null | undefined): ConsentRegionMode {
  return value === "non-eu" ? "non-eu" : "eu";
}

export function resolveVisitorCountryCode(input: {
  vercelCountry: string | null | undefined;
  debugCountry: string | null | undefined;
  allowDebugGeo: boolean;
}): string | null {
  if (input.allowDebugGeo) {
    const fromDebug = normalizeCountryCode(input.debugCountry);
    if (fromDebug) {
      return fromDebug;
    }
  }
  return normalizeCountryCode(input.vercelCountry);
}

export function resolveConsentRegionFromCountry(countryCode: string | null | undefined): ConsentRegionMode {
  return countryCodeToConsentRegion(countryCode);
}

export function consentGeoDebugAllowed(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv === "preview" || vercelEnv === "development") {
    return true;
  }
  return process.env.NODE_ENV === "development";
}