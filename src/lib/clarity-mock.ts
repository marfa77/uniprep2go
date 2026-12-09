import {
  isAnalyticsGranted,
  readBrowserPrivacyOptOut,
} from "@/lib/analytics-consent";
import type { CookieConsentValue } from "@/lib/cookie-consent";
import { readCookieConsent } from "@/lib/cookie-consent";
import type { ConsentRegionMode } from "@/lib/consent-region";
import { readConsentRegionFromDom } from "@/lib/consent-region-client";
import { safeClarity } from "@/lib/clarity";

export type ClarityMockState = "landing" | "in_test" | "results";

export const CLARITY_MOCK_FUNNEL_EVENTS = [
  "mock_started",
  "mock_submitted",
  "results_shown",
  "offer_shown",
  "offer_click",
  "offer_email_requested",
  "checkout_click",
] as const;

export type ClarityMockFunnelEvent = (typeof CLARITY_MOCK_FUNNEL_EVENTS)[number];

export function isClarityMockTrackingAllowed(input: {
  region: ConsentRegionMode;
  storedConsent: CookieConsentValue | null;
  privacyOptOut: boolean;
  clarityLoaded: boolean;
}): boolean {
  if (!input.clarityLoaded) {
    return false;
  }
  return isAnalyticsGranted({
    region: input.region,
    storedConsent: input.storedConsent,
    privacyOptOut: input.privacyOptOut,
  });
}

function clarityAllowedNow(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return isClarityMockTrackingAllowed({
    region: readConsentRegionFromDom(),
    storedConsent: readCookieConsent(),
    privacyOptOut: readBrowserPrivacyOptOut(),
    clarityLoaded: typeof window.clarity === "function",
  });
}

export function setClarityMockExamTag(examSlug: string) {
  const slug = examSlug.trim();
  if (!slug || !clarityAllowedNow()) {
    return;
  }
  safeClarity("set", "exam", slug);
}

export function setClarityMockState(state: ClarityMockState) {
  if (!clarityAllowedNow()) {
    return;
  }
  safeClarity("set", "mock_state", state);
}

export function trackClarityMockFunnelEvent(event: ClarityMockFunnelEvent) {
  if (!clarityAllowedNow()) {
    return;
  }
  safeClarity("event", event);
  if (event === "results_shown") {
    safeClarity("upgrade", "results");
  }
}

/** Fire Clarity checkout_click when the funnel source is on a mock/results path. */
export function trackClarityMockCheckoutClickFromSource(source: string) {
  const normalized = source.trim().toLowerCase();
  if (!normalized) {
    return;
  }
  const mockContext =
    normalized.startsWith("mock:") ||
    normalized.startsWith("mock_result:") ||
    normalized.includes(":mock:") ||
    normalized.includes("postmock_offer") ||
    normalized.includes("bank-pass") ||
    normalized.includes("mock_pass");
  if (!mockContext) {
    return;
  }
  trackClarityMockFunnelEvent("checkout_click");
}
