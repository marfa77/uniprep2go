"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CLARITY_CONSENT_DENIED,
  CLARITY_CONSENT_GRANTED,
  CLARITY_PROJECT_ID,
  shouldRecordClaritySession,
} from "@/lib/clarity";
import { isAnalyticsGranted, readBrowserPrivacyOptOut } from "@/lib/analytics-consent";
import type { ConsentRegionMode } from "@/lib/consent-region";
import { readCookieConsent } from "@/lib/cookie-consent";

type ClarityScriptsClientProps = {
  region: ConsentRegionMode;
};

/**
 * Loads Microsoft Clarity for every visitor (skipped on /admin only).
 * Opting out keeps it cookieless; it does not stop the recording, and the policies say so.
 */
export function ClarityScriptsClient({ region }: ClarityScriptsClientProps) {
  const pathname = usePathname() ?? "";
  // The stored choice is only readable in the browser, so pick the consent signal after mount.
  const [cookiesAllowed, setCookiesAllowed] = useState<boolean | null>(null);
  const [recordingHost, setRecordingHost] = useState<boolean | null>(null);
  useEffect(() => {
    setCookiesAllowed(
      isAnalyticsGranted({
        region,
        storedConsent: readCookieConsent(),
        privacyOptOut: readBrowserPrivacyOptOut(),
      }),
    );
    setRecordingHost(shouldRecordClaritySession(window.location.hostname));
  }, [region]);
  if (cookiesAllowed === null || recordingHost === null || pathname.startsWith("/admin") || !recordingHost) {
    return null;
  }

  const bootstrapConsent = cookiesAllowed ? CLARITY_CONSENT_GRANTED : CLARITY_CONSENT_DENIED;
  const consentLiteral = JSON.stringify(bootstrapConsent);

  return (
    <>
      <Script id="clarity-bootstrap" strategy="afterInteractive">
        {`
          window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
          window.clarity('consentv2', ${consentLiteral});
        `}
      </Script>
      <Script
        id="clarity-js"
        src={`https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}