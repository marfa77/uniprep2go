"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CLARITY_CONSENT_DENIED,
  CLARITY_CONSENT_GRANTED,
  CLARITY_PROJECT_ID,
} from "@/lib/clarity";
import { mayLoadAnalyticsScripts, readBrowserPrivacyOptOut } from "@/lib/analytics-consent";
import type { ConsentRegionMode } from "@/lib/consent-region";
import { readCookieConsent } from "@/lib/cookie-consent";

type ClarityScriptsClientProps = {
  region: ConsentRegionMode;
};

/** Loads Microsoft Clarity once. Skipped on /admin and for visitors who opted out. */
export function ClarityScriptsClient({ region }: ClarityScriptsClientProps) {
  const pathname = usePathname() ?? "";
  // The stored choice is only readable in the browser, so decide after mount.
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    setAllowed(
      mayLoadAnalyticsScripts({
        storedConsent: readCookieConsent(),
        privacyOptOut: readBrowserPrivacyOptOut(),
      }),
    );
  }, []);
  if (!allowed || pathname.startsWith("/admin")) {
    return null;
  }

  const bootstrapConsent =
    region === "non-eu" ? CLARITY_CONSENT_GRANTED : CLARITY_CONSENT_DENIED;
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