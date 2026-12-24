"use client";

import { useEffect } from "react";
import {
  isAnalyticsGranted,
  mayLoadAnalyticsScripts,
  readBrowserPrivacyOptOut,
} from "@/lib/analytics-consent";
import { applyClarityConsentUpdate } from "@/lib/clarity";
import { readCookieConsent } from "@/lib/cookie-consent";
import {
  applyGoogleConsentUpdate,
  configureGoogleAnalyticsProperty,
} from "@/lib/gtag";
import { siteConfig } from "@/lib/site";
import { useAnalyticsConsentState } from "@/lib/use-analytics-consent-state";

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
  const { region, storedConsent } = useAnalyticsConsentState();

  useEffect(() => {
    // Read the choice directly: during hydration the hook still reports "no choice yet",
    // and one early run is enough to load a script the visitor turned off.
    const input = {
      region,
      storedConsent: readCookieConsent(),
      privacyOptOut: readBrowserPrivacyOptOut(),
    };
    const analyticsGranted = isAnalyticsGranted(input);
    applyGoogleConsentUpdate(analyticsGranted);
    applyClarityConsentUpdate(analyticsGranted);
    if (!mayLoadAnalyticsScripts(input)) {
      return;
    }
    configureGoogleAnalyticsProperty();
    loadAhrefsAnalytics();
  }, [region, storedConsent]);

  return null;
}
