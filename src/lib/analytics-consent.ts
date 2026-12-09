import type { CookieConsentValue } from "./cookie-consent";
import type { ConsentRegionMode } from "./consent-region";

export const COOKIE_SETTINGS_OPEN_EVENT = "uniprep2go:cookie-settings-open";

export function readBrowserPrivacyOptOut(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  if (gpc === true) {
    return true;
  }
  const dnt = navigator.doNotTrack;
  if (dnt === "1" || dnt === "yes") {
    return true;
  }
  try {
    const legacy = (window as Window & { doNotTrack?: string }).doNotTrack;
    if (legacy === "1" || legacy === "yes") {
      return true;
    }
  } catch {
    /* ignore */
  }
  return false;
}

export function shouldShowCookieConsentBanner(input: {
  region: ConsentRegionMode;
  storedConsent: CookieConsentValue | null;
  privacyOptOut: boolean;
}): boolean {
  if (input.region !== "eu") {
    return false;
  }
  if (input.privacyOptOut) {
    return false;
  }
  return input.storedConsent === null;
}

/** Whether third-party analytics (GA, Ahrefs, Clarity recording) may run. */
export function isAnalyticsGranted(input: {
  region: ConsentRegionMode;
  storedConsent: CookieConsentValue | null;
  privacyOptOut: boolean;
}): boolean {
  if (input.privacyOptOut) {
    return false;
  }
  if (input.storedConsent === "rejected") {
    return false;
  }
  if (input.storedConsent === "accepted") {
    return true;
  }
  return input.region === "non-eu";
}

export function isAwaitingEuConsentChoice(input: {
  region: ConsentRegionMode;
  storedConsent: CookieConsentValue | null;
  privacyOptOut: boolean;
}): boolean {
  return (
    input.region === "eu" &&
    input.storedConsent === null &&
    !input.privacyOptOut
  );
}

export function openCookieSettingsPanel() {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(COOKIE_SETTINGS_OPEN_EVENT));
}