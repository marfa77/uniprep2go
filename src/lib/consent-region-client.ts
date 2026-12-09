import {
  CONSENT_REGION_COOKIE,
  parseConsentRegionMode,
  type ConsentRegionMode,
} from "./consent-region";

export function readConsentRegionFromDom(): ConsentRegionMode {
  if (typeof document === "undefined") {
    return "eu";
  }

  const fromDataset = document.documentElement.dataset.consentRegion;
  if (fromDataset === "eu" || fromDataset === "non-eu") {
    return fromDataset;
  }

  try {
    const match = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${CONSENT_REGION_COOKIE}=`));
    if (match) {
      const value = decodeURIComponent(match.split("=")[1] ?? "");
      return parseConsentRegionMode(value);
    }
  } catch {
    /* ignore */
  }

  return "eu";
}