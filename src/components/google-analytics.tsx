"use client";

import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import {
  hasAnalyticsConsent,
  readCookieConsent,
  subscribeToCookieConsent,
} from "@/lib/cookie-consent";
import { applyClarityConsentUpdate } from "@/lib/clarity";
import {
  applyGoogleConsentUpdate,
  configureGoogleAnalyticsProperty,
} from "@/lib/gtag";
import { siteConfig } from "@/lib/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function loadAhrefsAnalytics() {
  if (document.getElementById("ahrefs-analytics-loader")) {
    return;
  }

  const loader = document.createElement("script");
  loader.id = "ahrefs-analytics-loader";
  loader.async = true;
  loader.src = "https://analytics.ahrefs.com/analytics.js";
  loader.setAttribute("data-key", siteConfig.ahrefsAnalyticsKey);
  document.head.appendChild(loader);
}

export function GoogleAnalytics() {
  const consent = useSyncExternalStore(
    subscribeToCookieConsent,
    readCookieConsent,
    () => null,
  );

  useEffect(() => {
    if (consent === null) {
      return;
    }

    if (hasAnalyticsConsent(consent)) {
      applyGoogleConsentUpdate(true);
      applyClarityConsentUpdate(true);
      configureGoogleAnalyticsProperty();
      loadAhrefsAnalytics();
      return;
    }

    applyGoogleConsentUpdate(false);
    applyClarityConsentUpdate(false);
  }, [consent]);

  return null;
}