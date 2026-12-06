export const COOKIE_CONSENT_KEY = "uniprep2go_cookie_consent";
export const COOKIE_CONSENT_EVENT = "uniprep2go:cookie-consent";

export type CookieConsentValue = "accepted" | "rejected";

export function parseCookieConsent(value: string | null): CookieConsentValue | null {
  if (value === "accepted" || value === "rejected") {
    return value;
  }

  return null;
}

export function hasAnalyticsConsent(consent: CookieConsentValue | null) {
  return consent === "accepted";
}

export function readCookieConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return parseCookieConsent(window.localStorage.getItem(COOKIE_CONSENT_KEY));
  } catch {
    return null;
  }
}

export function writeCookieConsent(value: CookieConsentValue) {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    /* storage blocked — still broadcast so in-memory subscribers update */
  }
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value }));
}

export function subscribeToCookieConsent(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === COOKIE_CONSENT_KEY || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}
