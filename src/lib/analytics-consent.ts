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

/** Google Analytics and Ahrefs load for everyone except visitors who opted out. Clarity always loads. */
export function mayLoadAnalyticsScripts(input: {
  storedConsent: CookieConsentValue | null;
  privacyOptOut: boolean;
}): boolean {
  return !input.privacyOptOut && input.storedConsent !== "rejected";
}

/** Whether analytics may set cookies. EU, EEA, UK and Swiss visitors stay cookieless until they opt in. */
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

export function openCookieSettingsPanel() {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(COOKIE_SETTINGS_OPEN_EVENT));
}