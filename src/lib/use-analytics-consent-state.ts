"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  isAnalyticsGranted,
  readBrowserPrivacyOptOut,
  shouldShowCookieConsentBanner,
} from "@/lib/analytics-consent";
import { useConsentRegionMode } from "@/components/consent-region-provider";
import {
  readCookieConsent,
  subscribeToCookieConsent,
  type CookieConsentValue,
} from "@/lib/cookie-consent";

export function useAnalyticsConsentState() {
  const storedConsent = useSyncExternalStore(
    subscribeToCookieConsent,
    readCookieConsent,
    (): CookieConsentValue | null => null,
  );
  const [privacyOptOut, setPrivacyOptOut] = useState(false);
  const region = useConsentRegionMode();

  useEffect(() => {
    setPrivacyOptOut(readBrowserPrivacyOptOut());
  }, []);

  const input = { region, storedConsent, privacyOptOut };

  return {
    region,
    storedConsent,
    privacyOptOut,
    bannerOpen: shouldShowCookieConsentBanner(input),
    analyticsGranted: isAnalyticsGranted(input),
  };
}