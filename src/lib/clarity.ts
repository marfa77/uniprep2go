export const CLARITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim() || "zoszna91ic";

export const CLARITY_CONSENT_DENIED = {
  ad_Storage: "denied",
  analytics_Storage: "denied",
} as const;

export const CLARITY_CONSENT_GRANTED = {
  ad_Storage: "granted",
  analytics_Storage: "granted",
} as const;

const CLARITY_URL_TAG_KEYS = ["utm_campaign", "utm_content", "gclid"] as const;

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

/** Clarity runs on production hosts only — not local dev URLs that pollute project filters. */
export function shouldRecordClaritySession(hostname: string): boolean {
  const host = hostname.trim().toLowerCase();
  if (!host) {
    return true;
  }
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host.endsWith(".local")) {
    return false;
  }
  return true;
}

export function safeClarity(...args: unknown[]) {
  try {
    if (typeof window === "undefined") {
      return;
    }
    if (typeof window.clarity !== "function") {
      return;
    }
    window.clarity(...args);
  } catch {
    /* tracking must not break UX */
  }
}

export function applyClarityConsentUpdate(granted: boolean) {
  safeClarity(
    "consentv2",
    granted ? CLARITY_CONSENT_GRANTED : CLARITY_CONSENT_DENIED,
  );
}

/** Consent Mode default — no cookies until the visitor accepts analytics. */
export function applyClarityConsentDefaultDenied() {
  applyClarityConsentUpdate(false);
}

/** Tag the Clarity session from current URL ad params (no-op if Clarity is absent). */
export function syncClarityUrlCampaignTags(search?: string) {
  if (typeof window === "undefined") {
    return;
  }

  let params: URLSearchParams;
  try {
    const query = search ?? window.location.search;
    params = new URLSearchParams(query.startsWith("?") ? query.slice(1) : query);
  } catch {
    return;
  }

  for (const key of CLARITY_URL_TAG_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      safeClarity("set", key, value);
    }
  }
}