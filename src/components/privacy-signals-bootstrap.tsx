"use client";

import { useEffect } from "react";
import { readBrowserPrivacyOptOut } from "@/lib/analytics-consent";
import { readCookieConsent, writeCookieConsent } from "@/lib/cookie-consent";

/** Persists GPC / DNT as an explicit analytics rejection when the visitor has not chosen yet. */
export function PrivacySignalsBootstrap() {
  useEffect(() => {
    if (readCookieConsent() !== null) {
      return;
    }
    if (readBrowserPrivacyOptOut()) {
      writeCookieConsent("rejected");
    }
  }, []);

  return null;
}