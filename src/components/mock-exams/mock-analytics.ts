"use client";

import type { FunnelEventName } from "@/lib/analytics";
import { trackFunnelEvent } from "@/components/funnel-tracker";
import { hasAnalyticsConsent, readCookieConsent } from "@/lib/cookie-consent";

const GA4_MOCK_EVENT_NAMES = new Set<FunnelEventName>([
  "mock_completed",
  "mock_review_opened",
  "mock_submit_confirmed",
  "postmock_offer_mounted",
  "postmock_offer_view",
  "postmock_offer_click",
  "postmock_offer_checkout_started",
  "postmock_offer_email_sent",
  "postmock_unlock_review_click",
]);

function safeGtagEvent(name: string, params?: Record<string, string>) {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
      return;
    }
    if (!hasAnalyticsConsent(readCookieConsent())) {
      return;
    }
    window.gtag("event", name, params);
  } catch {
    /* tracking must not break UX */
  }
}

function safeClarityEvent(name: string) {
  try {
    if (typeof window === "undefined") {
      return;
    }
    const clarity = (window as Window & { clarity?: (cmd: string, tag: string) => void }).clarity;
    if (typeof clarity !== "function") {
      return;
    }
    clarity("event", name);
  } catch {
    /* optional third-party */
  }
}

function forwardThirdPartyMockAnalytics(input: {
  name: FunnelEventName;
  mockSlug: string;
  source?: string;
}) {
  if (!GA4_MOCK_EVENT_NAMES.has(input.name)) {
    return;
  }
  const params: Record<string, string> = { mock_slug: input.mockSlug };
  if (input.source) {
    params.event_source = input.source;
  }
  safeGtagEvent(input.name, params);
  safeClarityEvent(input.name);
}

export function trackMockEvent(input: {
  name: FunnelEventName;
  deckSlug: string;
  mockSlug: string;
  source?: string;
  destinationUrl?: string;
}) {
  trackFunnelEvent({
    name: input.name,
    deckSlug: input.deckSlug,
    source: input.source ?? `mock:${input.mockSlug}:${input.name.replace(/^mock_/, "")}`,
    destinationUrl: input.destinationUrl,
  });
  forwardThirdPartyMockAnalytics(input);
}