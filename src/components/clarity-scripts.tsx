"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { CLARITY_PROJECT_ID } from "@/lib/clarity";

/** Loads Microsoft Clarity once (skipped on /admin). Consent defaults to denied in bootstrap. */
export function ClarityScripts() {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <Script id="clarity-bootstrap" strategy="afterInteractive">
        {`
          window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
          window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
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