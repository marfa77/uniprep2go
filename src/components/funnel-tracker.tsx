"use client";

import { useEffect } from "react";
import type { FunnelEventName } from "@/lib/analytics";
import { trackClarityMockCheckoutClickFromSource } from "@/lib/clarity-mock";
import {
  FUNNEL_EXCLUDE_QUERY,
  FUNNEL_EXCLUDE_STORAGE_KEY,
  FUNNEL_INCLUDE_QUERY,
} from "@/lib/funnel-exclude";
import { attributionForFunnelPayload } from "@/lib/attribution-client";
import { getFirstTouchAttribution, resolveAttributionReferrer } from "@/lib/traffic-attribution";
import { CHECKOUT_MIN_ACTION_MS, shouldSendCheckoutEvent } from "@/lib/checkout-guard";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-url";
import { getOrCreateVisitorId } from "@/lib/visitor-id";
import {
  getLocalStorage,
  safeLocalGet,
  safeLocalRemove,
  safeLocalSet,
  safeSessionGet,
  safeSessionSet,
} from "@/lib/safe-storage";

const FIRST_VIEW_KEY = "uniprep2go:first-view-at";

type FunnelTrackerProps = {
  deckSlug: string;
  sectionEvents: Array<{
    selector: string;
    name: FunnelEventName;
  }>;
  source?: string;
};

type TrackEventInput = {
  name: FunnelEventName;
  deckSlug: string;
  source?: string;
  destinationUrl?: string;
};

function isFunnelExcluded() {
  if (typeof window === "undefined") {
    return false;
  }

  if (window.location.search.includes(FUNNEL_INCLUDE_QUERY)) {
    safeLocalRemove(FUNNEL_EXCLUDE_STORAGE_KEY);
    return false;
  }

  if (window.location.search.includes(FUNNEL_EXCLUDE_QUERY)) {
    safeLocalSet(FUNNEL_EXCLUDE_STORAGE_KEY, "1");
    return true;
  }

  if (safeLocalGet(FUNNEL_EXCLUDE_STORAGE_KEY) === "1") {
    return true;
  }

  const hostname = window.location.hostname.toLowerCase();

  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.endsWith(".local")
  );
}

function sendImmediateEvent(payload: Record<string, unknown>) {
  void fetch("/api/events", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    keepalive: true,
  });
}

function millisSinceFirstView() {
  const existing = safeSessionGet(FIRST_VIEW_KEY);
  const started = existing ? Number(existing) : Date.now();
  if (!existing || !Number.isFinite(started)) {
    safeSessionSet(FIRST_VIEW_KEY, String(Date.now()));
    return 0;
  }
  return Date.now() - started;
}

export function trackFunnelEvent(input: TrackEventInput) {
  const webdriver = navigator.webdriver === true;
  const millis = millisSinceFirstView();
  if (!shouldSendCheckoutEvent({ name: input.name, webdriver, millisSinceFirstView: millis })) {
    return;
  }

  const excluded = isFunnelExcluded();
  const attribution = attributionForFunnelPayload();
  const firstTouchReferrer = getFirstTouchAttribution(getLocalStorage())?.referrer;
  const payload = {
    ...input,
    visitorId: getOrCreateVisitorId(),
    path: window.location.pathname,
    // Keep Google/LLM acquisition sticky: internal document.referrer must not
    // wipe first-touch external referrer on later page views.
    referrer: resolveAttributionReferrer(document.referrer, firstTouchReferrer),
    ...attribution,
    browserLanguage: navigator.language,
    browserLanguages: Array.from(navigator.languages ?? []),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: `${window.screen.width}x${window.screen.height}`,
    ...(webdriver ? { webdriver: true } : {}),
    internal: false,
  };

  if (
    input.name === "checkout_click" ||
    input.name === "checkout_intent" ||
    input.name === "mock_started" ||
    input.name === "free_test_start" ||
    input.name === "mock_deck_cta_click" ||
    input.name === "mock_paywall_view" ||
    input.name === "mock_pass_checkout_click" ||
    input.name === "mock_pass_redeem_success" ||
    input.name === "bank_paywall_view" ||
    input.name === "bank_pass_checkout_click" ||
    input.name === "bank_pass_redeem_success"
  ) {
    sendImmediateEvent(payload);
    return;
  }

  if (excluded) {
    return;
  }

  const body = JSON.stringify(payload);

  if (navigator.sendBeacon) {
    const blob = new Blob([body], { type: "application/json" });
    navigator.sendBeacon("/api/events", blob);
    return;
  }

  void fetch("/api/events", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body,
    keepalive: true,
  });
}

export function FunnelTracker({
  deckSlug,
  sectionEvents,
  source = "landing_page",
}: FunnelTrackerProps) {
  useEffect(() => {
    trackFunnelEvent({ name: "page_view", deckSlug, source });

    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const eventName = (entry.target as HTMLElement).dataset.funnelEvent as
            | FunnelEventName
            | undefined;

          if (eventName && entry.isIntersecting && !seen.has(eventName)) {
            seen.add(eventName);
            trackFunnelEvent({ name: eventName, deckSlug, source });
          }
        });
      },
      { threshold: 0.35 },
    );

    sectionEvents.forEach(({ selector, name }) => {
      const element = document.querySelector<HTMLElement>(selector);

      if (element) {
        element.dataset.funnelEvent = name;
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [deckSlug, sectionEvents, source]);

  return null;
}

export function TrackedCheckoutLink({
  children,
  className,
  deckSlug,
  href,
  source,
}: Readonly<{
  children: React.ReactNode;
  className: string;
  deckSlug: string;
  href: string;
  source: string;
}>) {
  const stripeInternal = isInternalStripeCheckoutHref(href);
  if (stripeInternal) {
    return (
      <InternalStripeCheckoutCta
        checkoutPath={href}
        className={className}
        onActivate={() => {
          trackFunnelEvent({ name: "checkout_intent", deckSlug, source });
          trackFunnelEvent({ name: "checkout_click", deckSlug, source, destinationUrl: href });
          trackClarityMockCheckoutClickFromSource(source);
        }}
      >
        {children}
      </InternalStripeCheckoutCta>
    );
  }
  return (
    <a
      className={className}
      href={href}
      onClick={() => {
        trackFunnelEvent({ name: "checkout_intent", deckSlug, source });
        trackFunnelEvent({ name: "checkout_click", deckSlug, source, destinationUrl: href });
        trackClarityMockCheckoutClickFromSource(source);
      }}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}
