"use client";

import { useEffect } from "react";
import { applyClarityConsentUpdate } from "@/lib/clarity";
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
  const { analyticsGranted, scriptsAllowed } = useAnalyticsConsentState();

  useEffect(() => {
    applyGoogleConsentUpdate(analyticsGranted);
    applyClarityConsentUpdate(analyticsGranted);
    if (!scriptsAllowed) {
      return;
    }
    configureGoogleAnalyticsProperty();
    loadAhrefsAnalytics();
  }, [analyticsGranted, scriptsAllowed]);

  return null;
}
